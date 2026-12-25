import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { johdantoPitka } from '../shared/uusiIlme/johdanto';
import { useLocale } from '../i18n/useLocale';

/** Osioiden taustat. Jokaisen osion alaväri on seuraavan osion yläväri (shared/uusiIlme/osat.css). */
export const VARIT = {
  lumi: 'var(--ev-lumi)',
  jaa: 'var(--ev-jaa)',
  sini: 'var(--ev-sini)',
  pinkki: 'var(--ev-pinkki)',
} as const;
export type Vari = keyof typeof VARIT;

export const taustat = (yla: Vari, ala: Vari, korostus: Vari = 'pinkki'): CSSProperties =>
  ({
    '--yla': VARIT[yla],
    '--ala': VARIT[ala],
    '--korostus': VARIT[korostus],
    ...(yla === ala ? { '--keski': VARIT[ala] } : {}),
  }) as CSSProperties;

const NUOLI = {
  oikea: 'M5 12h14M13 6l6 6-6 6',
  ulos: 'M7 17 17 7M8 7h9v9',
  vasen: 'M19 12H5M11 6l-6 6 6 6',
} as const;
export type Suunta = keyof typeof NUOLI;

export function Nuoli({ suunta = 'oikea' }: { suunta?: Suunta }) {
  return (
    <svg className="ev-nuoli" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  );
}

/** Tekstien lopussa ollut oma nuoli pois, koska nappi ja linkki piirtävät sen itse. */
export const ilmanNuolta = (s: string): string => s.replace(/\s*[→➔➜›]\s*$/, '').trim();

/**
 * Yhden lauseen otsikko ilman loppupistettä. Kysymykset, kahden lauseen otsikot ja lyhenteet pysyvät.
 * Sama sääntö kaikilla kielillä, koska osassa käännöksistä piste on vielä mukana.
 */
export function otsikoksi(s: string): string {
  const t = (s ?? '').trim();
  if (!/[.。]$/.test(t)) return t;
  const alku = t.slice(0, -1);
  return /[.。!?！？](?=.)/.test(alku) ? t : alku;
}

/** Väli kahden tekstin välissä. Japanissa ja kiinassa sitä ei ole. */
export function Vali() {
  const { locale } = useLocale();
  return <>{locale === 'ja' || locale === 'zh-CN' ? '' : ' '}</>;
}
/** Välimerkki koodissa: japanissa ja kiinassa omat merkit. */
export const valimerkki = (kieli: string, m: '.' | ','): string =>
  kieli === 'ja' || kieli === 'zh-CN' ? (m === '.' ? '。' : '、') : m;

/** Myrkytystietokeskus, auki ympäri vuorokauden. Numero on sama kaikilla kielillä, ja se on aina napautettava. */
export const MYRKYTYSNUMERO = '0800 147 111';
export const MYRKYTYSPUHELIN = 'tel:0800147111';

function numerolla(teksti: string): ReactNode {
  const osat = teksti.split(MYRKYTYSNUMERO);
  if (osat.length === 1) return teksti;
  return osat.map((o, i) => <Fragment key={i}>{i > 0 && <a href={MYRKYTYSPUHELIN} className="fd-numero">{MYRKYTYSNUMERO}</a>}{o}</Fragment>);
}
function jasenna(teksti: string): ReactNode {
  const osat = teksti.split(/(<strong>[\s\S]*?<\/strong>|<em>[\s\S]*?<\/em>)/);
  if (osat.length === 1) return numerolla(teksti);
  return osat.map((o, i) => {
    const m = o.match(/^<(strong|em)>([\s\S]*)<\/\1>$/);
    if (!m) return <Fragment key={i}>{numerolla(o)}</Fragment>;
    return m[1] === 'strong' ? <strong key={i}>{jasenna(m[2])}</strong> : <em key={i}>{jasenna(m[2])}</em>;
  });
}
/** Teksti, jossa voi olla <strong> ja <em>. Avain on pages.json-tiedostossa. */
export function Muotoiltu({ avain }: { avain: string }) {
  const { t } = useTranslation('pages');
  return <>{jasenna(t(avain))}</>;
}

export function OsionOtsikko({ otsikko, johdanto, id, children }: { otsikko: string; johdanto?: string; id?: string; children?: ReactNode }) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2 id={id}>{otsikoksi(otsikko)}</h2>
        {johdanto && <p className="ev-ots-johdanto">{johdanto}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  );
}

/** Sivun osio: sama väli ja sama leveys joka paikassa. */
export function Osio({ id, tausta, luokka, nimi, children }: { id?: string; tausta?: CSSProperties; luokka?: string; nimi?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={nimi} className={luokka ? `ev-osio ${luokka}` : 'ev-osio'} style={tausta}>
      <div className="ev-sisus">{children}</div>
    </section>
  );
}

export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1;
  return (
    <div className="fd-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'fd-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary>
            <span>{f.q}</span>
            <i aria-hidden="true" />
          </summary>
          <div>{typeof f.a === 'string' ? <p>{f.a}</p> : f.a}</div>
        </details>
      ))}
    </div>
  );
}
