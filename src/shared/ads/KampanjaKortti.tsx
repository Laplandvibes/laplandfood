import './mainos.css'
import { hintaTuore, lukupaiva, type RailLang } from './ProductRail'

/**
 * KampanjaKortti — LaplandVibes-verkoston uusi yhteinen mainosrunko (21.12.2026).
 *
 * Korvaa vieritettävät ProductRail-tuoterivit ja vanhat sähkövertailut kolmella
 * tarkoitukseen suunnitellulla korttimuodolla:
 *   1. `suomikauppa`         — vain ulkomaisille kielille (ei `fi`), alkuperäiset
 *                              kuvat valkoisilla laatoilla (Daisycon 2.6), ei hintoja
 *                              ennen kuin Daisycon-syöte palauttaa HTTP 200.
 *   2. `scandinavianoutdoor` — vain `fi`, 3 talvituotetta tuoreesta Adtraction-syötteestä;
 *                              yli 7 päivää vanha hinta piiloutuu automaattisesti.
 *   3. `kaamos-fortum`       — vain `fi` ja `en` (stayinlapland.com + laplandwork.com
 *                              muuttosivut; EI kausityö-, lasten- eikä joulusivuille).
 *                              Sisältää KSL 2:4 Mainos-merkinnän, tekoälyhahmo- ja
 *                              palkkiotiedon sekä EN-versiossa henkilötunnusehdon.
 *
 * Kaikki linkit kulkevat Workerin kautta (`go.laplandvibes.com/go/<kumppani>`),
 * rel="sponsored nofollow noopener" (ilman noreferreriä).
 */

const WORKER = 'https://go.laplandvibes.com/go'
const REL = 'sponsored nofollow noopener'

const AD_LABEL: Record<RailLang, string> = {
  en: 'Ad',
  fi: 'Mainos',
  de: 'Anzeige',
  ja: '広告',
  es: 'Anuncio',
  'pt-BR': 'Publicidade',
  'zh-CN': '广告',
  ko: '광고',
  fr: 'Publicité',
  it: 'Pubblicità',
  nl: 'Advertentie',
  sv: 'Annons',
}

function workerHref(partner: string, sid: string, dest?: string): string {
  const q = new URLSearchParams({ sid })
  if (dest) q.set('dest', dest)
  return `${WORKER}/${partner}?${q.toString()}`
}

function fmtEur(price: number, lang: RailLang): string {
  return new Intl.NumberFormat(lang === 'pt-BR' ? 'pt-BR' : lang === 'en' ? 'en-GB' : lang, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)
}

export interface KampanjaClickHandler {
  (partnerKey: string, sid: string, href: string): void
}

/* ── 1. Suomikauppa (vain ulkomaiset kielet) ───────────────────────────────── */

export interface SuomikauppaItem {
  sku: string
  title: string
  meta: string
  url: string
  image: string
}

export interface SuomikauppaCopy {
  headline: string
  body: string
  cta: string
  note: string
  items: [SuomikauppaItem, SuomikauppaItem, SuomikauppaItem, SuomikauppaItem]
}

export interface SuomikauppaKorttiProps {
  lang: RailLang
  sid: string
  copyByLang: Partial<Record<RailLang, SuomikauppaCopy>>
  logoSrc?: string
  /** Oletus true: Daisycon 2.6 -säännön vuoksi tuotekuvia ei syvätä ennen kirjallista lupaa. */
  unmodifiedTiles?: boolean
  onCtaClick?: KampanjaClickHandler
  className?: string
}

