import type { KuvaNimi } from './kuvat';
import type { SuomikauppaPicksVariant } from '../components/SuomikauppaPicks';

/**
 * Ruokalajisivujen asetukset. Kuvien tekijät ja lisenssit: src/data/photoCredits.ts. Kuvien tekstit (alt) ovat pages.jsonissa 12 kielellä.
 * Resepti ilman omaa kuvaa näytetään ilman kuvaa, ei toisen ruoan kuvalla (Vesa 11.9.2026).
 * Poronkäristyksen annos (hero-poronkaristys-annos) on etusivun yläkuva, joten tällä sivulla on kotona tehty käristys.
 */
export interface DishConfig {
  key: 'lohikeitto' | 'poronkaristys' | 'leipajuusto';
  path: string;
  hero: { kuva: KuvaNimi; kohta?: string };
  about: { kuva: KuvaNimi; kohta?: string };
  /** Sama järjestys kuin `recipes.items`. `koko`: kuva näytetään kokonaisena, ei rajattuna. */
  recipes: readonly { kuva?: KuvaNimi; koko?: boolean; totalTime: string; category: string }[];
  suomikauppa?: SuomikauppaPicksVariant;
  /** GetYourGuiden luokka (`<paikka-lNNN>/<nimi-tcNNN>`), ei hakua: GYG:n haku lopetettiin 23.8.2026. */
  gyg: { path: string; sid: string };
  stay: { destination: string; sid: string };
  /** Jatka tästä -kohtien 1 ja 2 sivut. Kolmas on majoitus. */
  next: readonly [string, string];
  aboutSchema: string;
  datePublished: string;
}

export const LOHIKEITTO: DishConfig = {
  key: 'lohikeitto',
  path: '/lohikeitto',
  hero: { kuva: 'hero-lohikeitto', kohta: '45% 50%' },
  about: { kuva: 'lohikeitto-tenojoki-1600' },
  recipes: [
    { kuva: 'lohikeitto-kermainen-1600', totalTime: 'PT40M', category: 'Soup' },
    { totalTime: 'PT1H', category: 'Soup' },
    { totalTime: 'PT45M', category: 'Stock' },
  ],
  gyg: { path: 'lapland-finland-l2652/food-drinks-tc103', sid: 'lohikeitto_food_tour' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'lohikeitto_stay_rovaniemi' },
  next: ['/traditional-recipes', '/poronkaristys'],
  aboutSchema: 'Lohikeitto, Finnish salmon soup',
  datePublished: '2026-10-20T00:00:00+03:00',
};

export const PORONKARISTYS: DishConfig = {
  key: 'poronkaristys',
  path: '/poronkaristys',
  hero: { kuva: 'hero-poronkaristys-koti', kohta: '58% 55%' },
  about: { kuva: 'poronkaristys-reindeer-snow' },
  recipes: [
    { totalTime: 'PT45M', category: 'Main course' },
    { totalTime: 'PT2H30M', category: 'Main course' },
    { totalTime: 'PT30M', category: 'Side dish' },
  ],
  suomikauppa: 'reindeer',
  gyg: { path: 'rovaniemi-l2653/reindeer-farms-experiences-tc2351', sid: 'poronkaristys_reindeer_farm' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'poronkaristys_stay_rovaniemi' },
  next: ['/lingonberry', '/traditional-recipes'],
  aboutSchema: 'Poronkäristys (sautéed reindeer), Finnish Lapland cuisine',
  datePublished: '2026-09-23T00:00:00+03:00',
};

/** Ei Suomikaupan tuotteita: maitotuotteita ei lähetetä ulkomaille. */
export const LEIPAJUUSTO: DishConfig = {
  key: 'leipajuusto',
  path: '/leipajuusto',
  hero: { kuva: 'hero-leipajuusto-ristijarvi' },
  about: { kuva: 'leipajuusto-wedge' },
  recipes: [
    { kuva: 'hero-leipajuusto-cloudberry', totalTime: 'PT20M', category: 'Dessert' },
    { totalTime: 'PT10M', category: 'Drink' },
    { kuva: 'leipajuusto-1914', koko: true, totalTime: 'PT13H', category: 'Cheese' },
    { kuva: 'leipajuusto-kuutiot-1600', totalTime: 'PT15M', category: 'Salad' },
  ],
  gyg: { path: 'lapland-finland-l2652/food-drinks-tc103', sid: 'leipajuusto_food_tour' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'leipajuusto_stay_rovaniemi' },
  next: ['/cloudberry', '/traditional-recipes'],
  aboutSchema: 'Leipäjuusto, Finnish bread cheese',
  datePublished: '2026-09-23T00:00:00+03:00',
};

/** Järjestys on haetuimmasta alkaen (Suomessa 27 100, 14 800 ja 5 400 hakua kuussa). */
export const DISHES = [LOHIKEITTO, PORONKARISTYS, LEIPAJUUSTO] as const;
/** Kortin kuva etusivulla ja reseptisivulla. */
export const RUOKAKORTIN_KUVA: Record<DishConfig['key'], KuvaNimi> = {
  lohikeitto: 'hero-lohikeitto',
  poronkaristys: 'hero-poronkaristys-koti',
  leipajuusto: 'hero-leipajuusto-cloudberry',
};
