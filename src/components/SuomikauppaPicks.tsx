import { SuomikauppaLumiKortti } from '../shared/ads/SuomikauppaLumiKortti'
import type { RailLang } from '../shared/ads/ProductRail'
import { SUOMIKAUPPA_COPY_BY_LANG } from '../data/suomikauppaAd'
import { ArrowUpRight, Globe } from 'lucide-react'
import { useLocale } from '../i18n/useLocale'
import type { Locale } from '../i18n/config'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'

/**
 * Suomikauppa.fi-tuotenostot (Daisycon 17977) — kolme tuotetta per opassivu,
 * dest-syvälinkit suoraan tuotesivuille redirect-Workerin kautta.
 *
 * Sisarkomponentti FinnishPantryAd:lle (Local ingredients -sivun yleiskortti):
 * sama visuaalinen kieli (valkoinen kortti, Suomi-sininen yläreuna, mainos-
 * merkintä, inline-disclosure) ja sama kielimekanismi (inline COPY per locale),
 * mutta tuotetasolla. Jokainen nosto vastaa sivun omaan aiheeseen:
 *   · berries → marjaopas (ForagingGuide): hillot + pakastekuivattu mustikka
 *   · rye     → perinneruokaopas (TraditionalRecipes): ruisleipäklassikot
 *   · coffee  → retkiopas (FoodTours): pannukahvi + nuotiokahvipannu
 *   · reindeer → raaka-aineopas (LocalIngredients): porosäilykkeet + kuivaliha
 *                (handlet verifioitu 23.8.: sivu 200 + Shopify available:true;
 *                feedin riipisen-poronkaristys-300g oli 404 eikä kelvannut)
 *   · cloudberry → hillasyväsivu (/cloudberry): 🔴 kaupan KAIKKI lakkahillot
 *                olivat loppu 24.8. (varianttitason available:false, 3 handlea
 *                tarkistettu) — variantti myy verifioidut villimarjaklassikot
 *                ja copy sanoo hillatilanteen suoraan; se on sivun oma pointti
 *                niukkuudesta. Jos lakkahillo palaa varastoon, vaihda tänne
 *                (esim. finnish-flavours-suomalainen-premium-lakkahillo-250g)
 *                ja pehmennä copyn loppuunmyyntimaininta.
 *
 * 🔴 Maitotuotteita ei nosteta. Lihatuotteet sallittu 2026-08-23 (Vesa: poro
 * säilykkeenä = syy mainostaa) VAIN säilykkeinä/kuivattuina reindeer-
 * variantissa, jonka body + shipping-chip kertovat rehellisesti: EU:n sisällä
 * vapaata, muualle lukijan maan tuontisäännöt ratkaisevat (UK/US/JP/AU
 * pysäyttävät lihan usein — siksi ei "Ships worldwide" -chipiä tässä
 * variantissa). Muut variantit pysyvät kuivina/suljettuina. Ei hintoja copyssa (vanhenevat), ei
 * terveysväitteitä, ei keksittyjä faktoja.
 *
 * Tuotteet valittu katalogista 2026-08-15 varianttitason available=true
 * -ehdolla + kuvallisina. Jos tuote poistuu valikoimasta, Worker ohjaa dest-
 * URL:iin joka 404:aa kaupassa — vaihda silloin handle tähän tiedostoon.
 *
 * Loppunut tuote (Vesa 23.12.2026, sääntö 115) saa kentän `outOfStockSince` eikä näy: katso visibleProducts.
 */

const FIN_BLUE = '#002F6C'

export type SuomikauppaPicksVariant = 'berries' | 'rye' | 'coffee' | 'reindeer' | 'cloudberry'

interface Product {
  sid: string
  handle: string
  brand: string
  /** Tuotenimi kaupan mukaan (erisnimi — ei käännetä). */
  name: string
  desc: Record<Locale, string>
  /**
   * Päivä, jona kaupan tuotesivu kertoi tuotteen loppuneen tai poistuneen. Loppunutta ei näytetä missään (Vesa
   * 23.12.2026, sääntö 115): rivinTuotteet jättää sen pois, ja tuote palaa, kun kenttä poistetaan.
   */
  outOfStockSince?: string
  /** Kohta, jolla osion teksti mainitsee tämän tuotteen. Poistuu tekstistä samalla, kun tuote poistuu rivistä. */
  mentionInBody?: Record<Locale, string>
}

function hrefFor(sid: string, handle: string): string {
  const dest = `https://suomikauppa.fi/products/${handle}`
  return `https://go.laplandvibes.com/go/suomikauppa?sid=${sid}&dest=${encodeURIComponent(dest)}`
}

/**
 * Tuotekuva = kaupan OMA tuotekuva, haettu heidan tuotesivunsa og:imagesta ja
 * tallennettu handlen nimella (`scripts`-ajo 15.9.2026). Polku johdetaan
 * handlesta, jolloin kuva ei voi osoittaa eri tuotteeseen kuin linkki.
 *
 * 🔴 Vesa 15.9.2026: kortit olivat pelkkaa tekstia, vaikka verkoston
 * mainosstandardi sanoo etta mainos on kuva. Portti `gate:kumppanikuvat`
 * ei nahnyt tata: se tarkistaa etta renderoity kuva EI OLE RIKKI, joten
 * rivi jossa ei ole yhtaan kuvaa lapaisi sen tyhjana.
 */
const imageForHandle = (handle: string) => `/images/partners/suomikauppa/${handle}.webp`

