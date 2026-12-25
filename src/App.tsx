import { lazy, Suspense } from 'react'
import { AppPromoNudge } from './components/AppPromo'
import { Routes, Route } from 'react-router-dom'
import OsioonVieritys from './shared/OsioonVieritys';
import Evastelippu from './shared/evasteet/Evastelippu';
import { EVASTEET } from './evasteasetukset';
import NewsletterPopup from './components/NewsletterPopup'
import ScrollToTop from './components/ScrollToTop'
import Header from './components/Header'
import Footer from './components/Footer'
const Home = lazy(() => import('./pages/Home'))
const LocalIngredients = lazy(() => import('./pages/LocalIngredients'))
const Cloudberry = lazy(() => import('./pages/Cloudberry'))
const Berries = lazy(() => import('./pages/Berries'))
const Lingonberry = lazy(() => import('./pages/Lingonberry'))
const Bilberry = lazy(() => import('./pages/Bilberry'))
const SeaBuckthorn = lazy(() => import('./pages/SeaBuckthorn'))
const TraditionalRecipes = lazy(() => import('./pages/TraditionalRecipes'))
const Lohikeitto = lazy(() => import('./pages/Lohikeitto'))
const Poronkaristys = lazy(() => import('./pages/Poronkaristys'))
const Leipajuusto = lazy(() => import('./pages/Leipajuusto'))
const ModernLapland = lazy(() => import('./pages/ModernLapland'))
const ForagingGuide = lazy(() => import('./pages/ForagingGuide'))
const FoodTours = lazy(() => import('./pages/FoodTours'))
const MichelinDining = lazy(() => import('./pages/MichelinDining'))
const About = lazy(() => import('./pages/About'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))
import { useLocale } from './i18n/useLocale'
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect'

function LocaleSync() { useLocale(); return null; }

/** Sama runko joka sivulla: yläpalkki, sivu ja alaosa. Käyttöehtojen yhteisessä tekstissä on oma <main>, joten siellä runko on tavallinen lohko. */
function Layout({ children, paa = true }: { children: React.ReactNode; paa?: boolean }) {
  return (
    <div className="min-h-screen bg-[#F1F6FC] text-[#0F172A]">
      <Header />
      {paa ? <main className="lv-light">{children}</main> : <div className="lv-light fd-runko">{children}</div>}
      <Footer />
    </div>
  )
}

const PREFIXES = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'];
const PAGES: { path: string; element: React.ReactNode; paa?: boolean }[] = [
  { path: '/', element: <Home /> },
  { path: '/local-ingredients', element: <LocalIngredients /> },
  { path: '/cloudberry', element: <Cloudberry /> },
  { path: '/berries', element: <Berries /> },
  { path: '/lingonberry', element: <Lingonberry /> },
  { path: '/bilberry', element: <Bilberry /> },
  { path: '/sea-buckthorn', element: <SeaBuckthorn /> },
  { path: '/traditional-recipes', element: <TraditionalRecipes /> },
  { path: '/lohikeitto', element: <Lohikeitto /> },
  { path: '/poronkaristys', element: <Poronkaristys /> },
  { path: '/leipajuusto', element: <Leipajuusto /> },
  { path: '/modern-lapland', element: <ModernLapland /> },
  { path: '/foraging-guide', element: <ForagingGuide /> },
  { path: '/food-tours', element: <FoodTours /> },
  { path: '/michelin-dining', element: <MichelinDining /> },
  { path: '/about', element: <About /> },
  { path: '/privacy', element: <PrivacyPolicy /> },
  { path: '/terms', element: <Terms />, paa: false },
  { path: '/cookie-policy', element: <CookiePolicy /> },
];

const ROUTES: { path: string; element: React.ReactNode }[] = [];
for (const p of PAGES) {
  for (const prefix of PREFIXES) {
    const full = prefix === '' ? p.path : (p.path === '/' ? prefix : `${prefix}${p.path}`);
    ROUTES.push({ path: full, element: <Layout paa={p.paa}>{p.element}</Layout> });
  }
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <OsioonVieritys />
      <LocaleAutoRedirect />
      <LocaleSync />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
        {ROUTES.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
        <Route path="*" element={<Layout><NotFound /></Layout>} />
      </Routes>
      </Suspense>
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
      <AppPromoNudge />
    </>
  )
}
