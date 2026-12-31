import { useTranslation } from 'react-i18next';
import Kuva from './Kuva';
import type { KuvaNimi } from '../data/kuvat';
import { gygDeepLink } from '../lib/gyg';
import { useLocale } from '../i18n/useLocale';
import { otsikoksi } from './evOsat';

export interface Retki { name: string; description: string; highlights: string[]; location: string; season: string; duration: string }

/**
 * Kolme varattavaa retkeä. Jokainen kortti vie yhteen GetYourGuiden tuotteeseen, jonka aihe ja paikka ovat samat kuin kortissa.
 * Varaussivut avattu ja luettu selaimessa 31.12.2026: Saariselkä t834694 (3 h), Rovaniemi t1101825 (3,5 h), Luosto t1247324 (3 h). Inarin porotila t1303463 poistui myynnistä.
 * Kuvat eivät ole retkien omia: niissä on sama asia kuin retkellä, ja sivun lopussa kerrotaan, mitä kuvassa on ja missä.
 * Hintaa ei näytetä, koska sitä ei ole luettu tänään varauskanavasta. Palkissa on siksi varauspaikka.
 */
export const RETKET: readonly { sid: string; polku: string; kuva: KuvaNimi; kohta?: string; kuvateksti: string }[] = [
  { sid: 'tour_wilderness_dinner', polku: 'saariselka-l181615/saariselka-wilderness-dinner-chef-s-special-evening-t834694', kuva: 'tour-saariselka-lautanen', kuvateksti: 'foodTours.imageLabels.saariselkaPlate' },
  { sid: 'tour_arctic_fine_dining', polku: 'rovaniemi-l2653/rovaniemi-insider-guided-food-tour-with-5-tastings-t1101825', kuva: 'tour-fine-dining', kuvateksti: 'foodTours.imageLabels.fineDining' },
  { sid: 'tour_foraging', polku: 'luosto-l209112/luosto-guided-berry-picking-tour-with-local-expert-t1247324', kuva: 'mustikan-poiminta', kuvateksti: 'foodTours.imageLabels.foraging' },
];

export default function Retkikortti({ i, tunnus, kohdat = false }: { i: number; tunnus?: string; kohdat?: boolean }) {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const { locale } = useLocale();
  const r = ((t('foodTours.tours', { returnObjects: true }) as Retki[]) || [])[i];
  const m = RETKET[i];
  if (!r || !m) return null;
  const tiedot = [
    [tc('ui.duration'), r.duration],
    [tc('ui.place'), r.location],
    [tc('ui.when'), r.season],
  ];
  return (
    <article id={tunnus} className={kohdat ? 'fd-retki' : 'fd-retki fd-retki--lyhyt'}>
      <div className="fd-retki-kuva"><Kuva nimi={m.kuva} alt={r.name} kohta={m.kohta} sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 100vw" /></div>
      <div className="fd-retki-sisus">
        <h3>{otsikoksi(r.name)}</h3>
        <dl className="fd-retki-tiedot">
          {tiedot.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}
        </dl>
        <p>{r.description}</p>
        {kohdat && <ul className="fd-pallot">{r.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
        <div className="fd-retki-palkki">
          <span>{tc('ui.booking')}<b translate="no">GetYourGuide</b></span>
          <a href={gygDeepLink(m.polku, m.sid, locale)} target="_blank" rel="sponsored nofollow noopener">{t('foodTours.checkAvailability')}</a>
        </div>
      </div>
    </article>
  );
}