const PRODUCTS: Record<SuomikauppaPicksVariant, Product[]> = {
  reindeer: [
    {
      sid: 'food_guide_reindeer_pate',
      handle: 'riipisen-poro-pate-poro-patee-210g',
      brand: 'Riipisen',
      name: 'Poro paté',
      desc: {
        en: 'Slow-cooked reindeer pâté',
        fi: 'Hitaasti kypsennetty poropatee',
        de: 'Langsam gegarte Rentierpastete',
        ja: 'トナカイのパテ',
        es: 'Paté de reno de cocción lenta',
        'pt-BR': 'Patê de rena de cozimento lento',
        'zh-CN': '慢制驯鹿肉酱',
        ko: '천천히 익힌 순록 파테',
        fr: 'Pâté de renne cuit doucement',
        it: 'Paté di renna a cottura lenta',
        nl: 'Langzaam gegaarde rendierpaté',
        sv: 'Långlagad renpaté',
      },
      outOfStockSince: '2026-12-23',
      mentionInBody: {
        en: 'slow-cooked reindeer pâté, ',
        fi: 'hitaasti kypsennetty poropatee, ',
        de: 'langsam gegarte Rentierpastete, ',
        ja: 'じっくり調理したトナカイのパテ、',
        es: 'paté de reno cocinado despacio, ',
        'pt-BR': 'patê de rena de cozimento lento, ',
        'zh-CN': '慢制驯鹿肉酱、',
        ko: '천천히 익힌 순록 파테, ',
        fr: 'pâté de renne cuit doucement, ',
        it: 'paté di renna a cottura lenta, ',
        nl: 'langzaam gegaarde rendierpaté, ',
        sv: 'långlagad renpaté, ',
      },
    },
    {
      sid: 'food_guide_reindeer_soup',
      // Handle sanoo 350ml, kaupan sivu 550 ml (tuote uudistettu) — handle toimii.
      handle: 'jalostaja-juustoinen-savuporokeitto-350ml',
      brand: 'Jalostaja',
      name: 'Juustoinen savuporokeitto',
      desc: {
        en: 'Smoked-reindeer cheese soup',
        fi: 'Juustoinen savuporokeitto',
        de: 'Käsesuppe mit Räucherrentier',
        ja: 'スモークトナカイのチーズスープ',
        es: 'Sopa de queso con reno ahumado',
        'pt-BR': 'Sopa de queijo com rena defumada',
        'zh-CN': '烟熏驯鹿奶酪汤',
        ko: '훈제 순록 치즈 수프',
        fr: 'Soupe au fromage au renne fumé',
        it: 'Zuppa al formaggio con renna affumicata',
        nl: 'Kaassoep met gerookt rendier',
        sv: 'Ostsoppa med rökt ren',
      },
    },
    {
      sid: 'food_guide_reindeer_dried',
      handle: 'finnish-flavours-poron-kuivaliha-20g',
      brand: 'Finnish Flavours',
      name: 'Poron kuivaliha',
      desc: {
        en: 'Thin-sliced dried reindeer',
        fi: 'Ohut poron kuivaliha',
        de: 'Dünn geschnittenes Rentier-Trockenfleisch',
        ja: '薄切りのトナカイ干し肉',
        es: 'Finas láminas de reno seco',
        'pt-BR': 'Lascas finas de rena seca',
        'zh-CN': '薄切驯鹿肉干',
        ko: '얇게 쉰 순록 육포',
        fr: 'Fines lamelles de renne séché',
        it: 'Sottili fette di renna essiccata',
        nl: 'Flinterdun gedroogd rendier',
        sv: 'Tunna skivor torkat renkött',
      },
    },
  ],
  cloudberry: [
    {
      sid: 'cloudberry_guide_bilberry_jam',
      handle: 'finnish-flavours-suomalainen-mustikkahillo-400g',
      brand: 'Finnish Flavours',
      name: 'Mustikkahillo',
      desc: {
        en: 'Finnish bilberry jam',
        fi: 'Suomalainen mustikkahillo',
        de: 'Finnische Heidelbeerkonfitüre',
        ja: 'フィンランドのビルベリージャム',
        es: 'Mermelada finlandesa de arándano',
        'pt-BR': 'Geleia finlandesa de mirtilo-silvestre',
        'zh-CN': '芬兰野生蓝莓果酱',
        ko: '핀란드 빌베리 잼',
        fr: 'Confiture finlandaise de myrtille sauvage',
        it: 'Confettura finlandese di mirtillo',
        nl: 'Finse bosbessenjam',
        sv: 'Finsk blåbärssylt',
      },
    },
    {
      sid: 'cloudberry_guide_lingonberry_jam',
      handle: 'finnish-flavours-suomalainen-puolukkahillo-400g',
      brand: 'Finnish Flavours',
      name: 'Puolukkahillo',
      desc: {
        en: 'Finnish lingonberry jam',
        fi: 'Suomalainen puolukkahillo',
        de: 'Finnische Preiselbeerkonfitüre',
        ja: 'フィンランドのコケモモジャム',
        es: 'Mermelada finlandesa de arándano rojo',
        'pt-BR': 'Geleia finlandesa de airela',
        'zh-CN': '芬兰越橘果酱',
        ko: '핀란드 링곤베리 잼',
        fr: "Confiture finlandaise d'airelle rouge",
        it: 'Confettura finlandese di mirtillo rosso',
        nl: 'Finse vossenbessenjam',
        sv: 'Finsk lingonsylt',
      },
    },
    {
      sid: 'cloudberry_guide_queens_jam',
      handle: 'meritalo-suomalainen-kuningatarhillo-410g',
      brand: 'Meritalo',
      name: 'Kuningatarhillo',
      desc: {
        en: "Queen's jam of bilberry, raspberry and strawberry",
        fi: 'Kuningatarhillo suomalaisista marjoista',
        de: 'Königinnenkonfitüre aus Heidelbeere, Himbeere und Erdbeere',
        ja: 'ビルベリーとラズベリーと苺の「女王のジャム」',
        es: 'Mermelada de la reina: arándano, frambuesa y fresa',
        'pt-BR': 'Geleia da rainha: mirtilo, framboesa e morango',
        'zh-CN': '女王果酱：野生蓝莓、树莓与草莓',
        ko: '빌베리, 라즈베리, 딸기의 퀸즈 잼',
        fr: 'Confiture de la reine : myrtille, framboise et fraise',
        it: 'Confettura della regina: mirtillo, lampone e fragola',
        nl: 'Koninginnenjam van bosbes, framboos en aardbei',
        sv: 'Drottningsylt på blåbär, hallon och jordgubb',
      },
      outOfStockSince: '2026-12-23',
    },
  ],
  berries: [
    {
      sid: 'food_guide_berries_bilberry_jam',
      handle: 'finnish-flavours-suomalainen-mustikkahillo-400g',
      brand: 'Finnish Flavours',
      name: 'Mustikkahillo',
      desc: {
        en: 'Finnish bilberry jam',
        fi: 'Suomalainen mustikkahillo',
        de: 'Finnische Heidelbeerkonfitüre',
        ja: 'フィンランドのビルベリージャム',
        es: 'Mermelada finlandesa de arándano',
        'pt-BR': 'Geleia finlandesa de mirtilo-silvestre',
        'zh-CN': '芬兰野生蓝莓果酱',
        ko: '핀란드 빌베리 잼',
        fr: 'Confiture finlandaise de myrtille sauvage',
        it: 'Confettura finlandese di mirtillo',
        nl: 'Finse bosbessenjam',
        sv: 'Finsk blåbärssylt',
      },
    },
    {
      sid: 'food_guide_berries_lingonberry_jam',
      handle: 'finnish-flavours-suomalainen-puolukkahillo-400g',
      brand: 'Finnish Flavours',
      name: 'Puolukkahillo',
      desc: {
        en: 'Finnish lingonberry jam',
        fi: 'Suomalainen puolukkahillo',
        de: 'Finnische Preiselbeerkonfitüre',
        ja: 'フィンランドのコケモモジャム',
        es: 'Mermelada finlandesa de arándano rojo',
        'pt-BR': 'Geleia finlandesa de airela',
        'zh-CN': '芬兰越橘果酱',
        ko: '핀란드 링곤베리 잼',
        fr: "Confiture finlandaise d'airelle rouge",
        it: 'Confettura finlandese di mirtillo rosso',
        nl: 'Finse vossenbessenjam',
        sv: 'Finsk lingonsylt',
      },
    },
    {
      sid: 'food_guide_berries_dried_bilberry',
      handle: 'poikain-parhaat-pakastekuivattu-mustikka-15g',
      brand: 'Poikain Parhaat',
      name: 'Pakastekuivattu mustikka',
      desc: {
        en: 'Freeze-dried whole bilberries',
        fi: 'Pakastekuivattua mustikkaa sellaisenaan',
        de: 'Gefriergetrocknete Heidelbeeren',
        ja: 'フリーズドライのビルベリー',
        es: 'Arándanos liofilizados enteros',
        'pt-BR': 'Mirtilos-silvestres liofilizados',
        'zh-CN': '冻干整颗野生蓝莓',
        ko: '통째로 동결건조한 빌베리',
        fr: 'Myrtilles sauvages lyophilisées',
        it: 'Mirtilli liofilizzati interi',
        nl: 'Gevriesdroogde hele bosbessen',
        sv: 'Frystorkade hela blåbär',
      },
      outOfStockSince: '2026-12-17',
    },
  ],
  rye: [
    {
      sid: 'food_guide_rye_jalkiuuni',
      // 🔴 15.9.2026: edellinen handle `oululainen-jalkiuuni-aito-ruis-4kpl-240g`
      // palautti kaupan tuotesivulta 404 — tuote oli poistunut valikoimasta ja
      // kortti osoitti kuolleeseen sivuun. Vaihdettu saman tuoteperheen
      // myynnissa olevaan; kuvaustekstit 12 kielella patevat sellaisenaan.
      handle: 'oululainen-jalkiuuni-ohut-taysjyvaruis-6kpl-240g',
      brand: 'Oululainen',
      name: 'Jälkiuuni ohut täysjyväruis',
      desc: {
        en: 'Slow-baked wholegrain rye bread',
        fi: 'Hitaasti paistettu täysjyväruisleipä',
        de: 'Langsam gebackenes Vollkorn-Roggenbrot',
        ja: 'じっくり焼いた全粒ライ麦パン',
        es: 'Pan de centeno integral de horneado lento',
        'pt-BR': 'Pão de centeio integral de forno lento',
        'zh-CN': '慢烤全麦黑麦面包',
        ko: '천천히 구운 통곡물 호밀빵',
        fr: 'Pain de seigle complet cuit lentement',
        it: 'Pane di segale integrale a cottura lenta',
        nl: 'Langzaam gebakken volkoren roggebrood',
        sv: 'Långbakat fullkornsrågbröd',
      },
    },
    {
      sid: 'food_guide_rye_hapankorppu',
      handle: 'vaasan-hapankorppu-original-200g',
      brand: 'Vaasan',
      name: 'Hapankorppu Original',
      desc: {
        en: 'Thin wholegrain rye crispbread',
        fi: 'Ohut täysjyväruishapankorppu',
        de: 'Dünnes Roggen-Knäckebrot',
        ja: '薄焼きライ麦クリスプブレッド',
        es: 'Pan crujiente fino de centeno integral',
        'pt-BR': 'Pão crocante fino de centeio integral',
        'zh-CN': '全麦黑麦薄脆面包',
        ko: '얇은 통곡물 호밀 크리스프브레드',
        fr: 'Pain croustillant fin de seigle complet',
        it: 'Pane croccante sottile di segale integrale',
        nl: 'Dun volkoren roggeknäckebröd',
        sv: 'Tunt knäckebröd av fullkornsråg',
      },
    },
    {
      sid: 'food_guide_rye_flakes',
      handle: 'myllarin-luomu-ruishiutale-500g',
      brand: 'Myllärin',
      name: 'Luomu Ruishiutale',
      desc: {
        en: 'Organic rye flakes for porridge and baking',
        fi: 'Luomuruishiutaleita puuroon ja leivontaan',
        de: 'Bio-Roggenflocken für Brei und Gebäck',
        ja: 'オーガニックのライ麦フレーク、お粥や焼き菓子に',
        es: 'Copos de centeno ecológicos para gachas y horneado',
        'pt-BR': 'Flocos de centeio orgânicos para mingau e pães',
        'zh-CN': '有机黑麦片，煮粥烘焙皆宜',
        ko: '죽과 베이킹용 유기농 호밀 플레이크',
        fr: 'Flocons de seigle bio pour porridge et boulange',
        it: 'Fiocchi di segale bio per porridge e forno',
        nl: 'Biologische roggevlokken voor pap en bakken',
        sv: 'Ekologiska rågflingor till gröt och bak',
      },
    },
  ],
  coffee: [
    {
      sid: 'food_guide_coffee_kulta_katriina',
      handle: 'meira-kulta-katriina-perinteinen-500g-pannujauhatus-kahvi',
      brand: 'Kulta Katriina',
      name: 'Perinteinen pannukahvi',
      desc: {
        en: 'Traditional coarse grind for pot brewing',
        fi: 'Perinteinen karkea pannujauhatus',
        de: 'Traditionell grob gemahlen für die Kanne',
        ja: 'ポット抽出用の伝統的な粗挽き',
        es: 'Molienda gruesa tradicional para hervir',
        'pt-BR': 'Moagem grossa tradicional para café de panela',
        'zh-CN': '传统粗研磨，适合壶煮',
        ko: '주전자 추출용 전통 굵은 분쇄',
        fr: 'Mouture grossière traditionnelle pour la casserole',
        it: 'Macinatura grossa tradizionale per il bricco',
        nl: 'Traditionele grove maling voor potkoffie',
        sv: 'Traditionellt grovmalet kokkaffe',
      },
    },
    {
      sid: 'food_guide_coffee_juhla_mokka',
      handle: 'paulig-juhla-mokka-pannujauhatus-500g',
      brand: 'Paulig',
      name: 'Juhla Mokka pannujauhatus',
      desc: {
        en: 'Light-roast classic in pot grind',
        fi: 'Vaaleapaahtoinen klassikko pannujauhatuksella',
        de: 'Hell gerösteter Klassiker, grob gemahlen',
        ja: '浅煎りの定番、粗挽きタイプ',
        es: 'Clásico de tueste claro, molienda gruesa',
        'pt-BR': 'Clássico de torra clara, moagem grossa',
        'zh-CN': '浅焙经典，壶煮研磨',
        ko: '라이트 로스트 클래식, 주전자용 분쇄',
        fr: 'Classique en torréfaction claire, mouture grossière',
        it: 'Classico a tostatura chiara, macinatura grossa',
        nl: 'Licht gebrande klassieker, grove maling',
        sv: 'Ljusrostad klassiker, kokmalen',
      },
    },
    {
      sid: 'food_guide_coffee_pot',
      handle: 'muurikka-nuotiokahvipannu-1-5-l',
      brand: 'Muurikka',
      name: 'Nuotiokahvipannu 1,5 l',
      desc: {
        en: 'The campfire coffee pot itself',
        fi: 'Itse nuotiokahvipannu',
        de: 'Die Lagerfeuer-Kaffeekanne selbst',
        ja: '焚き火用コーヒーポットそのもの',
        es: 'La cafetera de fogata en sí',
        'pt-BR': 'A própria cafeteira de fogueira',
        'zh-CN': '篝火咖啡壶本壶',
        ko: '모닥불 커피 주전자 그 자체',
        fr: 'La cafetière de feu de camp elle-même',
        it: 'La caffettiera da fuoco di campo',
        nl: 'De kampvuurkoffiepot zelf',
        sv: 'Själva kaffepannan för lägereld',
      },
    },
  ],
}