export function SuomikauppaKortti({
  lang,
  sid,
  copyByLang,
  logoSrc = '/images/partners/suomikauppa.png',
  unmodifiedTiles = true,
  onCtaClick,
  className = '',
}: SuomikauppaKorttiProps) {
  // Strategia 20.12.2026: Suomikauppa näytetään ulkomaisille, ei suomeksi.
  if (lang === 'fi') return null
  const c = copyByLang[lang] ?? copyByLang.en
  if (!c) return null

  const label = AD_LABEL[lang] ?? 'Ad'
  const allSid = `${sid}_all`
  const allHref = workerHref('suomikauppa', allSid, 'https://suomikauppa.fi/collections/all')

  return (
    <aside className={`lvm lvm--sk ${className}`} aria-label={`${label}, Suomikauppa`}>
      <div className="lvm-rivi">
        <div className="lvm-copy">
          <div className="lvm-yla">
            <span className="lvm-logo">
              <img src={logoSrc} alt="Suomikauppa.fi" style={{ height: 30, width: 'auto' }} loading="lazy" decoding="async" />
            </span>
            <span className="lvm-merkki">{label}</span>
          </div>
          <h2 className="lvm-otsikko">{c.headline}</h2>
          <p className="lvm-teksti">{c.body}</p>
        </div>

        <div className="lvm-asetelma">
          {c.items.map((item) => {
            const itemSid = `${sid}_${item.sku}`
            const href = workerHref('suomikauppa', itemSid, item.url)
            return (
              <a
                key={item.sku}
                className={`lvm-tuote${unmodifiedTiles ? ' lvm-tuote--laatta' : ''}`}
                href={href}
                target="_blank"
                rel={REL}
                onClick={() => onCtaClick?.('suomikauppa', itemSid, href)}
              >
                <div className="k">
                  <img src={item.image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="t">
                  <strong>{item.title}</strong>
                  <span className="m">{item.meta}</span>
                </div>
              </a>
            )
          })}
        </div>

        <div className="lvm-teko">
          <a
            className="lvm-nappi"
            href={allHref}
            target="_blank"
            rel={REL}
            onClick={() => onCtaClick?.('suomikauppa', allSid, allHref)}
          >
            {c.cta}
          </a>
          <p className="lvm-pieni">{c.note}</p>
        </div>
      </div>
    </aside>
  )
}

/* ── 2. Scandinavian Outdoor (vain fi, talvituotteet + 7 pv hintavahti) ────── */

export interface SoTuote {
  sku: string
  title: string
  meta: string
  price: number
  url: string
  image: string
}

export interface ScandinavianOutdoorKorttiProps {
  lang: RailLang
  sid: string
  fetchedAt: string
  items: readonly SoTuote[]
  heroImageSrc?: string
  logoSrc?: string
  categoryUrl?: string
  onCtaClick?: KampanjaClickHandler
  className?: string
}

export function ScandinavianOutdoorKortti({
  lang,
  sid,
  fetchedAt,
  items,
  heroImageSrc = '/images/ads/scandinavianoutdoor-merino.png',
  logoSrc = '/images/partners/scandinavianoutdoor.png',
  categoryUrl = 'https://scandinavianoutdoor.fi/vaatteet/alus-ja-valiasut/merinovilla-alusasut/',
  onCtaClick,
  className = '',
}: ScandinavianOutdoorKorttiProps) {
  // Strategia 20.12.2026: FI-ohjelma (scandinavianoutdoor.fi) näytetään vain suomeksi.
  if (lang !== 'fi') return null

  const fresh = hintaTuore(fetchedAt)
  const allSid = `${sid}_all`
  const allHref = workerHref('scandinavianoutdoor', allSid, categoryUrl)

  return (
    <aside className={`lvm lvm--so ${className}`} aria-label="Mainos, Scandinavian Outdoor">
      <div className="lvm-rivi">
        <div className="lvm-copy">
          <div className="lvm-yla">
            <span className="lvm-logo">
              <img src={logoSrc} alt="Scandinavian Outdoor" style={{ height: 40, width: 'auto' }} loading="lazy" decoding="async" />
            </span>
            <span className="lvm-merkki">Mainos</span>
          </div>
          <h2 className="lvm-otsikko">Haalarin saat lainaksi. Kerraston tuot&nbsp;itse.</h2>
          <p className="lvm-teksti">
            Huskyajelulla istut paikallasi pakkasessa. Monella retkellä järjestäjä lainaa haalarin ja kengät, joten
            lämpö on kiinni siitä, mitä puet alle.
          </p>
        </div>

        <div className="lvm-nainen">
          <img src={heroImageSrc} alt="Merinokerrasto päällä" loading="lazy" decoding="async" />
        </div>

        <div className="lvm-lista">
          {items.slice(0, 3).map((item) => {
            const itemSid = `${sid}_${item.sku}`
            const href = workerHref('scandinavianoutdoor', itemSid, item.url)
            return (
              <a
                key={item.sku}
                href={href}
                target="_blank"
                rel={REL}
                onClick={() => onCtaClick?.('scandinavianoutdoor', itemSid, href)}
              >
                <span className="p">
                  <img src={item.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span>
                  <strong>{item.title}</strong>
                  <span className="m">{item.meta}</span>
                </span>
                {fresh ? <b>{fmtEur(item.price, 'fi')}</b> : null}
              </a>
            )
          })}
        </div>

        <div className="lvm-teko">
          <a
            className="lvm-nappi"
            href={allHref}
            target="_blank"
            rel={REL}
            onClick={() => onCtaClick?.('scandinavianoutdoor', allSid, allHref)}
          >
            Katso kerrastot
          </a>
          <p className="lvm-pieni">
            {fresh
              ? `Hinnat Scandinavian Outdoorin tuotetiedoista ${lukupaiva(fetchedAt, 'fi')}. Saamme palkkion ostosta linkin kautta.`
              : 'Ajantasainen hinta ja koot näkyvät Scandinavian Outdoorin sivulla. Saamme palkkion, jos ostat linkin kautta.'}
          </p>
        </div>
      </div>
    </aside>
  )
}

/* ── 3. Kaamos ja Fortum (vain fi ja en, stayinlapland + laplandwork muutto) ─ */

export interface KaamosFortumKorttiProps {
  lang: RailLang
  sid: string
  /** EN-linkki vie Fortumin englanninkieliselle sivulle; tarkista Adtractionista palkkiokirjaus ennen julkaisua. */
  enDestUrl?: string
  logoSrc?: string
  characterImageSrc?: string
  onCtaClick?: KampanjaClickHandler
  className?: string
}

const KAAMOS_FORTUM_COPY = {
  fi: {
    aria: 'Mainos, Fortum',
    label: 'Mainos',
    alt: 'Kaamos, LaplandVibesin ilveshahmo, lyhty kädessä',
    headline: 'Kaamos pärjää lyhdyllä. Sinun kotisi\u00A0ei.',
    body: 'Vuokralla asuva tekee sähkösopimuksen yleensä itse. Fortumilla sen voi tehdä verkossa jo ennen muuttopäivää.',
    facts: ['Pörssisähkö tai kiinteä hinta', 'Toimitus koko Suomeen'] as const,
    cta: 'Katso Fortumin sopimukset',
    disclosure: 'Kaamos on LaplandVibesin tekoälyhahmo. Saamme palkkion, jos teet sopimuksen linkin kautta.',
  },
  en: {
    aria: 'Ad, Fortum',
    label: 'Ad',
    alt: 'Kaamos, the LaplandVibes lynx character, holding a lantern',
    headline: 'Kaamos gets by with a lantern. Your home\u00A0won’t.',
    body: 'Tenants in Finland usually arrange their own electricity. You can order from Fortum online in English once you have a Finnish personal identity code.',
    facts: ['Spot or fixed price', 'Anywhere in Finland'] as const,
    cta: 'See Fortum contracts',
    disclosure: 'Kaamos is an AI character by LaplandVibes. We earn a commission if you sign up through this link.',
  },
} as const

export function KaamosFortumKortti({
  lang,
  sid,
  enDestUrl = 'https://www.fortum.com/fi/sahkoa/en/electricity-for-home',
  logoSrc = '/images/partners/fortum.png',
  characterImageSrc = '/images/ads/kaamos-levea.jpg',
  onCtaClick,
  className = '',
}: KaamosFortumKorttiProps) {
  // Strategia 20.12.2026: vain fi ja en (muilta kieliltä pois).
  if (lang !== 'fi' && lang !== 'en') return null
  const c = KAAMOS_FORTUM_COPY[lang]
  const href = workerHref('fortum', sid, lang === 'en' ? enDestUrl : undefined)

  return (
    <aside className={`lvm lvm--ka ${className}`} aria-label={c.aria}>
      <div className="lvm-rivi">
        <div className="lvm-yla">
          <span className="lvm-logo">
            <img src={logoSrc} alt="Fortum" style={{ height: 36, width: 'auto' }} loading="lazy" decoding="async" />
          </span>
          <span className="lvm-merkki">{c.label}</span>
        </div>

        <div className="lvm-hahmo">
          <img src={characterImageSrc} alt={c.alt} loading="lazy" decoding="async" />
        </div>

        <div className="lvm-copy">
          <h2 className="lvm-otsikko">{c.headline}</h2>
          <p className="lvm-teksti">{c.body}</p>
          <ul className="lvm-faktat">
            {c.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <a
            className="lvm-nappi"
            href={href}
            target="_blank"
            rel={REL}
            onClick={() => onCtaClick?.('fortum', sid, href)}
          >
            {c.cta}
          </a>
          <p className="lvm-pieni">{c.disclosure}</p>
        </div>
      </div>
    </aside>
  )
}
