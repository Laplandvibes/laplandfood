import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AffiliateCTA from '../components/AffiliateCTA';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, Lyhyesti } from '../components/Sivuosat';
import { Nuoli, Osio, OsionOtsikko, otsikoksi } from '../components/evOsat';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

interface Annos { name: string; description: string; technique: string; traditional: string; innovation: string }

/** Kuvissa on samanlainen annos toisesta ravintolasta. Mistä kuva on, lukee sivun lopussa kuvien tekijöissä. */
const ANNOSKUVAT: readonly { kuva: KuvaNimi; alt?: string; teksti?: string }[] = [
  { kuva: 'dish-sous-vide-reindeer' },
  { kuva: 'dish-whitefish-riipinen', alt: 'modernLapland.imageAlts.whitefish', teksti: 'modernLapland.imageLabels.whitefish' },
  { kuva: 'dish-lingonberry-daniel-berlin', alt: 'modernLapland.imageAlts.berries' },
  { kuva: 'dish-reindeer-tromso', alt: 'modernLapland.imageAlts.reindeer' },
];
/** Viimeisessä on keitto, koska teksti kertoo liemestä, joka keitetään luista ja kalan päistä. */
const TAPOJEN_KUVAT: readonly KuvaNimi[] = ['tech-lacto', 'tech-sous-vide', 'tech-cold-curing', 'tech-foraged-garnish', 'recipe-fish-soup'];

export default function ModernLapland() {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  const k = 'modernLapland';
  const annokset = (t(`${k}.dishes`, { returnObjects: true }) as Annos[]) || [];
  const tavat = (t(`${k}.techniques.items`, { returnObjects: true }) as { title: string; body: string }[]) || [];
  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path="/modern-lapland" />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva="hero-modern-kieppi"
          kohta="58% 50%"
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: `${to('/michelin-dining')}#lapland` }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to('/traditional-recipes') }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'dishes', nimi: t(`${k}.dishesKicker`) },
            { osio: 'techniques', nimi: t(`${k}.techniques.kicker`) },
            { osio: 'stay', nimi: t(`${k}.stayNear.headline`) },
          ]} />
        </Osio>
        <Osio luokka="fd-alkuosio"><Lyhyesti avain={k} /></Osio>

        <Osio id="dishes">
          <OsionOtsikko otsikko={t(`${k}.dishesHeadline`)} />
          <div className="ev-kortit ev-kortit--2">
            {annokset.map((a, i) => (
              <article key={a.name} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={ANNOSKUVAT[i].kuva} alt={ANNOSKUVAT[i].alt ? t(ANNOSKUVAT[i].alt!) : a.name} sizes="(min-width: 1536px) 726px, (min-width: 640px) 48vw, 100vw" /></div>
                <div className="ev-kortti-sisus">
                  <h3>{a.name}</h3>
                  <p>{a.description}</p>
                  <dl className="fd-kortin-tiedot">
                    <div><dt>{t(`${k}.dishLabels.technique`)}</dt><dd>{a.technique}</dd></div>
                    <div><dt>{t(`${k}.dishLabels.from`)}</dt><dd>{a.traditional}</dd></div>
                    <div><dt>{t(`${k}.dishLabels.twist`)}</dt><dd>{a.innovation}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </Osio>

        <Osio id="techniques">
          <OsionOtsikko otsikko={t(`${k}.techniques.headline`)} johdanto={t(`${k}.techniques.lead`)} />
          <div className="ev-kortit ev-kortit--3">
            {tavat.map((x, i) => (
              <article key={x.title} id={`technique-${i}`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={TAPOJEN_KUVAT[i]} alt={i === 4 ? t('lohikeitto.recipes.items.0.imageAlt') : x.title} sizes="(min-width: 1024px) 478px, (min-width: 640px) 48vw, 100vw" /></div>
                <div className="ev-kortti-sisus"><h3>{x.title}</h3><p>{x.body}</p></div>
              </article>
            ))}
          </div>
        </Osio>

        <Osio id="stay">
          <div className="fd-paneeli fd-kutsu">
            <h2 className="ev-h2">{otsikoksi(t(`${k}.stayNear.headline`))}</h2>
            <div className="fd-teksti"><p>{t(`${k}.stayNear.lead`)}</p></div>
            <div className="fd-napit">
              <AffiliateCTA partner="hotels" sid="modern_hotels_rovaniemi" destination="Rovaniemi, Finland" className="ev-nappi ev-nappi--teko">{t(`${k}.stayNear.ctaPrimary`)}<Nuoli suunta="ulos" /></AffiliateCTA>
              <Link to={to('/food-tours')} className="ev-nappi ev-nappi--toinen">{t(`${k}.stayNear.ctaSecondary`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-modern-kieppi', ...ANNOSKUVAT.map((a) => (a.teksti ? { kuva: a.kuva, teksti: t(a.teksti) } : a.kuva)), ...TAPOJEN_KUVAT]} />
      <NewsletterSection />
    </>
  );
}
