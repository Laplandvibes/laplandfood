import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { PHOTO_CREDITS, STOCK_RECEIPTS } from '../data/photoCredits';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

/**
 * Kuvien tekijät yhtenä avattavana rivinä sivun lopussa ennen uutiskirjekorttia (SAANNOT 15, 83 c, 121).
 * Kuvan päällä tai osion alla ei näytetä tekijää, lisenssiä eikä kuvatekstiä.
 */
const PAATTEET = ['.jpg', '.webp', '-1920.webp', '-1920.jpg', '-1600.jpg', '-1200.jpg', '-1200.webp'];
interface Tekijatieto { author: string; license: string; licenseUrl?: string; sourceUrl: string; place?: string; modified?: boolean }
/** Rakennus lisää kuvapolkuihin version (?v=…), joten taulujen avaimet luetaan ilman sitä. */
const ilmanVersiota = <T,>(t: Record<string, T>): Record<string, T> => Object.fromEntries(Object.entries(t).map(([k, v]) => [k.split('?')[0], v]));
const TEKIJAT = ilmanVersiota(PHOTO_CREDITS);
const KUITIT = ilmanVersiota(STOCK_RECEIPTS);
/** Kuvan tekijä ja lisenssi. Ilman tietoa kuva on verkoston oma. */
export function tekija(nimi: string): Tekijatieto | undefined {
  for (const p of PAATTEET) {
    const avain = ['/images', `${nimi}${p}`].join('/');
    const c = TEKIJAT[avain];
    if (c) return c;
    const r = KUITIT[avain];
    if (r) return { author: r.author, license: r.license.split(' (')[0], sourceUrl: r.url };
  }
  return undefined;
}

export type TekijaKohde = KuvaNimi | { kuva: KuvaNimi; teksti: string } | undefined | null | false;

export default function KuvienTekijat({ kuvat, pohja = '#DCE9F7', kumppanit = false }: {
  /** Kaikki sivulla näkyvät kuvat. Omalle kuvalle voi antaa tekstin (mitä ja missä), muuten se on yhteisellä rivillä. */
  kuvat: readonly TekijaKohde[];
  pohja?: string;
  /** Sivulla on kumppanilinkkejä: niistä kertova lause on sivun lopussa samassa reunassa (SAANNOT 63). */
  kumppanit?: boolean;
}) {
  const { t } = useTranslation('common');
  const { locale } = useLocale();
  const vali = locale === 'ja' || locale === 'zh-CN' ? '、' : ', ';
  const nahty = new Set<string>();
  const rivit: { avain: string; paikka?: string; c?: Tekijatieto; teksti?: string }[] = [];
  let omia = false;
  for (const k of kuvat) {
    if (!k) continue;
    const nimi = typeof k === 'string' ? k : k.kuva;
    const c = tekija(nimi);
    const teksti = typeof k === 'string' ? undefined : k.teksti;
    if (!c && !teksti) { omia = true; continue; }
    const avain = c ? c.sourceUrl : teksti!;
    if (nahty.has(avain)) continue;
    nahty.add(avain);
    rivit.push({ avain, paikka: c?.place || undefined, c, teksti: c ? undefined : teksti });
  }
  if (!rivit.length && !kumppanit && !omia) return null;
  return (
    <div className="fd-loppu" style={{ '--fd-loppu-pohja': pohja } as CSSProperties}>
      <div className="ev-sisus">
        {kumppanit && <div className="fd-kumppanit"><p role="note">{t('affiliateDisclosure.page')}</p></div>}
        {(rivit.length > 0 || omia) && (
          <details className="fd-tekijat">
            <summary>{t('ui.photoCredits')} ({rivit.length + (omia ? 1 : 0)})</summary>
            <ul>
              {rivit.map((r) => (
                <li key={r.avain}>
                  {r.c ? (
                    <>
                      {r.paikka && <>{r.paikka}{vali}</>}
                      <a href={r.c.sourceUrl} target="_blank" rel="noopener" translate="no">{r.c.author}</a>
                      {vali}
                      {r.c.licenseUrl ? <a href={r.c.licenseUrl} target="_blank" rel="license noopener">{r.c.license}</a> : r.c.license}
                      {r.c.modified && <>{vali}{t('photo.modified')}</>}
                    </>
                  ) : (
                    <>{r.teksti}{vali}LaplandVibes</>
                  )}
                </li>
              ))}
              {omia && <li>{t('photo.credit')}</li>}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
