import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';
import { useLocale } from '../i18n/useLocale';
import { trackNewsletterSignup } from '../lib/analytics';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/uutiskirje';

/**
 * Verkoston yhteinen uutiskirjekortti (Vesa 23.12.2026: sama kaikilla sivustoilla, sääntö 118). Sivusto valitsee vain johdannon aiheen.
 * Otsikko, nappi, kuva, suostumus ja mitat tulevat yhteisestä osasta (lv-ops shared/uutiskirje), eikä niitä muuteta täällä.
 * Lähdetunnus `laplandfood-inline` pysyy samana, jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä.
 */
const JOHDANTO = {
  en: 'Squeaky cheese, cloudberries, rieska flatbread and sautéed reindeer. I tell you what to taste in the north, where to find the ingredients and how the dishes turn out at home.',
  fi: 'Leipäjuusto, lakat, rieska ja poronkäristys. Kerron, mitä pohjoisessa kannattaa maistaa, mistä raaka-aineet saa ja miten ruoat onnistuvat kotona.',
  de: 'Brotkäse, Moltebeeren, Fladenbrot und Rentiergeschnetzeltes. Ich erzähle Ihnen, was Sie im Norden probieren sollten, wo Sie die Zutaten bekommen und wie die Gerichte zu Hause gelingen.',
  ja: 'きゅっと鳴るパンチーズ、クラウドベリー、平焼きパン、トナカイのソテー。北の地で味わっておきたいもの、材料がどこで手に入るか、家庭でうまく作るコツをお届けします。',
  es: 'Leipäjuusto, moras árticas, pan plano y reno salteado. Le cuento qué vale la pena probar en el norte, dónde conseguir los ingredientes y cómo hacer que los platos le salgan bien en casa.',
  'pt-BR': 'Queijo que range, amora-ártica, pão achatado e rena salteada. Conto o que provar no norte, onde encontrar os ingredientes e como fazer os pratos darem certo em casa.',
  'zh-CN': '芬兰面包奶酪、云莓、薄饼和炒驯鹿肉。我来告诉你在芬兰北部该尝些什么、食材去哪里找，以及怎样在家把这些菜做好。',
  ko: '레이파유스토 치즈, 클라우드베리, 플랫브레드, 순록고기 볶음. 북부에서 무엇을 맛보면 좋은지, 재료는 어디서 구하는지, 집에서 제대로 만드는 법까지 알려드립니다.',
  fr: 'Leipäjuusto (fromage pain), plaquebières, pain plat rieska et émincé de renne. Je vous dis quoi goûter dans le Nord, où trouver les ingrédients et comment réussir ces plats chez vous.',
  it: 'Leipäjuusto, more artiche, pane piatto e renna saltata. Le spiego cosa vale la pena assaggiare al Nord, dove trovare gli ingredienti e come far riuscire i piatti a casa.',
  nl: 'Leipäjuusto (broodkaas), kruipbramen, platbrood en gebakken rendier. Ik vertel u wat u in het noorden moet proeven, waar u de ingrediënten vindt en hoe de gerechten thuis lukken.',
  sv: 'Brödost, hjortron, rieska och renskav. Jag tipsar om vad du ska smaka uppe i norr, var du får tag på råvarorna och hur du lyckas med rätterna hemma.',
};

/** `topColor` annetaan vain sivuilla, joiden viimeinen osio on tumma. Vaalean osion alla kortin tausta alkaa vaaleansinisestä. */
export default function NewsletterSection({ topColor }: { topColor?: string }) {
  const { locale: lang } = useLocale();
  return (
    <UutiskirjeKortti
      siteId="laplandfood"
      source="laplandfood-inline"
      lang={lang}
      intro={JOHDANTO}
      topColor={topColor}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={trackNewsletterSignup}
    />
  );
}
