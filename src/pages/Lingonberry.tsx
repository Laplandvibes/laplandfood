import BerryPage, { type BerryConfig } from './BerryPage';
import { GYG_BERRY_TOUR_LUOSTO } from '../lib/gyg';

/** Puolukka: sekoittuu kielon marjaan. */
const LINGONBERRY: BerryConfig = {
  key: 'lingonberry',
  path: '/lingonberry',
  kortti: 2,
  hero: { kuva: 'hero-lingonberry-kemijarvi', kohta: '62% 50%' },
  tieto: { missa: 'foragingGuide.items.1.location', miltaNayttaa: 'foragingGuide.items.1.identification', vara: 'foragingGuide.items.1.safety', sekoittuu: true },
  maku: { kuva: 'lingonberry-kemijarvi', teksti: 'lingonberry.captions.taste' },
  vertailu: { avain: 'versus', osio: 'versus' },
  tuotteet: ['lingonberry-survos', 'lingonberry-jam', 'lingonberry-vispipuuro'],
  gyg: { path: GYG_BERRY_TOUR_LUOSTO, sid: 'lingonberry_foraging_tour' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'lingonberry_stay_rovaniemi' },
  toinenSivu: '/berries',
  kauppa: 'berries',
  about: 'Lingonberry (Vaccinium vitis-idaea), Finnish wild berries',
  datePublished: '2026-09-14T00:00:00+03:00',
};

export default function Lingonberry() {
  return <BerryPage cfg={LINGONBERRY} />;
}
