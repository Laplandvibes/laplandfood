import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sparkles, Award, Utensils } from 'lucide-react';
import { SEO } from '../hooks/useSEO';
import Nav from '../components/Nav';
import IntroPoints from '../components/IntroPoints';
import PageHero from '../components/PageHero';
import PhotoCredit from '../components/PhotoCredit';
import GridPhotoCredits from '../components/GridPhotoCredits';
import { creditFor } from '../data/photoCredits';
import Footer from '../components/Footer';
import NewsletterSection from '../components/NewsletterSection';
import AffiliateCTA from '../components/AffiliateCTA';
import { useLocale } from '../i18n/useLocale';

// No chef names, restaurants, or prices on dish cards: these describe the
// STYLE's recurring plates, not specific restaurant dishes. The old cards
// attributed invented dishes and prices to real people (ethics fix 2026-07-07).
interface Dish { name: string; description: string; technique: string; traditional: string; innovation: string }
interface TechItem { title: string; body: string }

const DISH_IMAGES = [
  '/images/dish-sous-vide-reindeer.jpg',
  '/images/dish-whitefish-riipinen.jpg',
  '/images/dish-lingonberry-daniel-berlin.jpg',
  '/images/dish-reindeer-tromso.jpg',
];
// 19.10.2026: kolme tekoälykuvaa aidoiksi. Kuvat eivät ole juuri kortin nimeämää annosta (siika on
// Riipisen "Tunturin siikaa", ei confit; bidosta ei ole modernina annoksena kuvattu), joten jokaisessa
// on lyhyt "Kuvassa: …" -merkintä (`imageLabels`, alle 80 leveysyksikköä: pidempi on kuvateksti-portille
// virke, joka vaatisi 16 px) ja pitkä kuvaus altissa (`imageAlts`). Siika = oma kuva Rukalta 9.10.2026,
// muut Flickr CC (ks. photoCredits.ts). Indeksi = `modernLapland.dishes`.
const DISH_PHOTO_NOTES: (string | undefined)[] = [undefined, 'whitefish', 'berries', 'reindeer'];

// Index-mapped to modernLapland.techniques.items (same order in all 12 locales).
const TECH_IMAGES = [
  '/images/tech-lacto.jpg',
  '/images/tech-sous-vide.jpg',
  '/images/tech-cold-curing.jpg',
  '/images/tech-foraged-garnish.jpg',
  '/images/tech-whole-ingredient-saariselka.jpg',
];