/** Kortteja rivillä (sm:grid-cols-3). */
const ROW = 3

/**
 * Saman aiheen tuotteet, joilla vajaa rivi täydennetään, kun jokin rivin tuotteista on loppu. Tuote tulee tämän
 * tiedoston omista tiedoista, mutta sillä on oma sid, jotta klikit erottuvat. Puolukkahillo on poron tavallinen lisuke.
 */
const FILLERS: Partial<Record<SuomikauppaPicksVariant, { sid: string; handle: string }[]>> = {
  reindeer: [{ sid: 'food_guide_reindeer_lingonberry_jam', handle: 'finnish-flavours-suomalainen-puolukkahillo-400g' }],
}

/** Rivin tuotteet: vain ne, joita kaupassa on, ja vajaa rivi täydennettynä. Sivu lukee tuotteet vain tästä. */
function visibleProducts(variant: SuomikauppaPicksVariant): Product[] {
  const inStock = PRODUCTS[variant].filter((p) => !p.outOfStockSince)
  if (!inStock.length || inStock.length >= ROW) return inStock
  const all = Object.values(PRODUCTS).flat()
  const fillers = (FILLERS[variant] ?? []).flatMap(({ sid, handle }) => {
    const p = all.find((x) => x.handle === handle && !x.outOfStockSince)
    return p && !inStock.some((x) => x.handle === handle) ? [{ ...p, sid }] : []
  })
  return [...inStock, ...fillers].slice(0, ROW)
}

