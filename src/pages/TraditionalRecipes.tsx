import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, KuvaJaTeksti, Lyhyesti, Vaiheet } from '../components/Sivuosat';
import { Lisaresepti, Resepti } from '../components/Resepti';
import { Kysymykset, Muotoiltu, Nuoli, Osio, OsionOtsikko, Vali, otsikoksi } from '../components/evOsat';
import Kuva, { kuvaOsoite } from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import Vuodenajat, { VUODENAIKOJEN_KUVAT } from '../components/Vuodenajat';
import { DISHES, RUOKAKORTIN_KUVA } from '../data/dishes';
import type { KuvaNimi } from '../data/kuvat';
import { JULKAISIJA, MUOKATTU, kuvanOsoite, sivunOsoite } from '../data/julkaisija';
import { useLocale } from '../i18n/useLocale';

interface PerinneResepti { name: string; difficulty: string; time: string; serves: string; tradition: string; description: string; ingredients: string[]; instructions: string[]; tips: string }
interface Kohta { title: string; body: string }

const JULKAISTU = '2025-01-01T00:00:00+02:00';
/** Sama järjestys kuin `traditionalRecipes.recipes`: bidos, gahkku, järvikalakeitto, marjakiisseli. */
const KUVA: readonly KuvaNimi[] = ['recipe-bidos', 'recipe-gahkku-lavvu', 'recipe-fish-soup', 'recipe-kissel'];
const AIKA = ['PT3H30M', 'PT1H15M', 'PT45M', 'PT30M'];
const LUOKKA = ['Main course', 'Bread', 'Soup', 'Dessert'];
const KEITTIO = ['Sámi', 'Sámi', 'Finnish', 'Finnish'];
/** Menetelmien kuvat: avotuli, maakuoppa (ei kuvaa), kuumat kivet, savustus. */
const TAPOJEN_KUVAT: readonly (KuvaNimi | null)[] = ['cook-open-fire', null, 'cook-stone-oven-lokka-1937', 'cook-smoking'];

