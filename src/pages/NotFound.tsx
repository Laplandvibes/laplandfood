import { useTranslation } from 'react-i18next';
import SharedNotFound from '../shared/NotFound';
import { useLocale } from '../i18n/useLocale';

/** Verkoston yhteinen 404 vaalealla pohjalla. Linkit vievät sivuston kolmeen käytetyimpään osaan. */
export default function NotFound() {
  const { t } = useTranslation('nav');
  const { to, locale } = useLocale();
  return (
    <SharedNotFound
      landmark={false}
      lang={locale}
      siteName="LaplandFood"
      homeHref={to('/')}
      variant="light"
      className="pt-16"
      links={[
        { href: to('/traditional-recipes'), label: t('links.recipes') },
        { href: to('/local-ingredients'), label: t('links.ingredients') },
        { href: to('/food-tours'), label: t('links.foodTours') },
      ]}
    />
  );
}