/** Osion teksti ilman mainintaa tuotteesta, joka on loppu. */
function bodyFor(variant: SuomikauppaPicksVariant, locale: Locale, body: string): string {
  return PRODUCTS[variant].reduce(
    (text, p) => (p.outOfStockSince && p.mentionInBody ? text.replace(p.mentionInBody[locale], '') : text),
    body,
  )
}

interface SectionCopy {
  eyebrow: string
  headline: string
  body: string
  /** Korvaa CHROME:n "Ships worldwide" -chipin — lihavariantti ei saa luvata maailmanlaajuista toimitusta. */
  shipping?: string
}

const SECTION_COPY: Record<SuomikauppaPicksVariant, Record<Locale, SectionCopy>> = {
  reindeer: {
    en: {
      eyebrow: 'Reindeer in a jar',
      headline: 'Reindeer for your own pantry.',
      body: 'Reindeer pâté, smoked reindeer soup and dried reindeer. Suomikauppa ships them from Finland. If you order outside the EU, check first if your country lets you import meat.',
      shipping: 'Ships from Finland',
    },
    fi: {
      eyebrow: 'Poroa purkissa',
      headline: 'Poroa kotiin.',
      body: 'Poropateeta, savuporokeittoa ja kuivattua poroa. Suomikauppa lähettää ne Suomesta. Jos tilaat EU:n ulkopuolelle, tarkista ensin, saako lihaa tuoda maahasi.',
      shipping: 'Toimitus Suomesta',
    },
    de: {
      eyebrow: 'Rentier im Glas',
      headline: 'Rentier für zu Hause.',
      body: 'Rentierpastete, Suppe mit geräuchertem Rentier und getrocknetes Rentierfleisch. Suomikauppa verschickt alles aus Finnland. Wenn Sie in ein Land außerhalb der EU bestellen, prüfen Sie zuerst, ob Sie Fleisch in Ihr Land einführen dürfen.',
      shipping: 'Versand aus Finnland',
    },
    ja: {
      eyebrow: '瓶詰めのトナカイ肉',
      headline: 'トナカイの味を家で。',
      body: 'トナカイのパテ、燻製トナカイのスープ、トナカイの干し肉です。Suomikauppaがフィンランドから発送します。EUの外から注文する場合は、先に、自分の国で肉の輸入が認められているかを確認してください。',
      shipping: 'フィンランドから発送',
    },
    es: {
      eyebrow: 'Reno en frasco',
      headline: 'Reno para su casa.',
      body: 'Paté de reno, sopa de reno ahumado y reno seco. Suomikauppa los envía desde Finlandia. Si pide un envío fuera de la UE, compruebe antes si se puede importar carne a su país.',
      shipping: 'Envío desde Finlandia',
    },
    'pt-BR': {
      eyebrow: 'Rena em pote',
      headline: 'Rena para a sua casa.',
      body: 'Patê de rena, sopa de rena defumada e rena seca. A Suomikauppa envia da Finlândia. Se pedir para fora da UE, confira antes se é permitido importar carne para o seu país.',
      shipping: 'Envio da Finlândia',
    },
    'zh-CN': {
      eyebrow: '罐装驯鹿肉',
      headline: '把驯鹿肉订回家。',
      body: '驯鹿肉酱、烟熏驯鹿肉汤和驯鹿肉干。Suomikauppa从芬兰寄出。如果您要寄到欧盟以外，请先确认您的国家是否允许进口肉类。',
      shipping: '芬兰发货',
    },
    ko: {
      eyebrow: '병에 담은 순록고기',
      headline: '순록고기를 집으로.',
      body: '순록고기 파테, 훈제 순록고기 수프, 말린 순록고기입니다. Suomikauppa가 핀란드에서 보냅니다. EU 밖에서 주문한다면 사는 나라에 고기를 들여올 수 있는지 먼저 확인하세요.',
      shipping: '핀란드에서 발송',
    },
    fr: {
      eyebrow: 'Du renne en conserve',
      headline: 'Du renne chez vous.',
      body: 'Pâté de renne, soupe de renne fumé et renne séché. Suomikauppa les envoie depuis la Finlande. Si vous commandez hors de l’UE, vérifiez d’abord si vous avez le droit d’importer de la viande dans votre pays.',
      shipping: 'Expédié de Finlande',
    },
    it: {
      eyebrow: 'Renna in scatola',
      headline: 'Renna a casa Sua.',
      body: 'Paté di renna, zuppa di renna affumicata e renna essiccata. Suomikauppa li spedisce dalla Finlandia. Se ordina da fuori dell’UE, prima controlli se nel Suo Paese è permesso importare carne.',
      shipping: 'Spedito dalla Finlandia',
    },
    nl: {
      eyebrow: 'Rendier in een potje',
      headline: 'Rendier voor thuis.',
      body: 'Rendierpaté, soep van gerookt rendier en gedroogd rendiervlees. Suomikauppa verstuurt ze vanuit Finland. Bestelt u buiten de EU, controleer dan eerst of u vlees in uw land mag invoeren.',
      shipping: 'Verzending vanuit Finland',
    },
    sv: {
      eyebrow: 'Ren på burk',
      headline: 'Ren hem till dig.',
      body: 'Renpaté, soppa på rökt ren och torkat renkött. Suomikauppa skickar dem från Finland. Om du beställer till ett land utanför EU, kontrollera först om du får föra in kött i landet.',
      shipping: 'Skickas från Finland',
    },
  },
  cloudberry: {
    en: {
      eyebrow: 'Jam for your home',
      headline: 'Cloudberry jam often sells out.',
      body: 'When we last looked, cloudberry jam was sold out. Bilberry and lingonberry jam were available, and Suomikauppa ships them worldwide.',
    },
    fi: {
      eyebrow: 'Hilloa kotiin',
      headline: 'Hillahillo loppuu usein.',
      body: 'Kun viimeksi katsoimme, hillahillo oli loppu. Mustikkaa ja puolukkaa oli saatavilla, ja Suomikauppa lähettää ne ympäri maailmaa.',
    },
    de: {
      eyebrow: 'Konfitüre für zu Hause',
      headline: 'Moltebeerkonfitüre ist oft ausverkauft.',
      body: 'Als wir zuletzt nachgesehen haben, war die Moltebeerkonfitüre ausverkauft. Heidelbeer- und Preiselbeerkonfitüre waren erhältlich, und Suomikauppa verschickt sie in die ganze Welt.',
    },
    ja: {
      eyebrow: 'ジャムを家に',
      headline: 'クラウドベリージャムはよく売り切れます。',
      body: '前回確認したとき、クラウドベリージャムは売り切れでした。ビルベリーとリンゴンベリーのジャムは在庫があり、Suomikauppaが世界中に発送しています。',
    },
    es: {
      eyebrow: 'Mermelada para su casa',
      headline: 'La mermelada de mora ártica se agota a menudo.',
      body: 'La última vez que lo miramos, la mermelada de mora ártica estaba agotada. Había de arándano silvestre y de arándano rojo, y Suomikauppa las envía a todo el mundo.',
    },
    'pt-BR': {
      eyebrow: 'Geleia para a sua casa',
      headline: 'A geleia de amora-ártica acaba com frequência.',
      body: 'Na última vez que olhamos, a geleia de amora-ártica estava esgotada. Havia de mirtilo silvestre e de lingonberry, e a Suomikauppa envia as duas para o mundo todo.',
    },
    'zh-CN': {
      eyebrow: '把果酱带回家',
      headline: '云莓果酱经常售罄。',
      body: '我们上次查看时，云莓果酱已经售罄。野生蓝莓果酱和越橘果酱有货，Suomikauppa会寄往世界各地。',
    },
    ko: {
      eyebrow: '집으로 받는 잼',
      headline: '클라우드베리 잼은 자주 품절됩니다.',
      body: '마지막으로 확인했을 때 클라우드베리 잼은 품절이었습니다. 빌베리 잼과 링곤베리 잼은 있었고, Suomikauppa가 전 세계로 보냅니다.',
    },
    fr: {
      eyebrow: 'De la confiture chez vous',
      headline: 'La confiture de plaquebières est souvent épuisée.',
      body: 'La dernière fois que nous avons regardé, la confiture de plaquebières était épuisée. Celles de myrtilles et d’airelles étaient disponibles, et Suomikauppa les envoie dans le monde entier.',
    },
    it: {
      eyebrow: 'Confettura a casa Sua',
      headline: 'La confettura di camemori finisce spesso.',
      body: 'L’ultima volta che abbiamo guardato, la confettura di camemori era esaurita. Quelle di mirtilli neri e di mirtilli rossi c’erano, e Suomikauppa le spedisce in tutto il mondo.',
    },
    nl: {
      eyebrow: 'Jam voor thuis',
      headline: 'Kruipbraamjam is vaak uitverkocht.',
      body: 'Toen we voor het laatst keken, was de kruipbraamjam uitverkocht. Jam van blauwe bosbessen en vossenbessen was er wel, en Suomikauppa verstuurt die over de hele wereld.',
    },
    sv: {
      eyebrow: 'Sylt hem till dig',
      headline: 'Hjortronsylten tar ofta slut.',
      body: 'När vi senast tittade var hjortronsylten slut. Sylt på blåbär och lingon fanns att köpa, och Suomikauppa skickar den till hela världen.',
    },
  },
  berries: {
    en: {
      eyebrow: 'Berries in a jar',
      headline: 'Berries without a trip to the forest.',
      body: 'If berry season is over, you can order bilberry jam, lingonberry jam or dried berries. Suomikauppa ships them worldwide.',
    },
    fi: {
      eyebrow: 'Marjoja purkissa',
      headline: 'Marjoja ilman metsäretkeä.',
      body: 'Jos marja-aika on ohi, voit tilata mustikkahilloa, puolukkahilloa tai kuivattuja marjoja. Suomikauppa lähettää ne ympäri maailmaa.',
    },
    de: {
      eyebrow: 'Beeren im Glas',
      headline: 'Beeren ohne Ausflug in den Wald.',
      body: 'Wenn die Beerenzeit vorbei ist, können Sie Heidelbeerkonfitüre, Preiselbeerkonfitüre oder getrocknete Beeren bestellen. Suomikauppa verschickt sie in die ganze Welt.',
    },
    ja: {
      eyebrow: '瓶詰めのベリー',
      headline: '森へ行かなくても、ベリーを。',
      body: 'ベリーの季節が終わっていても、ビルベリージャム、リンゴンベリージャム、乾燥ベリーを注文できます。Suomikauppaが世界中に発送しています。',
    },
    es: {
      eyebrow: 'Bayas en frasco',
      headline: 'Bayas sin salir al bosque.',
      body: 'Si ya pasó la temporada de bayas, puede pedir mermelada de arándano silvestre, mermelada de arándano rojo o bayas secas. Suomikauppa las envía a todo el mundo.',
    },
    'pt-BR': {
      eyebrow: 'Frutas silvestres em pote',
      headline: 'Frutas silvestres sem ir à floresta.',
      body: 'Se a temporada das frutas silvestres já passou, você pode pedir geleia de mirtilo silvestre, geleia de lingonberry ou frutas secas. A Suomikauppa envia para o mundo todo.',
    },
    'zh-CN': {
      eyebrow: '罐装浆果',
      headline: '不去森林，也能吃到浆果。',
      body: '如果浆果季已经过去，可以订购野生蓝莓果酱、越橘果酱或浆果干。Suomikauppa会寄往世界各地。',
    },
    ko: {
      eyebrow: '병에 담은 베리',
      headline: '숲에 가지 않고 먹는 베리.',
      body: '베리 철이 지났다면 빌베리 잼, 링곤베리 잼, 말린 베리를 주문할 수 있습니다. Suomikauppa가 전 세계로 보냅니다.',
    },
    fr: {
      eyebrow: 'Des baies en bocal',
      headline: 'Des baies sans aller en forêt.',
      body: "Si la saison des baies est passée, vous pouvez commander de la confiture de myrtilles, de la confiture d’airelles ou des baies séchées. Suomikauppa les envoie dans le monde entier.",
    },
    it: {
      eyebrow: 'Bacche in vasetto',
      headline: 'Bacche senza andare nel bosco.',
      body: "Se la stagione delle bacche è finita, può ordinare confettura di mirtilli neri, confettura di mirtilli rossi o bacche essiccate. Suomikauppa le spedisce in tutto il mondo.",
    },
    nl: {
      eyebrow: 'Bessen in een potje',
      headline: 'Bessen zonder tocht naar het bos.',
      body: 'Is het bessenseizoen voorbij, dan kunt u jam van blauwe bosbessen, vossenbessenjam of gedroogde bessen bestellen. Suomikauppa verstuurt ze over de hele wereld.',
    },
    sv: {
      eyebrow: 'Bär på burk',
      headline: 'Bär utan skogstur.',
      body: 'Om bärsäsongen är över kan du beställa blåbärssylt, lingonsylt eller torkade bär. Suomikauppa skickar dem till hela världen.',
    },
  },
  rye: {
    en: {
      eyebrow: 'Rye bread',
      headline: 'Gahkku you bake. Rye you can order.',
      body: 'In Finland people eat dark rye bread with soup. It keeps for a long time. Suomikauppa ships bread, crispbread and porridge flakes worldwide.',
    },
    fi: {
      eyebrow: 'Ruisleipää',
      headline: 'Gáhkku paistetaan itse, ruisleivän voi tilata.',
      body: 'Suomessa keiton kanssa syödään tummaa ruisleipää. Se säilyy pitkään. Suomikauppa lähettää leipää, näkkileipää ja puurohiutaleita ympäri maailmaa.',
    },
    de: {
      eyebrow: 'Roggenbrot',
      headline: 'Gahkku backt man selbst, Roggenbrot kann man bestellen.',
      body: 'In Finnland isst man zur Suppe dunkles Roggenbrot. Es hält sich lange. Suomikauppa verschickt Brot, Knäckebrot und Flocken für Brei in die ganze Welt.',
    },
    ja: {
      eyebrow: 'ライ麦パン',
      headline: 'ガフクは自分で焼き、ライ麦パンは注文できます。',
      body: 'フィンランドでは、スープと一緒に黒っぽいライ麦パンを食べます。このパンは長く日持ちします。Suomikauppaは、パン、クリスプブレッド、おかゆ用のフレークを世界中に発送しています。',
    },
    es: {
      eyebrow: 'Pan de centeno',
      headline: 'El gahkku se hornea en casa, el pan de centeno se puede pedir.',
      body: 'En Finlandia la sopa se come con pan de centeno oscuro. Se conserva mucho tiempo. Suomikauppa envía pan, pan crujiente y copos para gachas a todo el mundo.',
    },
    'pt-BR': {
      eyebrow: 'Pão de centeio',
      headline: 'O gahkku a gente assa em casa, o pão de centeio dá para pedir.',
      body: 'Na Finlândia, a sopa é servida com pão de centeio escuro. Ele se conserva por muito tempo. A Suomikauppa envia pão, pão crocante e flocos para mingau para o mundo todo.',
    },
    'zh-CN': {
      eyebrow: '黑麦面包',
      headline: 'gahkku面包自己烤，黑麦面包可以订购。',
      body: '芬兰人喝汤时配深色的黑麦面包。这种面包能放很久。Suomikauppa把面包、薄脆面包和煮粥用的谷物片寄往世界各地。',
    },
    ko: {
      eyebrow: '호밀빵',
      headline: '가흐쿠는 직접 굽고, 호밀빵은 주문할 수 있습니다.',
      body: '핀란드에서는 수프에 짙은 색 호밀빵을 곁들입니다. 이 빵은 오래 보관할 수 있습니다. Suomikauppa는 빵, 크리스프브레드, 죽용 플레이크를 전 세계로 보냅니다.',
    },
    fr: {
      eyebrow: "Du pain de seigle",
      headline: 'Le gahkku se fait à la maison, le pain de seigle se commande.',
      body: "En Finlande, on mange du pain de seigle foncé avec la soupe. Il se conserve longtemps. Suomikauppa envoie du pain, du pain croustillant et des flocons pour porridge dans le monde entier.",
    },
    it: {
      eyebrow: "Pane di segale",
      headline: 'Il gahkku si cuoce in casa, il pane di segale si può ordinare.',
      body: 'In Finlandia con la zuppa si mangia pane di segale scuro. Si conserva a lungo. Suomikauppa spedisce pane, pane croccante e fiocchi per il porridge in tutto il mondo.',
    },
    nl: {
      eyebrow: 'Roggebrood',
      headline: 'Gahkku bakt u zelf, roggebrood kunt u bestellen.',
      body: 'In Finland eten mensen donker roggebrood bij de soep. Het blijft lang goed. Suomikauppa verstuurt brood, knäckebröd en vlokken voor pap over de hele wereld.',
    },
    sv: {
      eyebrow: 'Rågbröd',
      headline: 'Gahkku bakar du själv, rågbröd kan du beställa.',
      body: 'I Finland äter man mörkt rågbröd till soppan. Det håller länge. Suomikauppa skickar bröd, knäckebröd och grötflingor till hela världen.',
    },
  },
  coffee: {
    en: {
      eyebrow: "Coffee on the fire",
      headline: 'Out here, coffee is boiled, not brewed.',
      body: 'Pot coffee is made from coarse grounds. Suomikauppa sells both the coffee and the pots and ships them worldwide.',
    },
    fi: {
      eyebrow: 'Kahvia nuotiolla',
      headline: 'Retkellä kahvi keitetään pannussa.',
      body: 'Pannukahvi tehdään karkeasta kahvista. Suomikauppa myy sekä kahvia että pannuja ja lähettää ne ympäri maailmaa.',
    },
    de: {
      eyebrow: 'Kaffee am Lagerfeuer',
      headline: 'Auf Tour kocht man den Kaffee in der Kanne.',
      body: 'Für Kaffee aus der Kanne nimmt man grob gemahlenen Kaffee. Suomikauppa verkauft Kaffee und Kannen und verschickt beides in die ganze Welt.',
    },
    ja: {
      eyebrow: '焚き火のコーヒー',
      headline: '野外では、コーヒーをポットで煮出します。',
      body: '煮出しコーヒーには粗びきのコーヒーを使います。Suomikauppaはコーヒーもポットも販売し、世界中に発送しています。',
    },
    es: {
      eyebrow: 'Café en la hoguera',
      headline: 'De excursión, el café se hierve en la cafetera.',
      body: 'El café hervido se hace con café de molienda gruesa. Suomikauppa vende tanto el café como las cafeteras y los envía a todo el mundo.',
    },
    'pt-BR': {
      eyebrow: 'Café na fogueira',
      headline: 'No passeio, o café é fervido no bule.',
      body: 'O café de bule é feito com café de moagem grossa. A Suomikauppa vende tanto o café quanto os bules e envia para o mundo todo.',
    },
    'zh-CN': {
      eyebrow: '篝火上的咖啡',
      headline: '在野外，咖啡是用壶煮的。',
      body: '壶煮咖啡用的是粗磨咖啡粉。Suomikauppa既卖咖啡，也卖咖啡壶，会寄往世界各地。',
    },
    ko: {
      eyebrow: '모닥불에 끓이는 커피',
      headline: '야외에서는 커피를 주전자에 끓입니다.',
      body: '주전자 커피는 굵게 간 원두로 끓입니다. Suomikauppa는 커피와 주전자를 모두 팔고 전 세계로 보냅니다.',
    },
    fr: {
      eyebrow: "Du café au feu de bois",
      headline: 'En sortie, on fait bouillir le café dans une cafetière.',
      body: "Le café bouilli se prépare avec une mouture grossière. Suomikauppa vend le café et les cafetières, et les envoie dans le monde entier.",
    },
    it: {
      eyebrow: "Caffè sul fuoco",
      headline: 'In escursione il caffè si fa bollire nel bricco.',
      body: 'Il caffè bollito si fa con una macinatura grossa. Suomikauppa vende sia il caffè sia i bricchi e li spedisce in tutto il mondo.',
    },
    nl: {
      eyebrow: 'Koffie op het vuur',
      headline: 'Op een tocht wordt koffie in een koffiepot gekookt.',
      body: 'Gekookte koffie maakt u van grof gemalen koffie. Suomikauppa verkoopt zowel de koffie als de potten en verstuurt ze over de hele wereld.',
    },
    sv: {
      eyebrow: 'Kaffe över elden',
      headline: 'På turen kokar man kaffet i panna.',
      body: 'Kokkaffe görs på grovmalet kaffe. Suomikauppa säljer både kaffe och kaffepannor och skickar dem till hela världen.',
    },
  },
}