export default function ModernLapland() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const { to } = useLocale();
  const dishes = (t('modernLapland.dishes', { returnObjects: true }) as Dish[]) || [];
  const techniques = (t('modernLapland.techniques.items', { returnObjects: true }) as TechItem[]) || [];

  return (
    <>
      <SEO titleKey="modernLapland.title" descriptionKey="modernLapland.description" path={'/modern-lapland'} />
      <div className="min-h-screen bg-white">
        <Nav />
        <PageHero
          eyebrow={t('modernLapland.hero.eyebrow')}
          title={t('modernLapland.hero.title')}
          titleHighlight={t('modernLapland.hero.titleHighlight')}
          subtitle={t('modernLapland.hero.subtitle')}
          imageUrl="/images/hero-modern-kieppi-1920.webp"
          imageSrcSet="/images/hero-modern-kieppi-800.webp 800w, /images/hero-modern-kieppi-1280.webp 1280w, /images/hero-modern-kieppi-1920.webp 1920w, /images/hero-modern-kieppi-2560.webp 2560w"
          layout="split"
          imageAlt={t('modernLapland.hero.imageAlt')}
          primaryCta={{ label: t('modernLapland.hero.primaryCta'), href: to('/michelin-dining') }}
          secondaryCta={{ label: t('modernLapland.hero.secondaryCta'), href: to('/traditional-recipes') }}
          pills={techniques.map(item => item.title)}
          pillHrefs={techniques.map((_, idx) => `#technique-${idx}`)}
        />

        <IntroPoints sectionKey="modernLapland" />

        {/* Signature dishes */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-vibe-pink text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase mb-2 text-center lg:text-left">
                {t('modernLapland.dishesKicker')}
              </p>
              <h2 className="font-heading tracking-wide text-4xl sm:text-5xl md:text-6xl text-[#002F6C] text-center lg:text-left">
                {t('modernLapland.dishesHeadline')}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {dishes.map((d, i) => (
                <article key={d.name} className="group relative flex flex-col rounded-2xl bg-white border border-[#002F6C]/10 hover:border-vibe-pink/40 hover:shadow-[0_10px_32px_rgba(0,47,108,0.08)] transition-all overflow-hidden">
                  <div className="relative h-72 bg-gradient-to-br from-[#1A4A8A] via-[#002F6C] to-[#001F4A] overflow-hidden">
                    <img src={DISH_IMAGES[i]} alt={DISH_PHOTO_NOTES[i] ? t(`modernLapland.imageAlts.${DISH_PHOTO_NOTES[i]}`) : d.name} loading="lazy" decoding="async" onError={e => { e.currentTarget.style.display = 'none'; }} className="absolute inset-0 w-full h-full object-cover" />
                    <PhotoCredit label={tc('photo.label')} corner="tl" note={DISH_PHOTO_NOTES[i] ? t(`modernLapland.imageLabels.${DISH_PHOTO_NOTES[i]}`) : undefined} />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#002F6C]/5 via-[#002F6C]/15 to-[#002F6C]/70" />
                    <div className="absolute bottom-4 left-5 right-5">
                      <h3 className="font-heading tracking-wide text-2xl text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,15,40,0.6)]">
                        {d.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-sm text-[#002F6C]/85 leading-relaxed mb-5">{d.description}</p>
                    <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 text-xs mt-auto pt-4 border-t border-[#002F6C]/10">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-[#002F6C]/75 mb-1 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-vibe-pink" /> {t('modernLapland.dishLabels.technique')}
                        </p>
                        <p className="text-[#002F6C]/85 leading-tight">{d.technique}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-[#002F6C]/75 mb-1 flex items-center gap-1">
                          <Utensils className="w-3 h-3 text-vibe-pink" /> {t('modernLapland.dishLabels.from')}
                        </p>
                        <p className="text-[#002F6C]/85 leading-tight">{d.traditional}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-[#002F6C]/75 mb-1 flex items-center gap-1">
                          <Award className="w-3 h-3 text-vibe-pink" /> {t('modernLapland.dishLabels.twist')}
                        </p>
                        <p className="text-[#002F6C]/85 leading-tight">{d.innovation}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <GridPhotoCredits className="mt-6" items={dishes.map((d, i) => ({ title: d.name, credit: creditFor(DISH_IMAGES[i]) }))} />
          </div>
        </section>

        {/* Techniques — image-topped cards (images from the existing batch-5 set) */}
        <section className="bg-[#F8FAFC] py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-vibe-pink text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase mb-3 text-center lg:text-left">
                {t('modernLapland.techniques.kicker')}
              </p>
              <h2 className="font-heading tracking-wide text-4xl sm:text-5xl text-[#002F6C] mb-5 text-center lg:text-left">
                {t('modernLapland.techniques.headline')}
              </h2>
              <div className="prose prose-lg max-w-none text-[#002F6C]/85 mb-8">
                <p className="leading-relaxed">{t('modernLapland.techniques.lead')}</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              {techniques.map((tech, idx) => (
                <div key={tech.title} id={`technique-${idx}`} className={`scroll-mt-24 rounded-2xl bg-white border border-[#002F6C]/10 overflow-hidden ${idx === techniques.length - 1 && techniques.length % 2 === 1 ? 'md:col-span-2' : ''}`}>
                  <div className="relative h-40 bg-gradient-to-br from-[#1A4A8A] via-[#002F6C] to-[#001F4A] overflow-hidden">
                    <img src={TECH_IMAGES[idx]} alt={tech.title} loading="lazy" decoding="async" onError={e => { e.currentTarget.style.display = 'none'; }} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,31,74,0.72) 0%, rgba(0,31,74,0.08) 60%)' }} />
                    <h3 className="absolute bottom-3 left-5 right-5 font-heading tracking-wide text-2xl text-white leading-tight">{tech.title}</h3>
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-sm sm:text-base text-[#002F6C]/80 leading-relaxed">{tech.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <GridPhotoCredits className="mt-6" items={techniques.map((tech, idx) => ({ title: tech.title, credit: creditFor(TECH_IMAGES[idx]) }))} />
          </div>
        </section>

        <section className="bg-[#002F6C] py-20 text-white">
          <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading tracking-wide text-3xl sm:text-4xl mb-5 text-center lg:text-left">
              {t('modernLapland.stayNear.headline')}
            </h2>
            <p className="text-base text-white/80 mb-7 max-lg:mx-auto max-lg:w-fit max-lg:text-left">
              {t('modernLapland.stayNear.lead')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <AffiliateCTA partner="hotels" sid="modern_hotels_rovaniemi" destination="Rovaniemi, Finland" className="inline-flex items-center justify-center bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold px-7 py-3.5 rounded-full transition-colors">
                {t('modernLapland.stayNear.ctaPrimary')}
              </AffiliateCTA>
              <Link to={to('/food-tours')} className="inline-flex items-center justify-center bg-white/15 hover:bg-white/25 backdrop-blur text-white font-semibold px-7 py-3.5 rounded-full border border-white/40 transition-colors">
                {t('modernLapland.stayNear.ctaSecondary')}
              </Link>
            </div>
          </div>
        </section>

        <NewsletterSection topColor="#002F6C" />
        <Footer />
      </div>
    </>
  );
}
