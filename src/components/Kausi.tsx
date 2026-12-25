import { Link } from 'react-router-dom';
import { useLocale } from '../i18n/useLocale';
import { LOCALE_BCP47 } from '../i18n/config';

/** Kypsä aika kuukausina: 7 = heinäkuun alku, 7.5 = heinäkuun puoliväli, 9 = syyskuun alku. */
export interface Kausijakso { alku: number; loppu: number }

/** Milloin marja on kypsä. Jaksot ovat samat kuin sivujen teksteissä (`berries.guides.cards[n].season`). */
export const MARJAKAUSI = {
  cloudberry: { alku: 7.5, loppu: 8.5 },
  bilberry: { alku: 7.75, loppu: 10 },
  lingonberry: { alku: 8.75, loppu: 11 },
  seaBuckthorn: { alku: 9, loppu: 11 },
} as const satisfies Record<string, Kausijakso>;

export function kuukaudenNimi(kk: number, kieli: string, tyyli: 'short' | 'long' | 'narrow'): string {
  const s = new Intl.DateTimeFormat(kieli, { month: tyyli, timeZone: 'UTC' }).format(new Date(Date.UTC(2026, kk - 1, 15)));
  return s.replace(/\.$/, '');
}

const VARIT = ['#F59E0B', '#1D4ED8', '#BE123C', '#F97316'];

/**
 * Neljän marjan kalenteri rinnakkain: heinäkuusta marraskuuhun. Palkki on marjan kypsä aika, ja aika on myös sanoina.
 */
export function Marjakalenteri({ marjat }: { marjat: readonly { avain: keyof typeof MARJAKAUSI; nimi: string; aika: string; sivu: string }[] }) {
  const { locale, to } = useLocale();
  const kieli = LOCALE_BCP47[locale];
  const eka = 7; const kuita = 5;
  const osuus = (x: number) => `${((x - eka) / kuita) * 100}%`;
  const cjk = locale === 'ja' || locale === 'ko' || locale === 'zh-CN';
  return (
    <div className="fd-kalenteri">
      <div className="fd-kalenteri-rivi fd-kalenteri-rivi--kk" aria-hidden="true">
        <span />
        <div className="fd-kalenteri-kk">{Array.from({ length: kuita }, (_, i) => <span key={i}>{kuukaudenNimi(eka + i, kieli, 'short')}</span>)}</div>
      </div>
      {marjat.map((m, i) => {
        const j = MARJAKAUSI[m.avain];
        return (
          <div key={m.avain} className="fd-kalenteri-rivi">
            <Link to={to(m.sivu)} style={cjk ? { wordBreak: 'keep-all' } : undefined}>{m.nimi}</Link>
            <div className="fd-kalenteri-ura" aria-hidden="true">
              <i style={{ left: osuus(j.alku), right: `calc(100% - ${osuus(j.loppu)})`, ['--vari' as string]: VARIT[i] }} />
            </div>
            <span className="fd-kalenteri-aika">{m.aika}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Yhden marjan kausi kahdentoista kuukauden rivinä. */
export default function Kausi({ jakso, nimi }: { jakso: Kausijakso; nimi: string }) {
  const { locale } = useLocale();
  const kieli = LOCALE_BCP47[locale];
  return (
    <div className="fd-kausi" role="img" aria-label={nimi}>
      <ol aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => {
          const kk = i + 1;
          const alku = Math.max(jakso.alku, kk); const loppu = Math.min(jakso.loppu, kk + 1);
          const osa = loppu - alku;
          const tila = osa <= 0 ? undefined : osa > 0.8 ? '1' : alku > kk ? 'alku' : 'loppu';
          return <li key={kk} data-kypsa={tila}>{kuukaudenNimi(kk, kieli, 'narrow')}</li>;
        })}
      </ol>
    </div>
  );
}