/** Kortit kolmelle omalle ruokasivulle. Etusivu käyttää samoja kortteja. */
export function Ruokakortit() {
  const { t } = useTranslation('pages');
  const { t: tn } = useTranslation('nav');
  const { to } = useLocale();
  return (
    <div className="ev-kortit ev-kortit--3 fd-ruoat">
      {DISHES.map((d) => (
        <Link key={d.key} to={to(d.path)} className="ev-kortti">
          <div className="ev-kortti-kuva"><Kuva nimi={RUOKAKORTIN_KUVA[d.key]} alt={d.key === 'leipajuusto' ? t('leipajuusto.recipes.items.0.imageAlt') : t(`${d.key}.hero.imageAlt`)} sizes="(min-width: 1024px) 478px, (min-width: 640px) 50vw, 100vw" /></div>
          <div className="ev-kortti-sisus">
            <h3>{tn(`recipesMenu.${d.key}`)}</h3>
            <p>{t(`${d.key}.teaser`)}</p>
            <span className="ev-linkki">{t('traditionalRecipes.dishes.cta')}<Nuoli /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function TraditionalRecipes() {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  const k = 'traditionalRecipes';
  const lista = <T,>(avain: string) => (t(`${k}.${avain}`, { returnObjects: true }) as T[]) || [];
  const reseptit = lista<PerinneResepti>('recipes');
  const tausta = lista<Kohta>('context.items');
  const sapmi = lista<Kohta>('sapmi.items');
  const tavat = lista<Kohta>('methods.items');
  const kysymykset = lista<{ question: string; answer: string }>('faq.items');
  const sivu = sivunOsoite(to('/traditional-recipes'));
  const muoto = (r: PerinneResepti) => ({ ...r, level: r.difficulty, tip: r.tips });

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: t(`${k}.title`),
        description: t(`${k}.description`),
        about: 'Sámi cuisine, traditional Finnish Lapland recipes',
        publisher: JULKAISIJA,
        author: JULKAISIJA,
        datePublished: JULKAISTU,
        dateModified: MUOKATTU,
        image: kuvanOsoite(kuvaOsoite('hero-recipes', 1200)),
        mainEntityOfPage: { '@type': 'WebPage', '@id': sivu },
      },
      ...reseptit.map((r, i) => ({
        '@type': 'Recipe',
        '@id': `${sivu}#recipe-${i}`,
        name: r.name,
        description: r.description,
        image: [kuvanOsoite(kuvaOsoite(KUVA[i], 1200))],
        author: JULKAISIJA,
        datePublished: JULKAISTU,
        recipeCuisine: KEITTIO[i],
        recipeCategory: LUOKKA[i],
        keywords: r.tradition,
        totalTime: AIKA[i],
        recipeYield: r.serves,
        recipeIngredient: r.ingredients,
        recipeInstructions: r.instructions.map((v, n) => ({ '@type': 'HowToStep', position: n + 1, text: v })),
        mainEntityOfPage: { '@type': 'WebPage', '@id': sivu },
      })),
      ...(kysymykset.length
        ? [{ '@type': 'FAQPage', mainEntity: kysymykset.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }]
        : []),
    ],
  };

  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path="/traditional-recipes" schema={schema} />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva="hero-recipes"
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: '#recipes' }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to('/modern-lapland') }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'recipes', nimi: t(`${k}.recipesKicker`) },
            { osio: 'dishes', nimi: t(`${k}.dishes.kicker`) },
            { osio: 'sami-food', nimi: t(`${k}.sapmi.kicker`) },
            { osio: 'seasons', nimi: t(`${k}.seasons.kicker`) },
            { osio: 'methods', nimi: t(`${k}.methods.kicker`) },
            { osio: 'faq', nimi: t(`${k}.faq.kicker`) },
          ]} />
        </Osio>

        <Osio id="recipes">
          <OsionOtsikko otsikko={t(`${k}.featured.headline`)} />
          {reseptit[0] && <Resepti r={muoto(reseptit[0])} id="recipe-0" kuva={KUVA[0]} alt={reseptit[0].name} />}
        </Osio>
        <Osio id="more-recipes">
          <OsionOtsikko otsikko={t(`${k}.recipesHeadline`)} />
          {reseptit.slice(1).map((r, i) => (
            <Lisaresepti key={r.name} r={muoto(r)} id={`recipe-${i + 1}`} kuva={KUVA[i + 1]} alt={i === 0 ? t(`${k}.imageAlts.gahkku`) : r.name} />
          ))}
        </Osio>

        <Osio id="dishes">
          <OsionOtsikko otsikko={t(`${k}.dishes.headline`)} />
          <Ruokakortit />
        </Osio>

        <Osio><Lyhyesti avain={k} /></Osio>

        <Osio id="sami-food">
          <OsionOtsikko otsikko={t(`${k}.sapmi.headline`)} johdanto={t(`${k}.sapmi.lead`)} />
          <div className="fd-paneeli">
            <ol className="fd-vaiheet fd-vaiheet--rinnan">
              {sapmi.map((s, i) => <li key={s.title}><h3>{otsikoksi(s.title)}</h3><p><Muotoiltu avain={`${k}.sapmi.items.${i}.body`} /></p></li>)}
            </ol>
          </div>
        </Osio>

        <Osio id="seasons">
          <OsionOtsikko otsikko={t(`${k}.seasons.headline`)} johdanto={t(`${k}.seasons.p1`)} />
          <Vuodenajat tunnus="season" />
          <p className="fd-alahuomio">{t(`${k}.seasons.p2`)}</p>
        </Osio>

        <Osio>
          <OsionOtsikko otsikko={t(`${k}.context.headline`)} />
          <div className="fd-paneeli"><Vaiheet vaiheet={tausta.map((x) => ({ otsikko: x.title, teksti: x.body }))} /></div>
        </Osio>

        <Osio id="methods">
          <OsionOtsikko otsikko={t(`${k}.methods.headline`)} johdanto={t(`${k}.methods.lead`)} />
          <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
            {tavat.map((m, i) => TAPOJEN_KUVAT[i] && (
              <article key={m.title} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={TAPOJEN_KUVAT[i]!} kohta={i === 0 ? '50% 96%' : undefined} alt={i === 2 ? t(`${k}.imageAlts.stoneOven`) : m.title} sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px" /></div>
                <div className="ev-kortti-sisus"><h3>{otsikoksi(m.title)}</h3><p>{m.body}</p></div>
              </article>
            ))}
          </div>
          {tavat.map((m, i) => !TAPOJEN_KUVAT[i] && (
            <div key={m.title} className="fd-paneeli fd-lisarivi"><h3>{otsikoksi(m.title)}</h3><p>{m.body}</p></div>
          ))}
        </Osio>

        <KuvaJaTeksti id="revival" otsikko={t(`${k}.revival.headline`)} kuva="lead-traditional-recipes" alt="">
          <p>{t(`${k}.revival.p1`)}</p>
          <p>{t(`${k}.revival.p2`)}</p>
          <p><Muotoiltu avain={`${k}.revival.p3`} /></p>
          <p>{t(`${k}.revival.p4`)}</p>
          <p>
            {t(`${k}.revival.p5Prefix`)}<Vali /><Link to={to('/modern-lapland')} className="fd-linkki">{t(`${k}.revival.p5ModernLabel`)}</Link>
            {t(`${k}.revival.p5Mid`)}<Vali /><Link to={`${to('/food-tours')}#tour-0`} className="fd-linkki">{t(`${k}.revival.p5ToursLabel`)}</Link>
            {t(`${k}.revival.p5Suffix`)}
          </p>
        </KuvaJaTeksti>

        <Osio id="faq">
          <OsionOtsikko otsikko={t(`${k}.faq.headline`)} />
          <Kysymykset items={kysymykset.map((f) => ({ q: f.question, a: f.answer }))} />
        </Osio>

        <Osio>
          <div className="fd-paneeli fd-kutsu">
            <h2 className="ev-h2">{otsikoksi(t(`${k}.ctaStrip.headline`))}</h2>
            <div className="fd-napit">
              <Link to={to('/food-tours')} className="ev-nappi ev-nappi--teko">{t(`${k}.ctaStrip.tours`)}<Nuoli /></Link>
              <Link to={to('/local-ingredients')} className="ev-nappi ev-nappi--toinen">{t(`${k}.ctaStrip.ingredients`)}<Nuoli /></Link>
              <Link to={to('/modern-lapland')} className="ev-nappi ev-nappi--toinen">{t(`${k}.ctaStrip.modern`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>
        <SuomikauppaPicks variant="rye" />
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-recipes', ...KUVA, ...DISHES.map((d) => RUOKAKORTIN_KUVA[d.key]), ...VUODENAIKOJEN_KUVAT, ...TAPOJEN_KUVAT, 'lead-traditional-recipes']} />
      <NewsletterSection />
    </>
  );
}
