import type { LocalizedSpiceText, LocalizedText, SoftFailDetour } from '../../types/game';

export const txt = (hu: string, en: string): LocalizedText => ({ hu, en });

export const sp = (
  huCute: string,
  huSarc: string,
  huSav: string,
  enCute: string,
  enSarc: string,
  enSav: string
): LocalizedSpiceText => ({
  hu: { cute: huCute, sarcastic: huSarc, savage: huSav },
  en: { cute: enCute, sarcastic: enSarc, savage: enSav },
});

export const defaultSoftFails = (heroTagHu: string, heroTagEn: string): SoftFailDetour[] => [
  {
    stat: 'budget',
    title: txt('Kasszariadó: S.O.S. Befőttesüveg', 'Budget Alert: Emergency Jar'),
    text: sp(
      `${heroTagHu} elfogyott a zsebpénze, de egy kedves szomszéd kölcsönadott egy doboz szaloncukrot és pár forintot — csak ne add tovább üres papírral!`,
      `${heroTagHu} mínuszba ment. Szerencsére találtál két üres üveget, visszaváltható kupakot és egy nagyon gyanús kuponfüzetet.`,
      `Csődbe mentél, gratulálok! A pénztárcádban csak egy 2018-as villamosjegy és egy molylepke lakik, de legalább találtál aprót a kanapé alatt.`,
      `${heroTagEn} ran out of pocket money, so a kind neighbor lent a handful of coins and genuine szaloncukor (hung candy — no empty wrappers!).`,
      `${heroTagEn} hit zero! Luckily you fished two returnable bottles and a suspicious 2021 coupon book out of the hallway drawer.`,
      `Total financial collapse! Your wallet contains a crumpled tram stub and emotional dust, so you raided the sofa cushions like a festive raccoon.`
    ),
    recovery: { budget: 18000, sanity: 12, chaos: 15, score: -10 },
  },
  {
    stat: 'sanity',
    title: txt('Méregtelenítő szünet a konyhában', 'Emergency Kitchen Hideout'),
    text: sp(
      'Öt perc mély levegő, egy bögre fahéjas tea és a Reszkessetek, betörők! zenéje máris visszahozza a mosolyodat!',
      'Túl sok volt az ünnepi hangulat. Bezárkóztál a spájzba 4 percre, megettél egy titkos szaloncukrot, és visszajött a józan eszed.',
      'Rövid idegi leolvadás! A hűtő mágnesével társalogtál, amíg a szomszéd megkérdezte, jól vagy-e. Túlélted, és a kacsazsír sem szólt vissza.',
      'Five deep breaths, a mug of cinnamon tea, and the familiar comfort of Home Alone on mute brings your holiday smile right back!',
      'Overdose of cheer! You hid in the pantry for four glorious minutes with a secret piece of fondant candy and negotiated peace with yourself.',
      'Mini holiday meltdown! You gave a motivational speech to the pickle jars until the fridge hummed approvingly. Somehow, you feel reborn.'
    ),
    recovery: { sanity: 35, harmony: 5, chaos: 20, score: -5 },
  },
  {
    stat: 'harmony',
    title: txt('Közös teaszünet (és egy vicc)', 'Emergency Truce & Bad Joke'),
    text: sp(
      'Mindenki kicsit fáradt volt, de egy meleg ölelés és egy aranyos karácsonyi vicc pillanatok alatt kibékítette a családot!',
      'Mielőtt kirobbant volna a töltött káposzta-vita, gyorsan kiejtetted a szószos kanalat. A nevetés mindent elsimított.',
      'A nappaliban olyan csend lett, hogy hallani lehetett a pontyot pislogni. Ezért elmondtad életkedv-gyilkos szóviccedet — mindenki nevetett, béke van!',
      'Everyone was a bit tired, so a warm hug and a gentle joke instantly turned the room cozy again!',
      'Before the stuffed-cabbage debate turned historic, you fumbled the ladle. Everyone laughed, truce signed.',
      'Tension hit critical mass — you could hear the bathtub carp sigh. One painfully terrible dad joke broke the silence and saved Christmas.'
    ),
    recovery: { harmony: 35, spirit: 10, chaos: 18, karma: 4, score: -5 },
  },
];
