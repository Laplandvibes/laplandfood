import SEO from '../components/SEO';
import Lakisivu from '../components/Lakisivu';
import PrivacyContent from '../shared/Legal/PrivacyContent';
import { useLocale } from '../i18n/useLocale';

export default function PrivacyPolicy() {
  const { locale } = useLocale();
  return (
    <>
      <SEO titleKey="privacy.title" descriptionKey="privacy.description" path="/privacy" />
      <Lakisivu><PrivacyContent siteName="LaplandFood" lang={locale} /></Lakisivu>
    </>
  );
}
