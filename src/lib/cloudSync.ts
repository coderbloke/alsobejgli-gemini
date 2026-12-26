import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import type { LeaderboardEntry, SavePayload } from '../types/game';
import { buildLeaderboardSnapshot, parseSaveJson } from '../engine/gameReducer';
import { auth, db, getStandaloneUrl, handleFirestoreError, OperationType } from './firebase';

export type SignInResult =
  | { ok: true; user: User }
  | { ok: false; needsBrowserFallback: boolean; message: string };

export async function signInWithGooglePopup(): Promise<SignInResult> {
  if (window.location.hostname === '127.0.0.1') {
    window.location.replace(getStandaloneUrl());
    return { ok: false, needsBrowserFallback: false, message: 'Redirecting to localhost...' };
  }
  try {
    const provider = new GoogleAuthProvider();
    const res = await signInWithPopup(auth, provider);
    return { ok: true, user: res.user };
  } catch (err) {
    const code = (err as { code?: string })?.code ?? '';
    const isPopupBlocked =
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain';
    return {
      ok: false,
      needsBrowserFallback: isPopupBlocked || window.self !== window.top,
      message: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

function truncateUtf8(str: string, maxBytes: number): string {
  const enc = new TextEncoder();
  if (enc.encode(str).length <= maxBytes) return str;
  let out = '';
  for (const ch of str) {
    if (enc.encode(out + ch).length > maxBytes) break;
    out += ch;
  }
  return out;
}

export async function saveProgressToCloud(uid: string, save: SavePayload): Promise<void> {
  const path = `saves/${uid}`;
  try {
    const validHeroes = new Set([
      'manager', 'parent', 'single', 'cat', 'angel', 'tree', 'grandma', 'teen',
      'boss', 'student', 'ledneighbor', 'newlyweds', 'retail', 'grumpyuncle',
      'palinkauncle', 'diydad',
    ]);
    const validAllHeroes = new Set([...validHeroes, 'true_ending']);
    const validClues = new Set([
      'clue_receipt_secret', 'clue_spare_key', 'clue_saw_recipe', 'clue_cirmi_paw',
      'clue_secret_jam', 'clue_breaker_code', 'clue_mav_stamp', 'clue_earbuds_mix',
      'clue_two_clocks', 'clue_celestial_tag', 'clue_wool_mittens', 'clue_tram_charter',
      'clue_bejgli_origin', 'clue_carp_peace', 'clue_fuse_hero', 'clue_angel_coffee',
    ]);
    const validAchievements = new Set([
      'first_hero', 'carp_friend', 'mav_survivor', 'kind_soul', 'chaos_gremlin',
      'bejgli_whisperer', 'tree_straight', 'four_starters', 'all_16', 'true_ending',
    ]);
    const settingsJson = truncateUtf8(JSON.stringify(save.settings), 3900);
    const activeRunJson = save.activeRun ? truncateUtf8(JSON.stringify(save.activeRun), 23500) : '';
    const uniqueFilter = (list: string[], allow: Set<string>, cap: number) =>
      Array.from(new Set(list.filter((id) => allow.has(id)))).slice(0, cap);
    const cleanEndings: Record<string, string> = {};
    for (const [k, v] of Object.entries(save.heroEndings || {})) {
      if (validAllHeroes.has(k) && typeof v === 'string' && v.length >= 1) {
        cleanEndings[k] = v.slice(0, 64);
      }
    }
    const payload = {
      ownerId: uid,
      unlockedHeroes: uniqueFilter(save.unlockedHeroes, validHeroes, 16),
      completedHeroes: uniqueFilter(save.completedHeroes, validHeroes, 16),
      heroEndings: cleanEndings,
      corkboardClues: uniqueFilter(save.corkboardClues, validClues, 16),
      achievements: uniqueFilter(save.achievements, validAchievements, 10),
      totalScore: Math.max(0, Math.min(100000, Math.round(save.totalScore))),
      bestSanity: Math.max(0, Math.min(100, Math.round(save.bestSanity))),
      biggestChaos: Math.max(0, Math.min(10000, Math.round(save.biggestChaos))),
      karma: Math.max(-100, Math.min(100, Math.round(save.karma))),
      settingsJson,
      activeRunJson,
      updatedAt: new Date().toISOString().slice(0, 32),
    };
    await setDoc(doc(db, 'saves', uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function loadProgressFromCloud(uid: string): Promise<SavePayload | null> {
  const path = `saves/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'saves', uid));
    if (!snap.exists()) return null;
    const d = snap.data() as Record<string, unknown>;
    const settings = typeof d.settingsJson === 'string' && d.settingsJson ? JSON.parse(d.settingsJson) : undefined;
    const activeRun = typeof d.activeRunJson === 'string' && d.activeRunJson ? JSON.parse(d.activeRunJson) : null;
    return parseSaveJson(
      JSON.stringify({
        unlockedHeroes: d.unlockedHeroes,
        completedHeroes: d.completedHeroes,
        heroEndings: d.heroEndings,
        corkboardClues: d.corkboardClues,
        achievements: d.achievements,
        totalScore: d.totalScore,
        bestSanity: d.bestSanity,
        biggestChaos: d.biggestChaos,
        karma: d.karma,
        settings,
        activeRun,
        updatedAt: d.updatedAt,
      })
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function submitLeaderboardScore(uid: string, save: SavePayload): Promise<void> {
  const path = `leaderboard/${uid}`;
  try {
    const entry = buildLeaderboardSnapshot(save, uid);
    await setDoc(doc(db, 'leaderboard', uid), entry);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export type LeaderboardCategory = 'overall' | 'sanity' | 'chaos' | 'completionists';

export async function fetchLeaderboard(category: LeaderboardCategory): Promise<LeaderboardEntry[]> {
  try {
    const q = query(
      collection(db, 'leaderboard'),
      where('isPublic', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    const entries = snap.docs.map((d) => d.data() as LeaderboardEntry);
    return entries.sort((a, b) => {
      if (category === 'sanity') return b.highestSanity - a.highestSanity;
      if (category === 'chaos') return b.biggestChaos - a.biggestChaos;
      if (category === 'completionists') {
        if (b.trueEndingUnlocked !== a.trueEndingUnlocked) return b.trueEndingUnlocked ? 1 : -1;
        return b.completedCount - a.completedCount || b.overallScore - a.overallScore;
      }
      return b.overallScore - a.overallScore;
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'leaderboard');
  }
}
