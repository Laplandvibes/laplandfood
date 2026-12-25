import { ArrowRight, Globe, Package } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import type { Locale } from '../i18n/config'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'

/**
 * Suomikauppa.fi (Daisycon 17977, 7 %) — suomalaiset elintarvikkeet kotiin.
 *
 * Sijoitettu Local ingredients -sivulle, ja se on ainoa paikka jossa tämä
 * kortti on rehellinen: sivu kertoo mitä Lapissa syödään, ja lukija jää
 * väistämättä kysymyksen kanssa jota sivu ei ratkaise, eli mistä näitä saa
 * kotoa käsin. Kauppa on siis vastaus sivun omaan aukkoon, ei keskeytys.
 *
 * 🔴 Tähän EI tule lihatuotteita. Kaupan valikoimassa on poron kuivalihaa,
 * mutta liha ja maito pysähtyvät Britannian, Yhdysvaltojen, Japanin ja
 * Australian tuontisääntöihin, eikä tämä sivusto tiedä lukijan maata.
 * Nostetut tuoteryhmät (marjat, kahvi, ruisleipä, makeiset) ovat kuivia ja
 * säilyviä, eli ne kulkevat kaikkialle. Yksityiskohdat hubin artikkelissa
 * laplandvibes.com/blog/order-finnish-food-and-gifts-abroad.
 *
 * Media laplandfood.com (Daisycon 424062) on tilattu ja odottaa mainostajan
 * hyväksyntää; siihen asti Worker ohjaa seuraamattomasti oikeaan paikkaan.
 */

const FIN_BLUE = '#002F6C'
const SID = 'local_ingredients_pantry'
const DEST = 'https://suomikauppa.fi/collections/elintarvikkeet'
const HREF =
  'https://go.laplandvibes.com/go/suomikauppa' +
  `?sid=${SID}&dest=${encodeURIComponent(DEST)}`

/**
 * Neljä tuotetta, jotka kortin oma teksti nimeää: hillo, ruis, kahvi, salmiakki.
 * Mainos on kuva (CLAUDE.md mainosstandardi) — tämä kortti oli pelkkää tekstiä
 * 15.9. asti, ja Vesa näki sen sivun alalaidassa 16.9.
 *
 * 🔴 Kuvat ovat kaupan omilta tuotesivuilta (og:image) = ainoa sallittu lähde
 * kumppanin tuotteelle. Tiedostonimi johdetaan handlesta, joten kuva ei voi
 * osoittaa eri tuotteeseen kuin linkki. Tuotenimet ovat tuotenimiä eikä niitä
 * käännetä; siksi tämä lohko ei tarvitse 12 kielen copya.
 *
 * 🔴 Ei lihaa eikä maitoa: kortin oma teksti sanoo etteivät ne lähde EU:n
 * ulkopuolelle. Nämä neljä ovat kuivia tai suljettuja.
 */
interface PantryProduct {
  sid: string
  handle: string
  brand: string
  name: string
}

const PRODUCTS: PantryProduct[] = [
  {
    sid: 'local_ingredients_pantry_lingonberry',
    handle: 'finnish-flavours-suomalainen-puolukkahillo-400g',
    brand: 'Finnish Flavours',
    name: 'Puolukkahillo 400 g',
  },
  {
    sid: 'local_ingredients_pantry_rye',
    handle: 'oululainen-jalkiuuni-ohut-taysjyvaruis-6kpl-240g',
    brand: 'Oululainen',
    name: 'Jälkiuuni ruisleipä',
  },
  {
    sid: 'local_ingredients_pantry_coffee',
    handle: 'meira-kulta-katriina-perinteinen-500g-pannujauhatus-kahvi',
    brand: 'Meira',
    name: 'Kulta Katriina 500 g',
  },
  {
    sid: 'local_ingredients_pantry_salmiakki',
    handle: 'fazer-super-salmiakki-80g',
    brand: 'Fazer',
    name: 'Super Salmiakki 80 g',
  },
]

const productHref = (sid: string, handle: string) =>
  'https://go.laplandvibes.com/go/suomikauppa' +
  `?sid=${sid}&dest=${encodeURIComponent(`https://suomikauppa.fi/products/${handle}`)}`

interface Copy {
  adLabel: string
  eyebrow: string
  headline: string
  body: string
  worldwide: string
  oneOrder: string
  cta: string
  soldBy: string
}

