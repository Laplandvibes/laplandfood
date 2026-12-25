import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import FAQ, { type FAQItem } from '../components/FAQ';
import GygPicks, { GYG_TEKSTIT } from '../components/GygPicks';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import Retkikortti, { RETKET } from '../components/Retkikortti';
import SisterSiteCTAs, { SISARET } from '../components/SisterSiteCTAs';
import Vuodenajat, { VUODENAIKOJEN_KUVAT } from '../components/Vuodenajat';
import { AppPromoHero } from '../components/AppPromo';
import { Nuoli, Osio, OsionOtsikko, Vali, ilmanNuolta, otsikoksi, taustat } from '../components/evOsat';
import { AD_SLOTS } from '../data/adSlots';
import { DISHES, RUOKAKORTIN_KUVA } from '../data/dishes';
import type { KuvaNimi } from '../data/kuvat';
import { sisterHref } from '../lib/sisterHref';
import { trackHubClick } from '../lib/analytics';
import { useLocale } from '../i18n/useLocale';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { MARJAKORTIT, Marjakortit } from './Berries';
import { Ruokakortit } from './TraditionalRecipes';

interface Opas { title: string; body: string }

/** Kuusi opasta samassa järjestyksessä kuin `home.pillars`. */
const OPPAAT: readonly { polku: string; kuva: KuvaNimi; kohta?: string }[] = [
  { polku: '/local-ingredients', kuva: 'ingredient-cloudberries' },
  { polku: '/traditional-recipes', kuva: 'recipe-gahkku-lavvu' },
  { polku: '/modern-lapland', kuva: 'card-modern' },
  { polku: '/foraging-guide', kuva: 'forage-mushrooms' },
  { polku: '/michelin-dining', kuva: 'card-michelin' },
  { polku: '/food-tours', kuva: 'card-tours' },
];

/** UKK:n rakenteinen data on sama kuin sivulla näkyvä teksti. */
const schema = (kysymykset: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'LaplandFood',
      url: 'https://laplandfood.com',
      parentOrganization: { '@type': 'Organization', name: 'LaplandVibes', url: 'https://laplandvibes.com' },
      areaServed: { '@type': 'Country', name: 'Finland' },
    },
    { '@type': 'WebSite', name: 'LaplandFood', url: 'https://laplandfood.com', publisher: { '@type': 'Organization', name: 'LaPeso Oy' } },
    { '@type': 'FAQPage', mainEntity: kysymykset.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  ],
});

/** Sisarsivuston linkki leipätekstissä: osoite näkyy, ja se avautuu lukijan kielellä. */
function Sisarlinkki({ osoite }: { osoite: string }) {
  const { locale } = useLocale();
  return <a href={sisterHref(`https://${osoite}`, locale)} target="_blank" rel="noopener" onClick={() => trackHubClick(osoite)} className="fd-linkki" translate="no">{osoite}</a>;
}

