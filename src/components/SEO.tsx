// Locale-aware SEO component.
// 2026-05-21: hreflang + og:locale extended to all 11 supported locales;
// JSON-LD inLanguage injection.

import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocale } from '../i18n/useLocale';
import { SUPPORTED_LOCALES, LOCALE_BCP47, localisedPath, type Locale } from '../i18n/config';

interface SEOProps {
  title?: string;
  description?: string;
  titleKey?: string;
  descriptionKey?: string;
  path?: string;
  canonical?: string;
  schema?: object;
  breadcrumbs?: Array<{ name: string; url: string }>;
  noindex?: boolean;
}

const BASE = 'https://laplandfood.com';
const SITE_NAME = 'LaplandFood';

const OG_LOCALE: Record<Locale, string> = {
  en: 'en_US', fi: 'fi_FI', de: 'de_DE', ja: 'ja_JP', es: 'es_ES',
  'pt-BR': 'pt_BR', 'zh-CN': 'zh_CN', ko: 'ko_KR', fr: 'fr_FR', it: 'it_IT', nl: 'nl_NL',
  sv: 'sv_SE',
};

function injectInLanguage(node: unknown, bcp47: string): unknown {
  if (Array.isArray(node)) return node.map((n) => injectInLanguage(n, bcp47));
  if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    if (o['@type'] && o.inLanguage === undefined) o.inLanguage = bcp47;
    if (Array.isArray(o['@graph'])) o['@graph'] = (o['@graph'] as unknown[]).map((n) => injectInLanguage(n, bcp47));
    return o;
  }
  return node;
}

/**
 * Rakenteisen datan sisäiset osoitteet samaan muotoon kuin kanoninen, hreflang ja sivukartta:
 * sivun OMA kieliversio ja loppukauttaviiva. Sivujen schema-oliot on kirjoitettu englannin
 * kauttaviivattomilla osoitteilla (`https://laplandfood.com/local-ingredients`), jolloin esim.
 * /fi/local-ingredients/ kertoi Googlelle osoitteekseen englanninkielisen sivun 308-ohjautuvan muodon.
 * Mitattu 12.11.2026 laplandchristmasista (sama pohja): 33 % Googlebotin sivupyynnöistä meni
 * kauttaviivattomiin osoitteisiin. Mittari: lv-ops `scripts/audit_jsonld_osoitteet.mjs`.
 *
 * - polullinen osoite → kieliversio + kauttaviiva (`/fi/local-ingredients/`)
 * - juuri → `https://laplandfood.com/`; murupolun `item` saa kielijuuren (`/fi/`)
 * - tiedostot (.svg, .jpg), ankkurit (#website) ja ulkoiset osoitteet jäävät ennalleen
 */
const INTERNAL_URL = /^https:\/\/laplandfood\.com((?:\/[A-Za-z0-9_-]+)*)\/?$/;
function localizeUrls(node: unknown, locale: Locale, key = ''): unknown {
  if (typeof node === 'string') {
    const m = INTERNAL_URL.exec(node);
    // Näkymätön tavuviiva kuuluu vain sivun tekstiin, ei hakukoneen tietoihin.
    if (!m) return node.replace(/[\u00ad\u2060]/g, '');
    const path = m[1] || '/';
    if (path === '/' && key !== 'item') return `${BASE}/`;
    return `${BASE}${localisedPath(path, locale)}`.replace(/\/?$/, '/');
  }
  if (Array.isArray(node)) return node.map((n) => localizeUrls(n, locale, key));
  if (node && typeof node === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node as Record<string, unknown>)) out[k] = localizeUrls(v, locale, k);
    return out;
  }
  return node;
}

export default function SEO({
  title,
  description,
  titleKey,
  descriptionKey,
  path,
  canonical,
  schema,
  breadcrumbs,
  noindex,
}: SEOProps): ReactNode {
  const { t } = useTranslation('pages');
  const { locale } = useLocale();

  const resolvedTitle = titleKey ? t(titleKey, { postProcess: [] }) : (title ?? '');
  const resolvedDesc = descriptionKey ? t(descriptionKey, { postProcess: [] }) : (description ?? '');

  // 🔴 Sanamerkkipääte " | LaplandFood" POISTETTU 22.9.2026. Vesa: *"miksi tämän
  // pitäisi olla siellä otsikossa, mitä se auttaa? minun mielestä turhaa toistoa
  // kun domainissa lukee se."* Hän on oikeassa kahdesta syystä, jotka molemmat
  // ovat mitattavissa: (1) Google näyttää sivuston nimen ja osoitteen JOKA
  // TULOKSESSA otsikon yläpuolella, joten pääte toistaa sen mikä jo lukee;
  // (2) hakutuloksen otsikkoon mahtuu noin 60 merkkiä, ja pääte söi niistä 15 —
  // eli neljänneksen siitä tilasta jossa myydään klikki.
  // 🔴 Pääte oli MUUTENKIN vain selaimessa: esirenderöijä lisää sen vain kun
  // reitillä on `appendSiteName`, eikä tämän sivuston routes.jsonissa ole sitä.
  // Indeksoija luki siis jo ennestään otsikon ilman päätettä, ja hydraatio
  // vaihtoi sen toiseksi — nyt molemmat ovat sama.
  const fullTitle = resolvedTitle;
  const p = path ?? canonical ?? '/';
  // Trailing-slash form matches the prerendered static HTML and sitemap.xml
  // (Cloudflare Pages serves /path/index.html at /path/ with 200; the no-slash
  // form 308-redirects).
  const enUrl = `${BASE}${p === '/' ? '/' : p}`.replace(/\/?$/, '/');
  const currentUrl = `${BASE}${localisedPath(p, locale)}`.replace(/\/?$/, '/');
  const bcp47 = LOCALE_BCP47[locale];

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          inLanguage: bcp47,
          itemListElement: breadcrumbs.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: b.name,
            item: localizeUrls(`${BASE}${b.url}`, locale, 'item'),
          })),
        }
      : null;

  const localizedSchema = schema ? localizeUrls(injectInLanguage(JSON.parse(JSON.stringify(schema)), bcp47), locale) : null;

  return (
    <>
      <title>{fullTitle}</title>
      <link rel="canonical" href={currentUrl} />
      {/* Short hreflang codes (en, fi, pt-BR, zh-CN, …) + trailing-slash hrefs:
          must match the prerenderer (_prerender_routes.mjs) and sitemap.xml. */}
      {SUPPORTED_LOCALES.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={`${BASE}${localisedPath(p, l)}`.replace(/\/?$/, '/')} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={enUrl} />
      <meta name="description" content={resolvedDesc} />
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDesc} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={OG_LOCALE[locale]} />
      {/* og:locale:alternate EI täällä (8.10.2026): esirenderöity HTML ei kirjoita sitä, ja Facebook lukee vain
          staattisen HTML:n, joten JS:n lisäämällä tagilla ei ollut lukijaa (gate:og-js "vain-js" joka sivulla). */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={resolvedDesc} />
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {localizedSchema !== null && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localizedSchema) }}
        />
      )}
    </>
  );
}

// Backward-compat shim — keeps old useSEO imports compiling during migration.
export function useSEO(_: SEOProps): void {
  /* no-op: pages should migrate to <SEO /> */
}
