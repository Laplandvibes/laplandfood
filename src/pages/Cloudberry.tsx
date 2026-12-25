import BerryPage, { type BerryConfig } from './BerryPage';
import { GYG_BERRY_TOUR_LUOSTO } from '../lib/gyg';

/** Hilla: kasvaa suolla, ei ole myrkyllistä kaksoisolentoa, mutta suolla liikkuminen pitää osata. */
const CLOUDBERRY: BerryConfig = {
  key: 'cloudberry',
  path: '/cloudberry',
  kortti: 0,
  hero: { kuva: 'hero-cloudberry-ruukel', kohta: '50% 62%' },
  tieto: { missa: 'foragingGuide.items.2.location', miltaNayttaa: 'foragingGuide.items.2.identification', vara: 'foragingGuide.items.2.safety', sekoittuu: false },
  maku: { kuva: 'cloudberry-ripeness' },
  vertailu: { avain: 'whyWild', osio: 'why-wild', kuva: 'cloudberry-flowers' },
  tuotteet: ['cloudberry-jam-cheese', 'cloudberry-dessert-abisko'],
  gyg: { path: GYG_BERRY_TOUR_LUOSTO, sid: 'cloudberry_foraging_tour' },
  stay: { destination: 'Rovaniemi, Finland', sid: 'cloudberry_stay_rovaniemi' },
  toinenSivu: '/local-ingredients',
  kauppa: 'cloudberry',
  about: 'Cloudberry (Rubus chamaemorus), Lapland food culture',
  datePublished: '2026-08-24T00:00:00+03:00',
};

export default function Cloudberry() {
  return <BerryPage cfg={CLOUDBERRY} />;
}
