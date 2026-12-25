import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Menu, X } from 'lucide-react';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { useLocale } from '../i18n/useLocale';
import '../shared/uusiIlme/ylapalkki.css';
import './ylaosa.css';

/* Valkoinen yläpalkki ja sininen vasen pää (Hero 23.12.2026). Sanamerkki on virallinen tiedosto (Shared/brandi/sivustot/tummalle),
   leveys 1132 × 142, sama kirjainkoko kuin mallisivuston 1535 × 147 -merkillä. Koko puhelimella vapaan tilan mukaan (index.css). */
const SANAMERKKI_SUHDE = 4.6;
const WM_STYLE = { '--lv-wm-k': SANAMERKKI_SUHDE } as CSSProperties;

/** Marjat: ensin opas, sitten marjat kypsymisjärjestyksessä. */
export const MARJAT = [
  { to: '/berries', nimi: 'berries.allBerries' },
  { to: '/cloudberry', nimi: 'links.cloudberry' },
  { to: '/bilberry', nimi: 'berries.bilberry' },
  { to: '/lingonberry', nimi: 'berries.lingonberry' },
  { to: '/sea-buckthorn', nimi: 'berries.seaBuckthorn' },
] as const;
/** Reseptit: ensin perinnereseptit, sitten ruoat haetuimmasta alkaen. */
export const RESEPTIT = [
  { to: '/traditional-recipes', nimi: 'recipesMenu.all' },
  { to: '/lohikeitto', nimi: 'recipesMenu.lohikeitto' },
  { to: '/poronkaristys', nimi: 'recipesMenu.poronkaristys' },
  { to: '/leipajuusto', nimi: 'recipesMenu.leipajuusto' },
] as const;
const LINKIT = [
  { to: '/modern-lapland', nimi: 'links.modern' },
  { to: '/foraging-guide', nimi: 'links.foraging' },
  { to: '/michelin-dining', nimi: 'links.michelin' },
] as const;

type Rivi = { to: string; nimi: string };