const COPY: Record<Locale, Copy> = {
  en: {
    adLabel: 'Ad',
    eyebrow: 'Finnish food by post',
    headline: 'Order Finnish flavours to your home.',
    body: 'Suomikauppa ships jam, rye bread, coffee and salty liquorice around the world. Meat and dairy usually cannot be sent outside the EU.',
    worldwide: 'Ships worldwide',
    oneOrder: 'All from one shop',
    cta: 'Browse Finnish groceries',
    soldBy: 'Sold by Suomikauppa.fi',
  },
  fi: {
    adLabel: 'Mainos',
    eyebrow: 'Suomalaista ruokaa postissa',
    headline: 'Tilaa suomalaisia makuja kotiin.',
    body: 'Suomikauppa lähettää hilloa, ruisleipää, kahvia ja salmiakkia ympäri maailmaa. Lihaa ja maitotuotteita ei yleensä saa lähettää EU:n ulkopuolelle.',
    worldwide: 'Toimitus maailmanlaajuisesti',
    oneOrder: 'Kaikki samasta kaupasta',
    cta: 'Selaa suomalaisia elintarvikkeita',
    soldBy: 'Myynti: Suomikauppa.fi',
  },
  de: {
    adLabel: 'Anzeige',
    eyebrow: 'Finnisches Essen per Post',
    headline: 'Bestellen Sie finnische Spezialitäten nach Hause.',
    body: 'Suomikauppa verschickt Konfitüre, Roggenbrot, Kaffee und Salzlakritz in die ganze Welt. Fleisch und Milchprodukte dürfen in der Regel nicht in Länder außerhalb der EU geschickt werden.',
    worldwide: 'Weltweiter Versand',
    oneOrder: 'Alles aus einem Shop',
    cta: 'Finnische Lebensmittel ansehen',
    soldBy: 'Verkauf durch Suomikauppa.fi',
  },
  ja: {
    adLabel: '広告',
    eyebrow: '郵送で届くフィンランドの食品',
    headline: 'フィンランドの味をお取り寄せ。',
    body: 'Suomikauppaは、ジャム、ライ麦パン、コーヒー、サルミアッキを世界中に発送しています。肉と乳製品は、ふつうEUの外へは送れません。',
    worldwide: '世界中へ配送',
    oneOrder: 'すべて一つの店から',
    cta: 'フィンランドの食品を見る',
    soldBy: '販売：Suomikauppa.fi',
  },
  es: {
    adLabel: 'Anuncio',
    eyebrow: 'Comida finlandesa por correo',
    headline: 'Pida sabores finlandeses para su casa.',
    body: 'Suomikauppa envía mermelada, pan de centeno, café y regaliz salado a todo el mundo. La carne y los lácteos normalmente no se pueden enviar fuera de la UE.',
    worldwide: 'Envíos a todo el mundo',
    oneOrder: 'Todo de la misma tienda',
    cta: 'Ver alimentos finlandeses',
    soldBy: 'Vendido por Suomikauppa.fi',
  },
  'pt-BR': {
    adLabel: 'Anúncio',
    eyebrow: 'Comida finlandesa pelo correio',
    headline: 'Peça sabores finlandeses para a sua casa.',
    body: 'A Suomikauppa envia geleia, pão de centeio, café e alcaçuz salgado para o mundo todo. Carne e laticínios normalmente não podem ser enviados para fora da UE.',
    worldwide: 'Envio para todo o mundo',
    oneOrder: 'Tudo na mesma loja',
    cta: 'Ver alimentos finlandeses',
    soldBy: 'Vendido pela Suomikauppa.fi',
  },
  'zh-CN': {
    adLabel: '广告',
    eyebrow: '芬兰食品，邮寄到家',
    headline: '把芬兰风味订回家。',
    body: 'Suomikauppa把果酱、黑麦面包、咖啡和咸甘草糖寄往世界各地。肉类和乳制品通常不能寄到欧盟以外。',
    worldwide: '全球配送',
    oneOrder: '一家店全部买齐',
    cta: '查看芬兰食品',
    soldBy: '由 Suomikauppa.fi 销售',
  },
  ko: {
    adLabel: '광고',
    eyebrow: '우편으로 받는 핀란드 음식',
    headline: '핀란드의 맛을 집으로 주문하세요.',
    body: 'Suomikauppa는 잼, 호밀빵, 커피, 짭짤한 감초 사탕을 전 세계로 보냅니다. 고기와 유제품은 대개 EU 밖으로 보낼 수 없습니다.',
    worldwide: '전 세계 배송',
    oneOrder: '모두 한 가게에서',
    cta: '핀란드 식품 보기',
    soldBy: 'Suomikauppa.fi 판매',
  },
  fr: {
    adLabel: 'Annonce',
    eyebrow: 'Produits finlandais par la poste',
    headline: 'Faites-vous livrer des saveurs finlandaises.',
    body: 'Suomikauppa envoie de la confiture, du pain de seigle, du café et de la réglisse salée dans le monde entier. En général, la viande et les produits laitiers ne peuvent pas être envoyés hors de l’UE.',
    worldwide: 'Livraison dans le monde entier',
    oneOrder: 'Tout dans une seule boutique',
    cta: 'Voir l’épicerie finlandaise',
    soldBy: 'Vendu par Suomikauppa.fi',
  },
  it: {
    adLabel: 'Annuncio',
    eyebrow: 'Cibo finlandese per posta',
    headline: 'Ordini i sapori della Finlandia a casa Sua.',
    body: 'Suomikauppa spedisce confettura, pane di segale, caffè e liquirizia salata in tutto il mondo. Di solito carne e latticini non si possono spedire fuori dall’UE.',
    worldwide: 'Spedizione in tutto il mondo',
    oneOrder: 'Tutto da un solo negozio',
    cta: 'Veda gli alimentari finlandesi',
    soldBy: 'Venduto da Suomikauppa.fi',
  },
  nl: {
    adLabel: 'Advertentie',
    eyebrow: 'Fins eten per post',
    headline: 'Bestel Finse smaken voor thuis.',
    body: 'Suomikauppa verstuurt jam, roggebrood, koffie en salmiak over de hele wereld. Vlees en zuivel mogen meestal niet naar landen buiten de EU worden verstuurd.',
    worldwide: 'Wereldwijde verzending',
    oneOrder: 'Alles uit één winkel',
    cta: 'Bekijk Finse levensmiddelen',
    soldBy: 'Verkocht door Suomikauppa.fi',
  },
  sv: {
    adLabel: 'Annons',
    eyebrow: 'Finsk mat på posten',
    headline: 'Beställ hem finska smaker.',
    body: 'Suomikauppa skickar sylt, rågbröd, kaffe och saltlakrits till hela världen. Kött och mejeriprodukter får i regel inte skickas utanför EU.',
    worldwide: 'Skickar över hela världen',
    oneOrder: 'Allt från samma butik',
    cta: 'Se finska matvaror',
    soldBy: 'Säljs av Suomikauppa.fi',
  },
}