interface ChromeCopy {
  adLabel: string
  worldwide: string
  cta: string
  /** "Katso koko valikoima" — sama sanamuoto kuin jaetussa ProductRailissa,
   *  jotta sama mainostaja puhuu samalla tavalla joka pinnalla. */
  ctaAll: string
  soldBy: string
}

/** adLabel/worldwide/soldBy sanasta sanaan samat kuin FinnishPantryAd:ssa,
 *  jotta mainosmerkintä on identtinen joka Suomikauppa-pinnalla. */
const CHROME: Record<Locale, ChromeCopy> = {
  en: { adLabel: 'Ad', worldwide: 'Ships worldwide', cta: 'View product', ctaAll: 'See the full range', soldBy: 'Sold by Suomikauppa.fi' },
  fi: { adLabel: 'Mainos', worldwide: 'Toimitus maailmanlaajuisesti', cta: 'Katso tuote', ctaAll: 'Katso koko valikoima', soldBy: 'Myynti: Suomikauppa.fi' },
  de: { adLabel: 'Anzeige', worldwide: 'Weltweiter Versand', cta: 'Zum Produkt', ctaAll: 'Zum ganzen Sortiment', soldBy: 'Verkauf durch Suomikauppa.fi' },
  ja: { adLabel: '広告', worldwide: '世界中へ配送', cta: '商品を見る', ctaAll: '全商品を見る', soldBy: '販売：Suomikauppa.fi' },
  es: { adLabel: 'Anuncio', worldwide: 'Envíos a todo el mundo', cta: 'Ver producto', ctaAll: 'Ver todo el catálogo', soldBy: 'Vendido por Suomikauppa.fi' },
  'pt-BR': { adLabel: 'Anúncio', worldwide: 'Envio para todo o mundo', cta: 'Ver produto', ctaAll: 'Ver o catálogo completo', soldBy: 'Vendido pela Suomikauppa.fi' },
  'zh-CN': { adLabel: '广告', worldwide: '全球配送', cta: '查看商品', ctaAll: '查看全部商品', soldBy: '由 Suomikauppa.fi 销售' },
  ko: { adLabel: '광고', worldwide: '전 세계 배송', cta: '상품 보기', ctaAll: '전체 상품 보기', soldBy: 'Suomikauppa.fi 판매' },
  fr: { adLabel: 'Annonce', worldwide: 'Livraison dans le monde entier', cta: 'Voir le produit', ctaAll: 'Voir toute la gamme', soldBy: 'Vendu par Suomikauppa.fi' },
  it: { adLabel: 'Annuncio', worldwide: 'Spedizione in tutto il mondo', cta: 'Vedi il prodotto', ctaAll: 'Vedi tutto il catalogo', soldBy: 'Venduto da Suomikauppa.fi' },
  nl: { adLabel: 'Advertentie', worldwide: 'Wereldwijde verzending', cta: 'Bekijk product', ctaAll: 'Bekijk het hele assortiment', soldBy: 'Verkocht door Suomikauppa.fi' },
  sv: { adLabel: 'Annons', worldwide: 'Skickar över hela världen', cta: 'Se produkten', ctaAll: 'Se hela sortimentet', soldBy: 'Säljs av Suomikauppa.fi' },
}

