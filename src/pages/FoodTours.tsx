import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Lyhyesti } from '../components/Sivuosat';
import { Nuoli, Osio, OsionOtsikko } from '../components/evOsat';
import GygPicks, { GYG_TEKSTIT } from '../components/GygPicks';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import Retkikortti, { RETKET } from '../components/Retkikortti';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import { GYG_FOOD_DRINKS_LAPLAND, gygDeepLink } from '../lib/gyg';
import { useLocale } from '../i18n/useLocale';

/** Kolme varattavaa retkeä: kuva, kesto, paikka, aika ja linkki varaukseen. Hintaa ei näytetä, koska se on varaussivulla ja vaihtuu. */
export default function FoodTours() {
  const { t } = useTranslation('pages');
  const { locale } = useLocale();
  const kaikki = gygDeepLink(GYG_FOOD_DRINKS_LAPLAND, 'browse_all', locale);
  const teksti = (m: Record<string, string>) => m[locale] ?? m.en;
  return (
    <>
      <SEO titleKey="foodTours.title" descriptionKey="foodTours.description" path="/food-tours" />
      <div className="fd-sivu">
        <PageHero
          avain="foodTours"
          kuva="hero-tours-muikut"
          kohta="50% 40%"
          pinkki={{ teksti: t('foodTours.checkAvailability'), href: '#tours' }}
          toinen={{ teksti: t('foodTours.hero.primaryCta'), href: kaikki, ulos: true, rel: 'sponsored nofollow noopener' }}
        />
        <Osio id="tours" luokka="fd-alkuosio">
          <OsionOtsikko otsikko={t('foodTours.listHeadline')} />
          <div className="fd-retket">{RETKET.map((r, i) => <Retkikortti key={r.sid} i={i} tunnus={`tour-${i}`} kohdat />)}</div>
        </Osio>
        <Osio><Lyhyesti avain="foodTours" /></Osio>
        <Osio id="more">
          <OsionOtsikko otsikko={teksti(GYG_TEKSTIT.otsikko)} johdanto={teksti(GYG_TEKSTIT.johdanto)}>
            <a href={kaikki} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--toinen">{t('foodTours.browseAllLabel')}<Nuoli suunta="ulos" /></a>
          </OsionOtsikko>
          <GygPicks />
        </Osio>
        <SuomikauppaPicks variant="coffee" />
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-tours-muikut', ...RETKET.map((r) => (r.kuva === 'tour-saariselka-lautanen' ? { kuva: r.kuva, teksti: t(r.kuvateksti) } : r.kuva)), 'gyg-food-drinks', 'gyg-dinner-packages']} />
      <NewsletterSection />
    </>
  );
}