export default function Home() {
  const { t } = useTranslation('pages');
  const { to, locale } = useLocale();
  const oppaat = (t('home.pillars', { returnObjects: true }) as Opas[]) || [];
  const tausta = (t('home.culture', { returnObjects: true }) as Opas[]) || [];
  const kysymykset = (t('home.faq.items', { returnObjects: true }) as FAQItem[]) || [];
  const gyg = (m: Record<string, string>) => m[locale] ?? m.en;
  return (
    <>
      <SEO titleKey="home.title" descriptionKey="home.description" path="/" schema={schema(kysymykset)} />
      {/* Leveällä näytöllä yläkuva jatkuu ensimmäisen osion taakse (sääntö 122). */}
      <div className="fd-alku-jatkuu">
        <Hero />
        <Osio luokka="fd-eka-osio" tausta={taustat('jaa', 'lumi')}>
          {/* Pääkumppanin paikka näkyy vain, kun se on myyty. */}
          {AD_SLOTS.sponsors?.[0] && <MainPartnerBanner config={AD_SLOTS} locale={locale} surface="light" />}
          <OsionOtsikko otsikko={t('home.pillarsHeadline')} johdanto={t('home.pillarsLead')} />
          <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
            {oppaat.map((o, i) => (
              <Link key={OPPAAT[i].polku} to={to(OPPAAT[i].polku)} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={OPPAAT[i].kuva} alt="" kohta={OPPAAT[i].kohta} sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px" /></div>
                <div className="ev-kortti-sisus">
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                  <span className="ev-linkki">{t('home.readLabel')}<Nuoli /></span>
                </div>
              </Link>
            ))}
          </div>
        </Osio>
      </div>

      <Osio tausta={taustat('lumi', 'jaa')}>
        <OsionOtsikko otsikko={t('traditionalRecipes.dishes.headline')} />
        <Ruokakortit />
      </Osio>

      <Osio id="seasons" tausta={taustat('jaa', 'lumi')}>
        <OsionOtsikko otsikko={t('traditionalRecipes.seasons.headline')} johdanto={t('traditionalRecipes.seasons.p1')} />
        <Vuodenajat />
      </Osio>

      <Osio tausta={taustat('lumi', 'jaa')}>
        <OsionOtsikko otsikko={t('home.summer.headline')} johdanto={t('home.summer.lead')}>
          <Link to={to('/foraging-guide#calendar')} className="ev-nappi ev-nappi--toinen">{ilmanNuolta(t('home.summer.cta'))}<Nuoli /></Link>
        </OsionOtsikko>
        <Marjakortit lyhyt />
      </Osio>

      <Osio tausta={taustat('jaa', 'lumi')}>
        <div className="fd-paneeli fd-jako">
          <div className="fd-jako-kuva"><Kuva nimi="hero-home-porot-suomu" alt="" sizes="(min-width: 1536px) 700px, (min-width: 1024px) 48vw, 100vw" /></div>
          <div className="fd-jako-teksti">
            <h2 className="ev-h2">{otsikoksi(t('home.cultureHeadline'))}</h2>
            <ul className="fd-lista">{tausta.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}</ul>
          </div>
        </div>
        <div className="fd-paneeli fd-esittely">
          <h2 className="ev-h2">{otsikoksi(t('home.intro.headline'))}</h2>
          <div className="fd-teksti">
            <p>{t('home.intro.p1')}</p>
            <p>
              {t('home.intro.p2Prefix')}<Vali />{t('home.intro.p2Em')}{t('home.intro.p2Mid')}<Vali /><Sisarlinkki osoite="laplanddining.com" />
              {t('home.intro.p2DiningSuffix')}<Vali /><Sisarlinkki osoite="laplandbars.com" />
              {t('home.intro.p2BarsSuffix')}<Vali /><Sisarlinkki osoite="laplandnightlife.com" />{t('home.intro.p2End')}
            </p>
          </div>
        </div>
      </Osio>

      <Osio id="tours" tausta={taustat('lumi', 'jaa')}>
        <OsionOtsikko otsikko={gyg(GYG_TEKSTIT.otsikko)} johdanto={gyg(GYG_TEKSTIT.johdanto)}>
          <Link to={to('/food-tours')} className="ev-nappi ev-nappi--toinen">{t('nav:links.foodTours')}<Nuoli /></Link>
        </OsionOtsikko>
        <div className="fd-retket">{RETKET.map((r, i) => <Retkikortti key={r.sid} i={i} />)}</div>
        <GygPicks />
      </Osio>

      {/* Kakkoskumppanin osio vain, kun paikka on myyty (Vesa 10.8.2026). */}
      {AD_SLOTS.sponsors?.[1] && <HomeAdSlots config={AD_SLOTS} locale={locale} surface="light" />}

      <Osio luokka="fd-sovellus" tausta={taustat('jaa', 'jaa')}><AppPromoHero /></Osio>
      <FAQ />
      <SisterSiteCTAs />
      <KuvienTekijat
        kumppanit
        kuvat={[
          'hero-poronkaristys-annos',
          ...OPPAAT.map((o) => o.kuva),
          ...DISHES.map((d) => RUOKAKORTIN_KUVA[d.key]),
          ...VUODENAIKOJEN_KUVAT,
          ...MARJAKORTIT.map((m) => m.kuva),
          'hero-home-porot-suomu',
          ...RETKET.map((r) => r.kuva),
          'gyg-food-drinks',
          'gyg-dinner-packages',
          ...SISARET.map((s) => s.kuva),
        ]}
      />
      <NewsletterSection />
    </>
  );
}
