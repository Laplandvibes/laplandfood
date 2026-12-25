import { ArrowUpRight, Globe } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import type { Locale } from '../i18n/config'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'

/**
 * Nordicbuddies (Daisycon 20538, 7 %) — the flask and the cup, not the food.
 *
 * WHY THIS EXISTS AND WHY IT IS THE ONLY NB CARD ON THIS SITE. Nordicbuddies
 * sells licensed character wear; its catalogue contains no food at all (checked
 * against the advertiser's own feed 2026-08-24: 2 532 products, zero grocery,
 * zero kitchen textiles). On a food site that makes almost every placement
 * dishonest — except one. A picking day on the fells runs for hours and the
 * coffee comes along, and the shop's drinkware is the part of its catalogue
 * that genuinely answers that. The card says out loud that this is not a food
 * shop, because the reader deserves to know what they are clicking.
 *
 * It is deliberately NOT next to the Suomikauppa berries card at the foot of
 * this page: that card answers "what if I cannot get to the bog" (jams,
 * freeze-dried berries) and this one answers "what do I carry the coffee in".
 * Different question, different shop, ~80 lines apart.
 *
 * 🔴 PIPPI, NOT MOOMIN. The catalogue is 2 225 Moomin products against 267
 * Pippi, and the Moomin thermal bottles were right there — but the network's
 * standing rule is no Moomin in an LV ad unit until Moomin Characters answers
 * in writing (moomin_note in _affiliate/creatives.json).
 *
 * Facts read from the advertiser 2026-08-24, all from its own product pages:
 * the bottle is double-walled stainless steel, 550 ml; the cup is a reusable
 * PLA take-away mug; both in stock; shipping is tracked on every option and
 * free over 60 € inside the EU, the UK and Norway. No prices in the copy —
 * they move, and a stale price is a broken promise.
 *
 * Media laplandfood.com (Daisycon 424062) was approved by the advertiser
 * 2026-08-24; the Worker picks that media from the click's originating site.
 */

const FIN_BLUE = '#002F6C'

const GO = 'https://go.laplandvibes.com/go/nordicbuddies'
const SHOP = 'https://nordicbuddies.com'

const hrefFor = (sid: string, handle: string) =>
  `${GO}?sid=${encodeURIComponent(sid)}&dest=${encodeURIComponent(`${SHOP}/products/${handle}`)}`

interface Product {
  sid: string
  handle: string
  name: string
  desc: Record<Locale, string>
  /** Päivä, jona kaupan tuotesivu kertoi tuotteen loppuneen. Loppunutta ei näytetä (Vesa 23.12.2026, sääntö 115). */
  outOfStockSince?: string
}

const PRODUCTS: Product[] = [
  {
    sid: 'foraging_flask_bottle',
    // shop 2026-08-24: "Official Pippi Longstocking product", stainless steel +
    // PP lid + silicone, 550 ml, double-walled, in stock.
    handle: 'pippi-thermal-everyday-bottle-6103',
    name: 'Pippi Thermal Everyday Bottle',
    desc: {
      en: 'Double-walled stainless steel, 550 ml',
      fi: 'Kaksinkertainen teräsvaippa, 550 ml',
      de: 'Doppelwandiger Edelstahl, 550 ml',
      ja: '二重構造のステンレス、550 ml',
      es: 'Acero inoxidable de doble pared, 550 ml',
      'pt-BR': 'Aço inoxidável de parede dupla, 550 ml',
      'zh-CN': '双层不锈钢，550 毫升',
      ko: '이중벽 스테인리스, 550 ml',
      fr: 'Acier inoxydable double paroi, 550 ml',
      it: 'Acciaio inox a doppia parete, 550 ml',
      nl: 'Dubbelwandig roestvrij staal, 550 ml',
      sv: 'Dubbelväggigt rostfritt stål, 550 ml',
    },
    outOfStockSince: '2026-12-23',
  },
  {
    sid: 'foraging_flask_mug',
    // shop 2026-08-24: "BIODEGRADABLE TAKE-AWAY MUG … made of PLA", in stock.
    handle: 'pippi-take-away-mug',
    name: 'Pippi Take Away Mug',
    desc: {
      en: 'Reusable cup made of biodegradable PLA',
      fi: 'Uudelleenkäytettävä muki, biohajoavaa PLA:ta',
      de: 'Wiederverwendbarer Becher aus biologisch abbaubarem PLA',
      ja: '生分解性 PLA 製のくり返し使えるカップ',
      es: 'Vaso reutilizable de PLA biodegradable',
      'pt-BR': 'Copo reutilizável de PLA biodegradável',
      'zh-CN': '可重复使用的可生物降解 PLA 杯',
      ko: '생분해성 PLA 소재의 다회용 컵',
      fr: 'Gobelet réutilisable en PLA biodégradable',
      it: 'Tazza riutilizzabile in PLA biodegradabile',
      nl: 'Herbruikbare beker van biologisch afbreekbaar PLA',
      sv: 'Återanvändbar mugg i biologiskt nedbrytbar PLA',
    },
  },
]

