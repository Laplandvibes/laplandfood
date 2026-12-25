import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AffiliateCTA, { type AffiliatePartner } from './AffiliateCTA';
import Kuva from './Kuva';
import { Nuoli, Osio, OsionOtsikko, ilmanNuolta, otsikoksi } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

/** Sivun hakemisto: linkit osioihin samoilla nimillä, jotka osioilla on. Ei numeroita eikä kuvakkeita. */
export function Hakemisto({ linkit }: { linkit: readonly { osio: string; nimi: string }[] }) {
  const { t } = useTranslation('common');
  return (
    <nav className="fd-hakemisto" aria-label={t('ui.onPage')}>
      <p>{t('ui.onPage')}</p>
      <ul>
        {linkit.map((l) => (
          <li key={l.osio}><a href={`#${l.osio}`}>{otsikoksi(l.nimi)}</a></li>
        ))}
      </ul>
    </nav>
  );
}

interface Kohta { title: string; body: string }

/** Lyhyesti: johdantolause ja kolme asiaa samassa paneelissa. Tekstit `<avain>.intro.lead` ja `<avain>.intro.points`. */
export function Lyhyesti({ avain, ilman = [] }: { avain: string; ilman?: readonly number[] }) {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const kohdat = ((t(`${avain}.intro.points`, { returnObjects: true }) as Kohta[]) || []).filter((_, i) => !ilman.includes(i));
  return (
    <section className="fd-paneeli fd-lyhyesti" aria-label={tc('ui.inShort')}>
      <p className="fd-nosto">{t(`${avain}.intro.lead`)}</p>
      <ul>
        {kohdat.map((k) => (
          <li key={k.title}>
            <b>{k.title}</b>
            <p>{k.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export interface Vaihe { aika?: string; otsikko?: string; teksti: string }

/** Peräkkäiset vaiheet: rinnan (kolme palstaa) tai allekkain (kuukaudet, tekniikat). */
export function Vaiheet({ vaiheet, malli = 'rinnan', tunnus }: { vaiheet: readonly Vaihe[]; malli?: 'rinnan' | 'lista'; tunnus?: string }) {
  return (
    <ol className={`fd-vaiheet fd-vaiheet--${malli}`} style={{ '--n': vaiheet.length } as CSSProperties}>
      {vaiheet.map((v, i) => (
        <li key={`${v.aika ?? ''}${v.otsikko ?? ''}`} id={tunnus ? `${tunnus}-${i}` : undefined}>
          {v.aika && <span className="fd-aika">{v.aika}</span>}
          {v.otsikko && <h3>{otsikoksi(v.otsikko)}</h3>}
          <p>{v.teksti}</p>
        </li>
      ))}
    </ol>
  );
}

/** Kuva ja teksti samassa valkoisessa paneelissa. Ilman kuvaa teksti saa koko paneelin. */
export function KuvaJaTeksti({ id, otsikko, kuva, alt = '', kohta, toisin = false, children }: {
  id?: string; otsikko: string; kuva?: KuvaNimi; alt?: string; kohta?: string; toisin?: boolean; children: ReactNode;
}) {
  if (!kuva) {
    return (
      <Osio id={id}>
        <OsionOtsikko otsikko={otsikko} />
        <div className="fd-paneeli"><div className="fd-teksti">{children}</div></div>
      </Osio>
    );
  }
  return (
    <Osio id={id}>
      <div className={`fd-paneeli fd-jako${toisin ? ' fd-jako--toisin' : ''}`}>
        <div className="fd-jako-kuva"><Kuva nimi={kuva} alt={alt} kohta={kohta} sizes="(min-width: 1536px) 700px, (min-width: 1024px) 48vw, 100vw" /></div>
        <div className="fd-jako-teksti">
          <h2 className="ev-h2">{otsikoksi(otsikko)}</h2>
          <div className="fd-teksti">{children}</div>
        </div>
      </div>
    </Osio>
  );
}

/** Luvut riveinä: iso luku ja sen alla, mitä luku on ja mistä se on. */
export function Luvut({ luvut, palstoja }: { luvut: readonly { value: string; label: string; source?: string }[]; palstoja?: number }) {
  return (
    <dl className={`fd-luvut fd-luvut--rinnan${palstoja ? ' fd-luvut--rivit' : ''}`} style={{ '--n': palstoja ?? luvut.length } as CSSProperties}>
      {luvut.map((l) => (
        <div key={l.label}>
          <dt>{l.label}{l.source && <span className="fd-lahde">{l.source}</span>}</dt>
          <dd>{l.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export type JatkaKohde =
  | { sivu: string }
  | { osio: string }
  | { hotellit: string; sid: string; partner?: AffiliatePartner };

/** Jatka tästä: kolme seuraavaa tekoa yhdessä paneelissa. Tekstit `<avain>.nextSteps`. */
export function Jatka({ avain, kohteet }: { avain: string; kohteet: readonly JatkaKohde[] }) {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  const askeleet = (t(`${avain}.nextSteps.items`, { returnObjects: true }) as { title: string; body: string; cta: string }[]) || [];
  return (
    <Osio>
      <OsionOtsikko otsikko={t(`${avain}.nextSteps.headline`)} />
      <div className="fd-paneeli fd-jatka">
        {askeleet.map((a, i) => {
          const k = kohteet[i];
          const nimi = ilmanNuolta(a.cta);
          return (
            <div key={a.title}>
              <h3>{otsikoksi(a.title)}</h3>
              <p>{a.body}</p>
              {k && ('hotellit' in k ? (
                <AffiliateCTA partner={k.partner ?? 'hotels'} sid={k.sid} destination={k.hotellit} className="ev-nappi ev-nappi--teko">{nimi}<Nuoli suunta="ulos" /></AffiliateCTA>
              ) : 'osio' in k ? (
                <a href={`#${k.osio}`} className="ev-nappi ev-nappi--toinen">{nimi}<Nuoli /></a>
              ) : (
                <Link to={to(k.sivu)} className="ev-nappi ev-nappi--toinen">{nimi}<Nuoli /></Link>
              ))}
            </div>
          );
        })}
      </div>
    </Osio>
  );
}
