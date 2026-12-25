import Kuva from './Kuva';
import { Nuoli } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';
import { CATEGORY_LINKS, gygCategoryHref } from '../shared/gyg/picks';
import { useLocale } from '../i18n/useLocale';

/**
 * GetYourGuiden kaksi ruokaluokkaa Lapissa (picks.ts CATEGORY_LINKS['laplandfood-new']). Kortti kertoo, millaisia retkiä luokassa on
 * (luettu listauksesta 10.8.2026). Lukumäärää tai hintaa ei näytetä, koska ne vaihtuvat kumppanin sivulla.
 */
export const GYG_TEKSTIT = {
  otsikko: {
    en: "Bookable food experiences",
    fi: "Varattavat ruokaelämykset",
    sv: "Bokningsbara matupplevelser",
    de: "Buchbare kulinarische Erlebnisse",
    es: "Experiencias gastronómicas reservables",
    fr: "Expériences culinaires à réserver",
    it: "Esperienze gastronomiche prenotabili",
    nl: "Boekbare culinaire ervaringen",
    "pt-BR": "Experiências gastronômicas para reservar",
    ja: "予約できる食体験",
    ko: "예약 가능한 미식 체험",
    "zh-CN": "可预订的美食体验",
  },
  johdanto: {
    en: "Food tours and dinners across Lapland. You book on GetYourGuide.",
    fi: "Ruokaretkiä ja illallisia eri puolilla Lappia. Varaat GetYourGuidessa.",
    sv: "Matturer och middagar runt om i Lappland. Du bokar på GetYourGuide.",
    de: "Kulinarische Touren und Abendessen in verschiedenen Teilen Lapplands. Sie buchen auf GetYourGuide.",
    es: "Tours gastronómicos y cenas por toda Laponia. La reserva se hace en GetYourGuide.",
    fr: "Des tours gastronomiques et des dîners dans toute la Laponie. Vous réservez sur GetYourGuide.",
    it: "Tour gastronomici e cene in tutta la Lapponia. Si prenota su GetYourGuide.",
    nl: "Foodtours en diners in heel Lapland. U boekt op GetYourGuide.",
    "pt-BR": "Tours gastronômicos e jantares por toda a Lapônia. A reserva é feita no GetYourGuide.",
    ja: "ラップランド各地のフードツアーとディナーです。予約はGetYourGuideで行います。",
    ko: "라플란드 곳곳의 푸드 투어와 저녁 식사입니다. 예약은 GetYourGuide에서 합니다.",
    "zh-CN": "拉普兰各地的美食之旅和晚餐。请在GetYourGuide上预订。",
  },
  selaa: {
    en: "Browse all",
    fi: "Selaa kaikki",
    sv: "Se alla",
    de: "Alle ansehen",
    es: "Ver todo",
    fr: "Voir tout",
    it: "Vedi tutto",
    nl: "Bekijk alles",
    "pt-BR": "Ver tudo",
    ja: "すべて見る",
    ko: "전체 보기",
    "zh-CN": "查看全部",
  },
} as const;