/**
 * Kortti näytetään vain, kun sen molemmat tuotteet ovat kaupassa: teksti kertoo juuri pullosta ja mukista, eikä samassa
 * datassa ole kolmatta tuotetta, jolla rivin voisi täydentää. Kortti palaa, kun loppuneen `outOfStockSince` poistetaan.
 */
const ALL_IN_STOCK = PRODUCTS.every((p) => !p.outOfStockSince)

interface Copy {
  adLabel: string
  eyebrow: string
  headline: string
  body: string
  shipping: string
  cta: string
  soldBy: string
}

const COPY: Record<Locale, Copy> = {
  en: {
    adLabel: 'Ad',
    eyebrow: 'Coffee for the forest',
    headline: 'A bottle and a cup for berry picking.',
    body: 'Nordicbuddies is a company in Helsinki. The bottle and cup feature Pippi Longstocking and Mauri Kunnas characters. Orders over €60 ship free to the EU, the UK and Norway.',
    shipping: 'Ships worldwide, tracked',
    cta: 'View product',
    soldBy: 'Sold by Nordicbuddies',
  },
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Kahvi mukaan metsään',
    headline: 'Pullo ja muki marjaretkelle.',
    body: 'Nordicbuddies on helsinkiläinen yritys. Pullossa ja mukissa on Peppi Pitkätossun ja Mauri Kunnaksen hahmoja. Yli 60 euron tilaus lähetetään ilmaiseksi EU:hun, Britanniaan ja Norjaan.',
    shipping: 'Toimitus maailmanlaajuisesti, seurannalla',
    cta: 'Katso tuote',
    soldBy: 'Myynti: Nordicbuddies',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Kaffee für den Wald',
    headline: 'Flasche und Becher für die Beerentour.',
    body: 'Nordicbuddies ist ein Unternehmen aus Helsinki. Auf Flasche und Becher sind Figuren aus Pippi Langstrumpf und von Mauri Kunnas. Bestellungen über 60 Euro werden kostenlos in die EU, nach Großbritannien und nach Norwegen geschickt.',
    shipping: 'Weltweiter Versand, nachverfolgbar',
    cta: 'Zum Produkt',
    soldBy: 'Verkauf durch Nordicbuddies',
  },
  ja: {
    adLabel: '広告',
    eyebrow: 'コーヒーを持って森へ',
    headline: 'ベリー摘みに、ボトルとマグ。',
    body: 'Nordicbuddiesはヘルシンキの会社です。ボトルとマグには、長くつ下のピッピとマウリ・クンナスのキャラクターが描かれています。60 €を超える注文は、EU、イギリス、ノルウェーへ無料で発送されます。',
    shipping: '世界中へ配送・追跡付き',
    cta: '商品を見る',
    soldBy: '販売：Nordicbuddies',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Café para el bosque',
    headline: 'Una botella y una taza para ir a recoger bayas.',
    body: 'Nordicbuddies es una empresa de Helsinki. La botella y la taza tienen personajes de Pippi Calzaslargas y de Mauri Kunnas. Los pedidos de más de 60 € se envían gratis a la UE, el Reino Unido y Noruega.',
    shipping: 'Envíos a todo el mundo con seguimiento',
    cta: 'Ver producto',
    soldBy: 'Vendido por Nordicbuddies',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Café para levar à floresta',
    headline: 'Uma garrafa e uma caneca para a colheita de frutas silvestres.',
    body: 'A Nordicbuddies é uma empresa de Helsinque. A garrafa e a caneca têm personagens da Píppi Meialonga e de Mauri Kunnas. Pedidos acima de 60 € têm frete grátis para a UE, o Reino Unido e a Noruega.',
    shipping: 'Envio mundial com rastreio',
    cta: 'Ver produto',
    soldBy: 'Vendido pela Nordicbuddies',
  },
  'zh-CN': {
    adLabel: '广告',
    eyebrow: '带上咖啡去森林',
    headline: '采浆果时用的水瓶和杯子。',
    body: 'Nordicbuddies是一家赫尔辛基的公司。水瓶和杯子上有长袜子皮皮和毛里·库纳斯笔下的角色。订单超过60欧元，免费寄往欧盟、英国和挪威。',
    shipping: '全球配送，可追踪',
    cta: '查看商品',
    soldBy: '由 Nordicbuddies 销售',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '숲에 가져가는 커피',
    headline: '베리 따러 갈 때 챙기는 물병과 머그.',
    body: 'Nordicbuddies는 헬싱키에 있는 회사입니다. 물병과 머그에는 삐삐 롱스타킹과 마우리 쿤나스의 캐릭터가 있습니다. 60유로가 넘는 주문은 EU, 영국, 노르웨이까지 무료로 배송합니다.',
    shipping: '전 세계 배송, 추적 가능',
    cta: '상품 보기',
    soldBy: 'Nordicbuddies 판매',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Du café pour la forêt',
    headline: 'Une gourde et une tasse pour aller cueillir des baies.',
    body: 'Nordicbuddies est une entreprise d’Helsinki. La gourde et la tasse sont décorées de personnages de Fifi Brindacier et de Mauri Kunnas. Les commandes de plus de 60 € sont livrées gratuitement dans l’UE, au Royaume-Uni et en Norvège.',
    shipping: 'Livraison mondiale, avec suivi',
    cta: 'Voir le produit',
    soldBy: 'Vendu par Nordicbuddies',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Caffè per il bosco',
    headline: 'Una borraccia e una tazza per andare a raccogliere bacche.',
    body: 'Nordicbuddies è un’azienda di Helsinki. Sulla borraccia e sulla tazza ci sono i personaggi di Pippi Calzelunghe e di Mauri Kunnas. Gli ordini oltre i 60 € sono spediti gratis nell’UE, nel Regno Unito e in Norvegia.',
    shipping: 'Spedizione in tutto il mondo, tracciata',
    cta: 'Veda il prodotto',
    soldBy: 'Venduto da Nordicbuddies',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Koffie mee naar het bos',
    headline: 'Een fles en een beker voor het bessen plukken.',
    body: 'Nordicbuddies is een bedrijf uit Helsinki. Op de fles en de beker staan Pippi Langkous en figuren van Mauri Kunnas. Bestellingen boven 60 euro worden gratis verzonden naar de EU, het Verenigd Koninkrijk en Noorwegen.',
    shipping: 'Wereldwijde verzending, met track & trace',
    cta: 'Bekijk product',
    soldBy: 'Verkocht door Nordicbuddies',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'Kaffe med till skogen',
    headline: 'Flaska och mugg till bärturen.',
    body: 'Nordicbuddies är ett företag i Helsingfors. På flaskan och muggen finns figurer från Pippi Långstrump och av Mauri Kunnas. Beställningar över 60 euro skickas gratis till EU, Storbritannien och Norge.',
    shipping: 'Skickar över hela världen, spårbart',
    cta: 'Se produkten',
    soldBy: 'Säljs av Nordicbuddies',
  },
}

