import JobNetworkBanner from '../shared/JobNetworkBanner';
import SharedFooter from '../shared/Footer';
import { useTranslation } from 'react-i18next';
import { trackHubClick } from '../lib/analytics';
import { useLocale } from '../i18n/useLocale';

/** Verkoston yhteinen alaosa (shared/Footer). Tekstit tulevat siitä itsestään 12 kielellä, sivusto antaa vain omat linkkinsä. */
export default function Footer() {
  const { t } = useTranslation('nav');
  const { to } = useLocale();
  const linkit = [
    ['/local-ingredients', 'links.ingredients'],
    ['/berries', 'berries.allBerries'],
    ['/traditional-recipes', 'recipesMenu.all'],
    ['/modern-lapland', 'links.modern'],
    ['/foraging-guide', 'links.foraging'],
    ['/michelin-dining', 'links.michelin'],
    ['/food-tours', 'links.foodTours'],
    ['/about', 'links.about'],
  ] as const;
  return (
    <>
      <JobNetworkBanner siteId="laplandfood" />
      <SharedFooter
        pillarLinks={linkit.map(([p, n]) => ({ name: t(n), href: to(p) }))}
        onPillarClick={trackHubClick}
      />
    </>
  );
}
