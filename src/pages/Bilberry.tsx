import BerryPage, { type BerryConfig } from './BerryPage';
import { GYG_BERRY_TOUR_LUOSTO } from '../lib/gyg';

/** Mustikka: sekoittuu sudenmarjaan. Kuvissa on metsämustikka (Vaccinium myrtillus), ei pensasmustikka. */
const BILBERRY: BerryConfig = {
  key: 'bilberry',
  path: '/bilberry',
  kortti: 1,
  hero: { kuva: 'hero-bilberry-salla' },
  tieto: { missa: 'foragingGuide.items.0.location', miltaNayttaa: 'foragingGuide.items.0.identification', vara: 'foragingGuide.items.0.safety', sekoittuu: true },
  maku: { kuva: 'bilberry-hand', teksti: 'bilberry.captions.taste' },
  vertailu: { avain: 'versus', osio: 'versus', kuva: 'bilberry-fingers', teksti: 'bilberry.captions.versus' },
  tuotteet: ['bilberry-pie', 'bilberry-soup', null],
  gyg: { path: GYG_BERRY_TOUR_LUOSTO, sid: 'bilberry_foraging_tour' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'bilberry_stay_rovaniemi' },
  toinenSivu: '/berries',
  kauppa: 'berries',
  about: 'Bilberry (Vaccinium myrtillus), Finnish wild berries',
  datePublished: '2026-09-14T00:00:00+03:00',
};

export default function Bilberry() {
  return <BerryPage cfg={BILBERRY} />;
}