export default function NordicbuddiesPicks({ className = '' }: { className?: string }) {
  const { locale } = useLocale()
  const c = COPY[locale] ?? COPY.en
  if (!ALL_IN_STOCK) return null

  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-900/5 sm:p-8 ${className}`}
      style={{ borderTop: `3px solid ${FIN_BLUE}` }}
      aria-label={c.headline}
    >
      {/* Kumppanin merkki. Kaupan etusivulla on VALKOINEN sanamerkki (heidan
          oma navi on tumma); tama kortti on valkoinen, joten kaytossa on heidan
          tumma versionsa. Mitattu muste 3/3/3 => ~20:1 valkoista vasten. */}
      <div className="mb-5 flex flex-col gap-2">
        <span
          className="inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          style={{ backgroundColor: 'rgba(0,47,108,0.08)', color: FIN_BLUE }}
        >
          {c.adLabel}
        </span>
        <img
          src="/images/partners/nordicbuddies/logo.png"
          alt="Nordicbuddies"
          width={357}
          height={128}
          loading="lazy"
          decoding="async"
          className="h-7 w-auto max-w-[10rem] object-contain"
        />
      </div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: FIN_BLUE }}>
        {c.eyebrow}
      </p>

      <h2 className="mb-3 max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">{c.headline}</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{c.body}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {PRODUCTS.map((p) => (
          <a
            key={p.sid}
            href={hrefFor(p.sid, p.handle)}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => trackAffiliateClick(p.sid, 'nordicbuddies')}
            className="group flex flex-col rounded-2xl border bg-white p-5 no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,47,108,0.12)]"
            style={{ borderColor: 'rgba(0,47,108,0.14)' }}
          >
            {/* 🔴 Toisin kuin Suomikaupan kuvat, naman kaupan tuotekuvat ovat
                valkoisella pohjalla ja ilmavia => object-contain, ei cover:
                rajaus soisi pullon reunat pois. Lahde: kaupan oma tuotesivu. */}
            <div className="mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-white ring-1 ring-slate-900/5">
              <img
                src={`/images/partners/nordicbuddies/${p.handle}.webp`}
                alt={p.name}
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.closest('div')!.style.display = 'none' }}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Nordicbuddies</p>
            <p className="mt-1 font-bold leading-snug" style={{ color: FIN_BLUE }}>
              {p.name}
            </p>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{p.desc[locale] ?? p.desc.en}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: FIN_BLUE }}>
              {c.cta}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="flex items-center gap-2 text-sm text-slate-700">
          <Globe className="h-4 w-4 shrink-0" style={{ color: FIN_BLUE }} aria-hidden="true" />
          {c.shipping}
        </span>
        <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">{c.soldBy}</p>
      </div>

      <AffiliateDisclosure variant="inline" className="mt-6" />
    </section>
  )
}