export default function SuomikauppaPicks({
  variant,
  className = '',
}: {
  variant: SuomikauppaPicksVariant
  className?: string
}) {
  const { locale } = useLocale()
  // Strategia 20.12.2026: Suomikauppa näytetään ulkomaisille, ei suomeksi.
  if (locale === 'fi') return null
  // Marjasivut (Berries, BerryPage, Cloudberry, ForagingGuide): uusi yhteinen mainosrunko.
  if (variant === 'berries' || variant === 'cloudberry') {
    return (
      <SuomikauppaLumiKortti
        lang={locale as RailLang}
        sid={variant === 'cloudberry' ? 'cloudberry_guide_suomikauppa' : 'food_guide_berries_suomikauppa'}
        copyByLang={SUOMIKAUPPA_COPY_BY_LANG}
        logoSrc="/images/partners/suomikauppa.png"
        unmodifiedTiles
        onCtaClick={(k, sid) => trackAffiliateClick(sid, k)}
        className={className}
      />
    )
  }
  const c = SECTION_COPY[variant][locale] ?? SECTION_COPY[variant].en
  const chrome = CHROME[locale] ?? CHROME.en
  const products = visibleProducts(variant)
  // Kaikki rivin tuotteet loppu: mainosta ei näytetä ilman tuotteita.
  if (!products.length) return null

  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-900/5 sm:p-8 ${className}`}
      style={{ borderTop: `3px solid ${FIN_BLUE}` }}
      aria-label={c.headline}
    >
      {/* Kumppanin brandi nakyviin (Vesa 15.9.). Logo on tumma muste
          lapinakyvalla taustalla, joten valkoisella kortilla se ei tarvitse
          laattaa — sama polariteettisaanto kuin jaetussa AdUnitissa. */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-col gap-2">
          <span
            className="inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em]"
            style={{ backgroundColor: 'rgba(0,47,108,0.08)', color: FIN_BLUE }}
          >
            {chrome.adLabel}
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
        <a
          href={`https://go.laplandvibes.com/go/suomikauppa?sid=${variant}_rail_all`}
          target="_blank"
          rel="sponsored nofollow noopener"
          onClick={() => trackAffiliateClick(`${variant}_rail_all`, 'suomikauppa')}
          className="group/all inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold text-white no-underline transition-transform active:scale-[0.97]"
          style={{ backgroundColor: FIN_BLUE }}
        >
          {chrome.ctaAll}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: FIN_BLUE }}>
        {c.eyebrow}
      </p>

      <h2 className="mb-3 max-w-2xl text-2xl font-bold leading-tight sm:text-3xl">{c.headline}</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{bodyFor(variant, locale, c.body)}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {products.map((p) => (
          <a
            key={p.sid}
            href={hrefFor(p.sid, p.handle)}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => trackAffiliateClick(p.sid, 'suomikauppa')}
            className="group flex flex-col rounded-2xl border border-slate-900/10 bg-white p-5 no-underline transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,47,108,0.12)]"
            style={{ borderColor: 'rgba(0,47,108,0.14)' }}
          >
            {/* Kaupan omat tuotekuvat on kuvattu tummalle taustalle, joten kuva
                tayttaa laatan reunasta reunaan. Valkoinen laatta + padding teki
                niista mustia laatikoita valkoisen kehyksen sisalla. */}
            <div className="mb-4 aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5">
              <img
                src={imageForHandle(p.handle)}
                alt={p.name}
                translate="no"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.closest('div')!.style.display = 'none' }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">{p.brand}</p>
            <p className="mt-1 font-bold leading-snug" style={{ color: FIN_BLUE }} translate="no">
              {p.name}
            </p>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{p.desc[locale] ?? p.desc.en}</p>
            <span
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold"
              style={{ color: FIN_BLUE }}
            >
              {chrome.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="flex items-center gap-2 text-sm text-slate-700">
          <Globe className="h-4 w-4 shrink-0" style={{ color: FIN_BLUE }} aria-hidden="true" />
          {c.shipping ?? chrome.worldwide}
        </span>
        <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">{chrome.soldBy}</p>
      </div>

      <AffiliateDisclosure variant="inline" className="mt-6" />
    </section>
  )
}
