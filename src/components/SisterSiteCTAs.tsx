import { useTranslation } from 'react-i18next';
import Kuva from './Kuva';
import { Nuoli, Osio, OsionOtsikko, taustat } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';
import { trackHubClick } from '../lib/analytics';
import { sisterHref } from '../lib/sisterHref';
import { useLocale } from '../i18n/useLocale';

interface Sisar { title: string; eyebrow: string; body: string }

/** Verkoston kolme lähintä sivustoa: ravintolat, baarit ja yöelämä. Linkki avautuu lukijan kielellä ja vie luetteloon, ei etusivulle. */
export const SISARET: readonly { osoite: string; kuva: KuvaNimi }[] = [
  { osoite: 'https://laplanddining.com/restaurants/', kuva: 'sister-dining' },
  { osoite: 'https://laplandbars.com/bars/', kuva: 'sister-bars' },
  { osoite: 'https://laplandnightlife.com/nightclubs/', kuva: 'sister-nightlife' },
];

export default function SisterSiteCTAs() {
  const { t } = useTranslation('pages');
  const { locale } = useLocale();
  const sisaret = (t('sisters.items', { returnObjects: true }) as Sisar[]) || [];
  return (
    <Osio tausta={taustat('lumi', 'jaa')}>
      <OsionOtsikko otsikko={t('sisters.headline')} johdanto={t('sisters.subhead')} />
      <div className="ev-kortit ev-kortit--3 ev-kortit--rivit fd-linkki-nakyy">
        {sisaret.map((s, i) => (
          <a key={SISARET[i].osoite} href={sisterHref(SISARET[i].osoite, locale)} target="_blank" rel="noopener" onClick={() => trackHubClick(s.eyebrow)} className="ev-kortti">
            <div className="ev-kortti-kuva"><Kuva nimi={SISARET[i].kuva} alt="" sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px" /></div>
            <div className="ev-kortti-sisus">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <span className="ev-linkki" translate="no">{s.eyebrow}<Nuoli suunta="ulos" /></span>
            </div>
          </a>
        ))}
      </div>
    </Osio>
  );
}
