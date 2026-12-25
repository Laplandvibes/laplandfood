import SEO from '../components/SEO';
import Lakisivu from '../components/Lakisivu';
import TermsContent from '../shared/Legal/TermsContent';
import { useLocale } from '../i18n/useLocale';

export default function Terms() {
  const { locale } = useLocale();
  return (
    <>
      <SEO titleKey="terms.title" descriptionKey="terms.description" path="/terms" />
      <Lakisivu><TermsContent siteName="LaplandFood" siteUrl="laplandfood.com" lang={locale} /></Lakisivu>
    </>
  );
}