const LUOKAT: Record<string, { kuva: KuvaNimi; nimi: Record<string, string>; teksti: Record<string, string> }> = {
  'food-drinks-tc103': {
    kuva: 'gyg-food-drinks',
    nimi: {
      en: "Food & drinks",
      fi: "Ruoka ja juoma",
      sv: "Mat och dryck",
      de: "Essen & Trinken",
      es: "Comida y bebida",
      fr: "Gastronomie et boissons",
      it: "Cibo e bevande",
      nl: "Eten en drinken",
      "pt-BR": "Comida e bebida",
      ja: "グルメ・ドリンク",
      ko: "음식과 음료",
      "zh-CN": "美食与饮品",
    },
    teksti: {
      en: "Tours with a meal. For example a reindeer farm and lunch, or a sauna and dinner.",
      fi: "Retkiä, joilla myös syödään. Esimerkiksi porotila ja lounas tai sauna ja illallinen.",
      sv: "Turer där man också äter. Till exempel rengård och lunch eller bastu och middag.",
      de: "Touren, bei denen auch gegessen wird. Zum Beispiel Rentierfarm und Mittagessen oder Sauna und Abendessen.",
      es: "Excursiones en las que también se come. Por ejemplo, una granja de renos con almuerzo o una sauna con cena.",
      fr: "Des sorties où l’on mange aussi. Par exemple une ferme de rennes et un déjeuner, ou un sauna et un dîner.",
      it: "Escursioni in cui si mangia anche. Per esempio un allevamento di renne e il pranzo, oppure una sauna e la cena.",
      nl: "Tours waarbij u ook eet. Bijvoorbeeld een rendierboerderij met lunch of een sauna met diner.",
      "pt-BR": "Passeios em que também se come. Por exemplo, fazenda de renas com almoço ou sauna com jantar.",
      ja: "食事の付いたツアーです。たとえば、トナカイ牧場とランチ、サウナとディナーなどがあります。",
      ko: "식사가 있는 투어입니다. 예를 들면 순록 농장과 점심, 사우나와 저녁 식사입니다.",
      "zh-CN": "这些行程包含用餐，例如驯鹿农场加午餐，或桑拿加晚餐。",
    },
  },
  'dinner-packages-tc100': {
    kuva: 'gyg-dinner-packages',
    nimi: {
      en: "Dinner packages",
      fi: "Illalliskokonaisuudet",
      sv: "Middagspaket",
      de: "Abendessen-Pakete",
      es: "Paquetes de cena",
      fr: "Formules dîner",
      it: "Pacchetti cena",
      nl: "Dinerarrangementen",
      "pt-BR": "Pacotes de jantar",
      ja: "ディナーパッケージ",
      ko: "디너 패키지",
      "zh-CN": "晚餐套餐",
    },
    teksti: {
      en: "Dinners in a kota, a glass igloo or a cabin.",
      fi: "Illallisia kodassa, lasi-iglussa tai mökissä.",
      sv: "Middagar i en kåta, en glasiglo eller en stuga.",
      de: "Abendessen in einer Kota, einem Glasiglu oder einer Hütte.",
      es: "Cenas en una kota, un iglú de cristal o una cabaña.",
      fr: "Des dîners dans une kota, un igloo de verre ou un chalet.",
      it: "Cene in una kota, in un igloo di vetro o in una baita.",
      nl: "Diners in een kota, een glazen iglo of een hut.",
      "pt-BR": "Jantares em uma kota, um iglu de vidro ou uma cabana.",
      ja: "コタ（円錐形の小屋）、ガラスのイグルー、コテージでのディナーです。",
      ko: "코타(원뿔형 오두막), 유리 이글루, 캐빈에서 먹는 저녁 식사입니다.",
      "zh-CN": "在锥形小屋（kota）、玻璃冰屋或木屋里吃晚餐。",
    },
  },
};

export default function GygPicks() {
  const { locale } = useLocale();
  const rivit = (CATEGORY_LINKS['laplandfood-new'] ?? []).flatMap((c) => {
    const l = LUOKAT[c.path.split('/').pop() ?? ''];
    return l ? [{ c, l }] : [];
  });
  if (!rivit.length) return null;
  return (
    <div className="ev-kortit ev-kortit--2 ev-kortit--rivit fd-linkki-nakyy fd-luokat">
      {rivit.map(({ c, l }) => (
        <a key={c.path} href={gygCategoryHref(c, locale)} target="_blank" rel="sponsored nofollow noopener" className="ev-kortti">
          <div className="ev-kortti-kuva"><Kuva nimi={l.kuva} alt="" sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 118px" /></div>
          <div className="ev-kortti-sisus">
            <h3>{l.nimi[locale] ?? l.nimi.en}</h3>
            <p>{l.teksti[locale] ?? l.teksti.en}</p>
            <span className="ev-linkki">{(GYG_TEKSTIT.selaa as Record<string, string>)[locale] ?? GYG_TEKSTIT.selaa.en}<Nuoli suunta="ulos" /></span>
          </div>
        </a>
      ))}
    </div>
  );
}
