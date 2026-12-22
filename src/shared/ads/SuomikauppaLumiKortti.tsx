import './mainos.css'
import { SuomikauppaKortti, type SuomikauppaCopy, type KampanjaClickHandler } from './KampanjaKortti'
import type { RailLang } from './ProductRail'

/**
 * SuomikauppaLumiKortti — Suomikauppa-mainos Lumi-hahmolla (riekko ja postilaukku).
 *
 * Hero 22.12.2026:
 * - Vain ulkomaisille kielille (ei fi).
 * - Lumi on omassa osiossaan (lumi-levea.webp / lumi-mobiili.webp), EI tuotekuvien
 *   päällä eikä yhdistettynä niihin (Daisycon GTC 2.6 kieltää kumppanin kuvien muokkaamisen).
 * - Kaksi versiota A/B-koetta varten: ?hahmo=0 tai showCharacter={false} näyttää
 *   verrokkiversion ilman hahmoa (SuomikauppaKortti).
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

export interface LumiLocaleCopy {
  headline: string
  disclosure: string
  alt: string
}

export const LUMI_COPY_DEFAULT: Partial<Record<RailLang, LumiLocaleCopy>> = {
  "en": {
    "headline": "Lumi carries the post. Suomikauppa ships the jam.",
    "disclosure": "Lumi is an AI character by LaplandVibes. We earn a commission if you buy through the link.",
    "alt": "Lumi, the LaplandVibes willow ptarmigan character with a mailbag"
  },
  "de": {
    "headline": "Lumi trägt die Post aus. Die Marmelade verschickt Suomikauppa.",
    "disclosure": "Lumi ist eine KI-Figur von LaplandVibes. Wir erhalten eine Provision, wenn Sie über den Link kaufen.",
    "alt": "Lumi, die Moorschneehuhn-Figur von LaplandVibes, mit einer Posttasche"
  },
  "ja": {
    "headline": "手紙を運ぶのはLumi。ジャムを送るのはSuomikauppa。",
    "disclosure": "LumiはLaplandVibesのAIキャラクターです。リンクからご購入いただくと、私たちに手数料が入ります。",
    "alt": "郵便かばんを肩に掛けた、LaplandVibesのカラフトライチョウのキャラクターLumi"
  },
  "es": {
    "headline": "Lumi reparte el correo. La mermelada la envía Suomikauppa.",
    "disclosure": "Lumi es un personaje de IA de LaplandVibes. Ganamos una comisión si compra a través del enlace.",
    "alt": "Lumi, personaje de LaplandVibes, un lagópodo común con una bolsa de correo"
  },
  "pt-BR": {
    "headline": "Lumi entrega as cartas. Quem envia a geleia é a Suomikauppa.",
    "disclosure": "Lumi é uma personagem de IA do LaplandVibes. Recebemos uma comissão se você comprar pelo link.",
    "alt": "Lumi, personagem do LaplandVibes, um lagópode-escocês com uma bolsa de correio"
  },
  "zh-CN": {
    "headline": "Lumi 负责送信。果酱由 Suomikauppa 寄出。",
    "disclosure": "Lumi 是 LaplandVibes 的 AI 角色。通过此链接购买，我们会获得佣金。",
    "alt": "LaplandVibes 的柳雷鸟角色 Lumi，背着邮包"
  },
  "ko": {
    "headline": "편지는 Lumi가 나릅니다. 잼은 Suomikauppa가 보냅니다.",
    "disclosure": "Lumi는 LaplandVibes의 AI 캐릭터입니다. 링크로 구매하시면 저희가 수수료를 받습니다.",
    "alt": "우편 가방을 멘 LaplandVibes의 버들뇌조 캐릭터 Lumi"
  },
  "fr": {
    "headline": "Lumi porte le courrier. La confiture, c’est Suomikauppa qui l’expédie.",
    "disclosure": "Lumi est un personnage IA de LaplandVibes. Nous recevons une commission si vous achetez via le lien.",
    "alt": "Lumi, personnage de LaplandVibes, un lagopède des saules avec une sacoche de facteur"
  },
  "it": {
    "headline": "Lumi porta la posta. La marmellata la spedisce Suomikauppa.",
    "disclosure": "Lumi è un personaggio IA di LaplandVibes. Riceviamo una commissione se acquista tramite il link.",
    "alt": "Lumi, personaggio di LaplandVibes, una pernice bianca nordica con una borsa da postina"
  },
  "nl": {
    "headline": "Lumi bezorgt de post. Suomikauppa verstuurt de jam.",
    "disclosure": "Lumi is een AI-personage van LaplandVibes. Wij ontvangen een commissie als u via de link koopt.",
    "alt": "Lumi, personage van LaplandVibes, een moerassneeuwhoen met een posttas"
  },
  "sv": {
    "headline": "Lumi bär ut posten. Suomikauppa skickar sylten.",
    "disclosure": "Lumi är en AI-figur från LaplandVibes. Vi får provision om du handlar via länken.",
    "alt": "Lumi, figur från LaplandVibes, en dalripa med postväska"
  }
}

function workerHref(partner: string, sid: string, dest?: string): string {
  const q = new URLSearchParams({ sid })
  if (dest) q.set('dest', dest)
  return `${WORKER}/${partner}?${q.toString()}`
}

function resolveShowCharacter(propVal?: boolean): boolean {
  if (typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('hahmo')
    if (p === '0' || p === 'false') return false
    if (p === '1' || p === 'true') return true
  }
  return propVal ?? true
}

export interface SuomikauppaLumiKorttiProps {
  lang: RailLang
  sid: string
  copyByLang: Partial<Record<RailLang, SuomikauppaCopy>>
  lumiCopyByLang?: Partial<Record<RailLang, LumiLocaleCopy>>
  logoSrc?: string
  wideCharacterSrc?: string
  mobileCharacterSrc?: string
  unmodifiedTiles?: boolean
  showCharacter?: boolean
  onCtaClick?: KampanjaClickHandler
  className?: string
}

export function SuomikauppaLumiKortti({
  lang,
  sid,
  copyByLang,
  lumiCopyByLang = LUMI_COPY_DEFAULT,
  logoSrc = '/images/partners/suomikauppa.png',
  wideCharacterSrc = '/images/ads/lumi-levea.webp',
  mobileCharacterSrc = '/images/ads/lumi-mobiili.webp',
  unmodifiedTiles = true,
  showCharacter,
  onCtaClick,
  className = '',
}: SuomikauppaLumiKorttiProps) {
  if (lang === 'fi') return null
  const withChar = resolveShowCharacter(showCharacter)
  if (!withChar) {
    return (
      <SuomikauppaKortti
        lang={lang}
        sid={sid}
        copyByLang={copyByLang}
        logoSrc={logoSrc}
        unmodifiedTiles={unmodifiedTiles}
        onCtaClick={onCtaClick}
        className={className}
      />
    )
  }

  const c = copyByLang[lang] ?? copyByLang.en
  const lc = lumiCopyByLang[lang] ?? lumiCopyByLang.en ?? LUMI_COPY_DEFAULT.en!
  if (!c) return null

  const label = AD_LABEL[lang] ?? 'Ad'
  const allSid = `${sid}_all`
  const allHref = workerHref('suomikauppa', allSid, 'https://suomikauppa.fi/collections/all')

  return (
    <aside
      className={`lvm lvm--sk lvm--sk-lumi ${className}`}
      aria-label={`${label}, Suomikauppa`}
      data-ad-variant="character-lumi"
    >
      <div className="lvm-lumi-hero">
        <div className="lvm-lumi-yla">
          <span className="lvm-logo">
            <img src={logoSrc} alt="Suomikauppa.fi" style={{ height: 30, width: 'auto' }} loading="lazy" decoding="async" />
          </span>
          <span className="lvm-merkki">{label}, Suomikauppa</span>
        </div>

        <div className="lvm-lumi-kuva">
          <picture>
            <source media="(min-width: 560px)" srcSet={wideCharacterSrc} />
            <img src={mobileCharacterSrc} alt={lc.alt} loading="lazy" decoding="async" />
          </picture>
        </div>

        <div className="lvm-lumi-copy">
          <h2 className="lvm-otsikko">{lc.headline}</h2>
          <p className="lvm-teksti">{c.body}</p>
        </div>
      </div>

      <div className="lvm-lumi-tuotteet">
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

        <div className="lvm-lumi-ala">
          <a
            className="lvm-nappi"
            href={allHref}
            target="_blank"
            rel={REL}
            onClick={() => onCtaClick?.('suomikauppa', allSid, allHref)}
          >
            {c.cta}
          </a>
          <p className="lvm-pieni">{lc.disclosure}</p>
        </div>
      </div>
    </aside>
  )
}