export default function FinnishPantryAd({ className = '' }: { className?: string }) {
  const { locale } = useLocale()
  if (locale === 'fi') return null
  const c = COPY[locale] ?? COPY.en

  const facts: { icon: typeof Globe; label: string }[] = [
    { icon: Globe, label: c.worldwide },
    { icon: Package, label: c.oneOrder },
  ]

  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-900/5 sm:p-8 ${className}`}
      style={{ borderTop: `3px solid ${FIN_BLUE}` }}
      aria-label={c.headline}
    >
      {/* Kumppanin merkki nakyviin, sama polariteettisaanto kuin jaetussa
          AdUnitissa: tumma piirros valkoisella kortilla, ei laattaa. */}
      <div className="mb-5 flex flex-col gap-2">
        <span
          className="inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
          style={{ backgroundColor: 'rgba(0,47,108,0.08)', color: FIN_BLUE }}
        >
          {c.adLabel}
        </span>
        <img
          src="/images/partners/suomikauppa/logo.png"
          alt="Suomikauppa.fi"
          width={381}
          height={88}
          loading="lazy"
          decoding="async"
          className="h-7 w-auto max-w-[9.5rem] object-contain"
        />
      </div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: FIN_BLUE }}>
        {c.eyebrow}
      </p>

      <h2 className="mb-3 max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">{c.headline}</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{c.body}</p>

      {/* Kaupan omat tuotekuvat on kuvattu tummalle taustalle reunasta reunaan,
          joten kuva tayttaa laatan (object-cover). Valkoinen laatta + padding
          teki niista mustia laatikoita — mitattu 15.9. */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRODUCTS.map((p) => (
          <a
            key={p.sid}
            href={productHref(p.sid, p.handle)}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => trackAffiliateClick(p.sid, 'suomikauppa')}
            className="group flex flex-col rounded-2xl border bg-white p-3 no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,47,108,0.12)]"
            style={{ borderColor: 'rgba(0,47,108,0.14)' }}
          >
            <div className="mb-3 aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5">
              <img
                src={`/images/partners/suomikauppa/${p.handle}.webp`}
                alt={`${p.brand} ${p.name}`}
                translate="no"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.closest('div')!.style.display = 'none' }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{p.brand}</p>
            <p className="mt-0.5 text-sm font-bold leading-snug" style={{ color: FIN_BLUE }} translate="no">
              {p.name}
            </p>
          </a>
        ))}
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
        {facts.map((f) => (
          <li key={f.label} className="flex items-center gap-2 text-sm text-slate-700">
            <f.icon className="h-4 w-4 shrink-0" style={{ color: FIN_BLUE }} aria-hidden="true" />
            <span>{f.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a
          href={HREF}
          target="_blank"
          rel="sponsored nofollow noopener"
          onClick={() => trackAffiliateClick(SID, 'suomikauppa')}
          className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 font-semibold text-white no-underline shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          style={{ backgroundColor: FIN_BLUE, boxShadow: '0 14px 30px -12px rgba(0,47,108,0.55)' }}
        >
          {c.cta}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
        <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">{c.soldBy}</p>
      </div>

      <AffiliateDisclosure variant="inline" className="mt-6" />
    </section>
  )
}