/** Pudotusvalikko: avautuu napautuksella ja osoittimella, sulkeutuu Escillä, ulkopuolelta ja sivun vaihtuessa. */
function Pudotus({ nimi, nyt, children }: { nimi: string; nyt: boolean; children: ReactNode }) {
  const [auki, setAuki] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const ajastin = useRef<number | undefined>(undefined);
  const { pathname } = useLocation();
  useEffect(() => { setAuki(false); }, [pathname]);
  useEffect(() => {
    if (!auki) return;
    const nappain = (e: KeyboardEvent) => { if (e.key === 'Escape') setAuki(false); };
    const ulkona = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setAuki(false); };
    document.addEventListener('keydown', nappain);
    document.addEventListener('mousedown', ulkona);
    return () => { document.removeEventListener('keydown', nappain); document.removeEventListener('mousedown', ulkona); };
  }, [auki]);
  const pian = (v: boolean) => { window.clearTimeout(ajastin.current); ajastin.current = window.setTimeout(() => setAuki(v), 150); };
  return (
    <div ref={ref} className="relative" onMouseEnter={() => pian(true)} onMouseLeave={() => pian(false)}>
      <button
        type="button"
        aria-expanded={auki}
        aria-haspopup="true"
        onClick={() => { window.clearTimeout(ajastin.current); setAuki((v) => !v); }}
        className={`inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${nyt ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}
      >
        {nimi}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${auki ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {/* Aina sivulla, piilossa kiinni ollessa: hakukone ja linkkitarkistus näkevät linkit. */}
      <div hidden={!auki} className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl border border-[#B4C7DD] bg-white p-3 shadow-[0_24px_50px_-18px_rgba(0,47,108,0.45)]">
        {children}
      </div>
    </div>
  );
}

export default function Header() {
  const [vieritetty, setVieritetty] = useState(false);
  const [auki, setAuki] = useState(false);
  const { pathname } = useLocation();
  const { t } = useTranslation('nav');
  const { to, pathWithoutLocale, locale } = useLocale();
  const nyt = (p: string) => pathWithoutLocale.replace(/\/+$/, '') === p;
  const ryhmassa = (r: readonly Rivi[]) => r.some((x) => nyt(x.to));

  useEffect(() => {
    const kuuntele = () => setVieritetty(window.scrollY > 50);
    window.addEventListener('scroll', kuuntele, { passive: true });
    return () => window.removeEventListener('scroll', kuuntele);
  }, []);
  useEffect(() => { setAuki(false); }, [pathname]);
  // Valikko auki: tausta ei vieri, ja Esc sulkee.
  useEffect(() => {
    if (!auki) return;
    const ennen = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const nappain = (e: KeyboardEvent) => { if (e.key === 'Escape') setAuki(false); };
    document.addEventListener('keydown', nappain);
    return () => { document.body.style.overflow = ennen; document.removeEventListener('keydown', nappain); };
  }, [auki]);

  const linkki = (r: Rivi) => (
    <Link
      key={r.to}
      to={to(r.to)}
      aria-current={nyt(r.to) ? 'page' : undefined}
      className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition-colors ${nyt(r.to) ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}
    >
      {t(r.nimi)}
    </Link>
  );
  const paneelinLinkki = (r: Rivi) => (
    <Link key={r.to} to={to(r.to)} className={`flex min-h-11 items-center rounded-xl px-3 py-2 font-body text-[15px] font-semibold no-underline transition-colors hover:bg-[#EAF2FB] ${nyt(r.to) ? 'bg-[#EAF2FB] text-[#BE185D]' : 'text-[#0F172A]'}`}>
      {t(r.nimi)}
    </Link>
  );
  const laatikonRivi = (r: Rivi) => (
    <Link key={r.to} to={to(r.to)} className={`flex min-h-12 items-center border-l-[3px] pl-[13px] pr-4 py-2.5 font-body text-base font-semibold text-[#0F172A] no-underline ${nyt(r.to) ? 'border-[#DB2777] bg-[#EAF2FB]' : 'border-transparent'}`}>
      {t(r.nimi)}
    </Link>
  );
  const ryhmanNimi = 'mb-1 mt-4 px-4 font-body text-sm font-semibold text-[#475569]';

  return (
    <header className={`yp${vieritetty ? ' yp--vieritetty' : ''} fixed top-0 inset-x-0 z-50`}>
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 h-16">
        <div className="lv-navvasen flex items-center gap-2 sm:gap-5 min-w-0">
          <EcosystemMenu lang={locale} currentDomain="laplandfood.com" variant="light" />
          <div className="lv-wm-paikka">
            <Link
              to={to('/')}
              aria-label={t('ariaHome')}
              className="flex items-center shrink-0 xl:mr-2 min-h-11"
              style={{ textDecoration: 'none' }}
              onClick={() => { if (nyt('')) window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={WM_STYLE}>
                <img src="/brand/laplandfood-tummalle.svg" alt="" width={1132} height={142} style={{ width: `${SANAMERKKI_SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
                <span className="sr-only">#LAPLANDFOOD</span>
              </span>
            </Link>
          </div>
        </div>

        <nav aria-label={t('ariaMain')} className="hidden xl:flex items-center gap-0.5">
          {linkki({ to: '/local-ingredients', nimi: 'links.ingredients' })}
          <Pudotus nimi={t('links.berries')} nyt={ryhmassa(MARJAT)}>{MARJAT.map(paneelinLinkki)}</Pudotus>
          <Pudotus nimi={t('links.recipes')} nyt={ryhmassa(RESEPTIT)}>{RESEPTIT.map(paneelinLinkki)}</Pudotus>
          {LINKIT.map(linkki)}
          <div className="ml-1.5 mr-2"><LanguageSwitcher tone="light" /></div>
          <Link to={to('/food-tours')} className="px-5 py-2 text-sm font-semibold rounded-full transition-colors duration-200 hover:bg-[#BE185D] bg-[#DB2777] text-white whitespace-nowrap shrink-0 no-underline">
            {t('links.foodTours')}
          </Link>
        </nav>

        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitcher tone="light" />
          <button
            type="button"
            className="yp-nappi shrink-0 flex h-11 w-11 items-center justify-center rounded-full transition-colors"
            onClick={() => setAuki(!auki)}
            aria-label={auki ? t('closeMenu') : t('openMenu')}
            aria-expanded={auki}
          >
            {auki ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Puhelimen ja tabletin valikko on sivun rungossa, koska kiinteä palkki rajaisi sen 64 px:n korkuiseksi. */}
      {auki && createPortal(
        <>
          <button type="button" tabIndex={-1} aria-label={t('closeMenu')} onClick={() => setAuki(false)} className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] hidden bg-[#002F6C]/40 md:block" />
          <nav aria-label={t('ariaMain')} className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] yp-peite overflow-y-auto overscroll-contain pb-10 md:left-auto md:w-[400px] md:border-l md:border-[#B4C7DD]">
            <div className="grid grid-cols-2 gap-3 p-4 pb-1">
              <Link to={to('/local-ingredients')} className="flex min-h-14 items-center justify-center rounded-xl border border-[#9DB4D2] bg-white px-3 text-center font-body text-base font-bold leading-tight text-[#002F6C] no-underline">{t('links.ingredients')}</Link>
              <Link to={to('/food-tours')} className="flex min-h-14 items-center justify-center rounded-xl bg-[#DB2777] px-3 text-center font-body text-base font-bold leading-tight text-white no-underline">{t('links.foodTours')}</Link>
            </div>
            <p className={ryhmanNimi}>{t('links.recipes')}</p>
            {RESEPTIT.map(laatikonRivi)}
            <p className={ryhmanNimi}>{t('links.berries')}</p>
            {MARJAT.map(laatikonRivi)}
            <div className="mt-4 border-t border-[#DBE6F2] pt-2">
              {[...LINKIT, { to: '/about', nimi: 'links.about' }].map(laatikonRivi)}
            </div>
          </nav>
        </>,
        document.body,
      )}
    </header>
  );
}
