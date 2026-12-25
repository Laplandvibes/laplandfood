import { useTranslation } from 'react-i18next';
import Breadcrumbs, { type BcLang } from '../shared/Breadcrumbs';
import { useLocale } from '../i18n/useLocale';

/** Murupolun nimi on sama kuin valikossa, jotta lukija tunnistaa sivun. */
const NIMI: Record<string, string> = {
  '/local-ingredients': 'links.ingredients',
  '/berries': 'berries.allBerries',
  '/cloudberry': 'links.cloudberry',
  '/bilberry': 'berries.bilberry',
  '/lingonberry': 'berries.lingonberry',
  '/sea-buckthorn': 'berries.seaBuckthorn',
  '/traditional-recipes': 'recipesMenu.all',
  '/lohikeitto': 'recipesMenu.lohikeitto',
  '/poronkaristys': 'recipesMenu.poronkaristys',
  '/leipajuusto': 'recipesMenu.leipajuusto',
  '/modern-lapland': 'links.modern',
  '/foraging-guide': 'links.foraging',
  '/michelin-dining': 'links.michelin',
  '/food-tours': 'links.foodTours',
  '/about': 'links.about',
};

export default function PageBreadcrumb() {
  const { t } = useTranslation('nav');
  const { to, pathWithoutLocale, locale } = useLocale();
  const avain = NIMI[pathWithoutLocale.replace(/\/+$/, '')];
  if (!avain) return null;
  return (
    <div className="fd-murut">
      <Breadcrumbs lang={locale as BcLang} to={to} currentLabel={t(avain)} className="" containerClassName="" />
    </div>
  );
}
