import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto } from '../components/Sivuosat';
import { Muotoiltu, Nuoli, Osio, OsionOtsikko, Vali, otsikoksi, valimerkki } from '../components/evOsat';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import type { KuvaNimi } from '../data/kuvat';
import { sisterHref } from '../lib/sisterHref';
import { trackHubClick } from '../lib/analytics';
import { useLocale } from '../i18n/useLocale';

const KUVAT: Record<string, KuvaNimi> = {
  '/local-ingredients': 'card-ingredients',
  '/traditional-recipes': 'recipe-bidos',
  '/modern-lapland': 'card-modern',
  '/foraging-guide': 'card-foraging',
  '/michelin-dining': 'card-michelin',
  '/food-tours': 'card-tours',
};
const VERKOSTO = [
  { osoite: 'https://laplanddining.com', nimi: 'LaplandDining', teksti: 'diningBody' },
  { osoite: 'https://laplandbars.com', nimi: 'LaplandBars', teksti: 'barsBody' },
  { osoite: 'https://laplandnightlife.com', nimi: 'LaplandNightlife', teksti: 'nightlifeBody' },
] as const;
const POSTI = 'info@laplandvibes.com';

export default function About() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const { to, locale } = useLocale();
  const oppaat = (t('about.cover.items', { returnObjects: true }) as { t: string; body: string; href: string }[]) || [];
  const saannot = (t('about.principles.items', { returnObjects: true }) as { t: string; body: string }[]) || [];
  const pilkku = valimerkki(locale, ',');
  const piste = valimerkki(locale, '.');
  return (
    <>
      <SEO titleKey="about.title" descriptionKey="about.description" path="/about" />
      <div className="fd-sivu">
        <PageHero avain="about" kuva="hero-about-leivinuuni" johdanto={t('about.hero.lead')} />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'why', nimi: t('about.why.headline') },
            { osio: 'guides', nimi: t('about.cover.headline') },
            { osio: 'principles', nimi: t('about.principles.headline') },
            { osio: 'contact', nimi: t('about.contact.headline') },
          ]} />
        </Osio>
        <Osio id="why">
          <OsionOtsikko otsikko={t('about.why.headline')} />
          <div className="fd-paneeli"><div className="fd-teksti"><p>{t('about.why.p1')}</p><p><Muotoiltu avain="about.why.p3" /></p></div></div>
        </Osio>
        <Osio id="guides">
          <OsionOtsikko otsikko={t('about.cover.headline')} johdanto={t('about.cover.lead')} />
          <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
            {oppaat.map((o) => (
              <Link key={o.href} to={to(o.href)} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={KUVAT[o.href]} alt="" sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px" /></div>
                <div className="ev-kortti-sisus"><h3>{o.t}</h3><p>{o.body}</p><span className="ev-linkki">{tc('cta.readMore')}<Nuoli /></span></div>
              </Link>
            ))}
          </div>
        </Osio>
        <Osio id="principles">
          <OsionOtsikko otsikko={t('about.principles.headline')} johdanto={t('about.principles.lead')} />
          <div className="fd-paneeli"><ul className="fd-lista fd-lista--kaksi">{saannot.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.body}</p></li>)}</ul></div>
        </Osio>
        <Osio>
          <OsionOtsikko otsikko={t('about.network.headline')} johdanto={t('about.network.lead')} />
          <div className="fd-paneeli fd-jatka">
            {VERKOSTO.map((v) => (
              <div key={v.nimi}>
                <h3 translate="no">{v.nimi}</h3>
                <p>{t(`about.network.${v.teksti}`)}</p>
                <a href={sisterHref(v.osoite, locale)} target="_blank" rel="noopener" onClick={() => trackHubClick(v.nimi)} className="ev-nappi ev-nappi--toinen"><span translate="no">{v.osoite.replace('https://', '')}</span><Nuoli suunta="ulos" /></a>
              </div>
            ))}
          </div>
          <p className="fd-alahuomio">{t('about.network.footnote')}</p>
        </Osio>
        <Osio id="contact">
          <div className="fd-paneeli fd-kutsu">
            <h2 className="ev-h2">{otsikoksi(t('about.contact.headline'))}</h2>
            <div className="fd-teksti">
              <p>{t('about.contact.p1Prefix')}<Vali /><a href={`mailto:${POSTI}`} className="fd-linkki">{POSTI}</a>{t('about.contact.p1Suffix')}</p>
              <p><Muotoiltu avain="about.contact.p2" /></p>
              <p>
                {t('about.contact.p3Prefix')}<Vali /><Link to={to('/privacy')} className="fd-linkki">{t('about.contact.privacyLabel')}</Link>{pilkku}<Vali />
                <Link to={to('/terms')} className="fd-linkki">{t('about.contact.termsLabel')}</Link>{pilkku}<Vali />
                <Link to={to('/cookie-policy')} className="fd-linkki">{t('about.contact.cookieLabel')}</Link>{piste}
              </p>
            </div>
          </div>
        </Osio>
      </div>
      <KuvienTekijat kuvat={['hero-about-leivinuuni', ...oppaat.map((o) => KUVAT[o.href])]} />
      <NewsletterSection />
    </>
  );
}
