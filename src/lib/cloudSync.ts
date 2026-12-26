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

export async function saveProgressToCloud(uid: string, save: SavePayload): Promise<void> {
  const path = `saves/${uid}`;
  try {
    const settingsJson = JSON.stringify(save.settings).slice(0, 3900);
    const activeRunJson = save.activeRun ? JSON.stringify(save.activeRun).slice(0, 23500) : '';
    const payload = {
      ownerId: uid,
      unlockedHeroes: save.unlockedHeroes.slice(0, 16),
      completedHeroes: save.completedHeroes.slice(0, 16),
      heroEndings: save.heroEndings,
      corkboardClues: save.corkboardClues.slice(0, 64),
      achievements: save.achievements.slice(0, 64),
      totalScore: Math.max(0, Math.min(100000, Math.round(save.totalScore))),
      bestSanity: Math.max(0, Math.min(100, Math.round(save.bestSanity))),
      biggestChaos: Math.max(0, Math.min(10000, Math.round(save.biggestChaos))),
      karma: Math.max(-100, Math.min(100, Math.round(save.karma))),
      settingsJson,
      activeRunJson,
      updatedAt: new Date().toISOString().slice(0, 64),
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
