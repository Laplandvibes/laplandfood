import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, Jatka, KuvaJaTeksti, Luvut, Lyhyesti, Vaiheet } from '../components/Sivuosat';
import { Lisaresepti, Resepti, type ReseptiTiedot } from '../components/Resepti';
import { Kysymykset, Muotoiltu, Nuoli, Osio, OsionOtsikko } from '../components/evOsat';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import { kuvaOsoite } from '../components/Kuva';
import type { DishConfig } from '../data/dishes';
import { JULKAISIJA, MUOKATTU, kuvanOsoite, sivunOsoite } from '../data/julkaisija';
import { gygDeepLink } from '../lib/gyg';
import { useLocale } from '../i18n/useLocale';

interface Resepti12 extends ReseptiTiedot { imageAlt?: string }
interface Otsikkoteksti { title: string; body: string }
interface Luku { value: string; label: string; source: string }
interface Paikka { name: string; town: string; body: string }
interface Kysymys { question: string; answer: string }

/** Ruokalajisivu: resepti ensin, koska lukija tuli sen takia. Sitten mitä ruoka on, muunnelmat, luvut ja ravintolat. */
export default function DishPage({ cfg }: { cfg: DishConfig }) {
  const { t } = useTranslation('pages');
  const { to, locale } = useLocale();
  const k = cfg.key;
  const lista = <T,>(avain: string) => (t(`${k}.${avain}`, { returnObjects: true }) as T[]) || [];
  const reseptit = lista<Resepti12>('recipes.items');
  const muunnelmat = lista<Otsikkoteksti>('variations.items');
  const luvut = lista<Luku>('facts.items');
  const paikat = lista<Paikka>('where.items');
  const kysymykset = lista<Kysymys>('faq.items');
  const [eka, ...muut] = reseptit;
  const sivu = sivunOsoite(to(cfg.path));
  const annoskuva = cfg.recipes.find((r) => r.kuva)?.kuva ?? cfg.hero.kuva;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: t(`${k}.title`),
        description: t(`${k}.description`),
        about: cfg.aboutSchema,
        publisher: JULKAISIJA,
        author: JULKAISIJA,
        datePublished: cfg.datePublished,
        dateModified: MUOKATTU,
        image: kuvanOsoite(kuvaOsoite(cfg.hero.kuva, 1200)),
        mainEntityOfPage: { '@type': 'WebPage', '@id': sivu },
      },
      ...reseptit.map((r, i) => ({
        '@type': 'Recipe',
        '@id': `${sivu}#recipe-${i}`,
        name: r.name,
        description: r.description,
        image: [kuvanOsoite(kuvaOsoite(cfg.recipes[i]?.kuva ?? annoskuva, 1200))],
        author: JULKAISIJA,
        datePublished: cfg.datePublished,
        recipeCuisine: 'Finnish',
        recipeCategory: cfg.recipes[i]?.category,
        totalTime: cfg.recipes[i]?.totalTime,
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
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path={cfg.path} schema={schema} />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva={cfg.hero.kuva}
          kohta={cfg.hero.kohta}
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: '#recipe' }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to('/traditional-recipes') }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'recipe', nimi: t(`${k}.recipes.kicker`) },
            { osio: 'what-it-is', nimi: t(`${k}.about.kicker`) },
            { osio: 'variations', nimi: t(`${k}.variations.kicker`) },
            { osio: 'facts', nimi: t(`${k}.facts.kicker`) },
            { osio: 'where-to-eat', nimi: t(`${k}.where.kicker`) },
            { osio: 'faq', nimi: t(`${k}.faq.kicker`) },
          ]} />
        </Osio>

        <Osio id="recipe">
          <OsionOtsikko otsikko={t(`${k}.recipes.headline`)} johdanto={t(`${k}.recipes.lead`)} />
          {eka && <Resepti r={eka} id="recipe-0" kuva={cfg.recipes[0]?.kuva} alt={eka.imageAlt} koko={cfg.recipes[0]?.koko} />}
          {muut.map((r, i) => (
            <Lisaresepti key={r.name} r={r} id={`recipe-${i + 1}`} kuva={cfg.recipes[i + 1]?.kuva} alt={r.imageAlt} koko={cfg.recipes[i + 1]?.koko} />
          ))}
        </Osio>

        <Osio><Lyhyesti avain={k} /></Osio>

        <KuvaJaTeksti id="what-it-is" otsikko={t(`${k}.about.headline`)} kuva={cfg.about.kuva} alt={t(`${k}.about.imageAlt`)} kohta={cfg.about.kohta}>
          <p><Muotoiltu avain={`${k}.about.p1`} /></p>
          <p><Muotoiltu avain={`${k}.about.p2`} /></p>
          <p><Muotoiltu avain={`${k}.about.p3`} /></p>
        </KuvaJaTeksti>

        <Osio id="variations">
          <OsionOtsikko otsikko={t(`${k}.variations.headline`)} johdanto={t(`${k}.variations.lead`)} />
          <div className="fd-paneeli"><Vaiheet vaiheet={muunnelmat.map((m) => ({ otsikko: m.title, teksti: m.body }))} malli={muunnelmat.length > 4 ? 'lista' : 'rinnan'} /></div>
        </Osio>

        <Osio id="facts">
          <OsionOtsikko otsikko={t(`${k}.facts.headline`)} />
          <div className="fd-paneeli"><Luvut luvut={luvut} palstoja={3} /></div>
        </Osio>

        <Osio id="where-to-eat">
          <OsionOtsikko otsikko={t(`${k}.where.headline`)} johdanto={t(`${k}.where.lead`)} />
          <div className="fd-paneeli">
            <Vaiheet malli="lista" vaiheet={paikat.map((p) => ({ aika: p.town, otsikko: p.name, teksti: p.body }))} />
            <div className="fd-napit">
              <a href={gygDeepLink(cfg.gyg.path, cfg.gyg.sid, locale)} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--teko">{t(`${k}.where.gygCta`)}<Nuoli suunta="ulos" /></a>
              <Link to={`${to('/michelin-dining')}#lapland`} className="ev-nappi ev-nappi--toinen">{t(`${k}.where.diningCta`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>

        <Osio id="faq">
          <OsionOtsikko otsikko={t(`${k}.faq.headline`)} />
          <Kysymykset items={kysymykset.map((f) => ({ q: f.question, a: f.answer }))} />
        </Osio>

        {cfg.suomikauppa && <SuomikauppaPicks variant={cfg.suomikauppa} />}

        <Jatka avain={k} kohteet={[{ sivu: cfg.next[0] }, { sivu: cfg.next[1] }, { hotellit: cfg.stay.destination, sid: cfg.stay.sid }]} />
      </div>
      <KuvienTekijat
        kumppanit
        kuvat={[cfg.hero.kuva, ...cfg.recipes.map((r) => r.kuva), k === 'lohikeitto' ? { kuva: cfg.about.kuva, teksti: t('lohikeitto.about.caption') } : cfg.about.kuva]}
      />
      <NewsletterSection />
    </>
  );
}
