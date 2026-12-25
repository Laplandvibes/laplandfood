import BerryPage, { type BerryConfig } from './BerryPage';

/**
 * Tyrni: kasvaa Pohjanlahden rannalla, ei tuntureilla. Siksi sivulla ei ole Luoston marjaretkeä, ja majoitus on Torniossa.
 * Hillon kuva puuttuu, kunnes löytyy lisensoitu kuva ilman likööripulloja: hillo kerrotaan rivillä korttien alla.
 */
const SEA_BUCKTHORN: BerryConfig = {
  key: 'seaBuckthorn',
  path: '/sea-buckthorn',
  kortti: 3,
  hero: { kuva: 'hero-sea-buckthorn-billudden', kohta: '50% 62%' },
  tieto: { missa: 'seaBuckthorn.where.ways.0.title', miltaNayttaa: 'seaBuckthorn.where.ways.0.body', vara: 'seaBuckthorn.rights.p2', sekoittuu: false },
  maku: { kuva: 'sea-buckthorn-berries' },
  vertailu: { avain: 'versus', osio: 'versus', kuva: 'sea-buckthorn-oulu-1200' },
  tuotteet: ['sea-buckthorn-juice', null, 'sea-buckthorn-white-chocolate'],
  stay: { destination: 'Tornio, Finland', sid: 'seabuckthorn_stay_tornio' },
  toinenSivu: '/berries',
  kauppa: 'berries',
  about: 'Sea buckthorn (Hippophae rhamnoides), Finnish wild berries',
  datePublished: '2026-09-14T00:00:00+03:00',
};

export default function SeaBuckthorn() {
  return <BerryPage cfg={SEA_BUCKTHORN} />;
}
