import SEO from '../components/SEO';
import Lakisivu from '../components/Lakisivu';
import CookieContent from '../shared/Legal/CookieContent';
import { useLocale } from '../i18n/useLocale';

export default function CookiePolicy() {
  const { locale } = useLocale();
  return (
    <>
      <SEO titleKey="cookie.title" descriptionKey="cookie.description" path="/cookie-policy" />
      <Lakisivu><CookieContent siteId="laplandfood" siteName="LaplandFood" lang={locale} /></Lakisivu>
    </>
  );
}
