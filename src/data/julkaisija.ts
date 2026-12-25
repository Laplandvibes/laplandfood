/** Rakenteisen datan yhteiset kentät. */
export const JULKAISIJA = { '@type': 'Organization', name: 'LaplandFood', url: 'https://laplandfood.com' } as const;
/** Tekstit kirjoitettiin uudelleen ja tarkistettiin tänä päivänä kaikilla sivuilla. */
export const MUOKATTU = '2026-12-25T00:00:00+02:00';
export const sivunOsoite = (polku: string): string => `https://laplandfood.com${polku}`.replace(/\/?$/, '/');
export const kuvanOsoite = (polku: string): string => `https://laplandfood.com${polku}`;
