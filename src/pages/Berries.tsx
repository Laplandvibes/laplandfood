import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, Jatka, Lyhyesti } from '../components/Sivuosat';
import { Nuoli, Osio, OsionOtsikko } from '../components/evOsat';
import { Marjakalenteri } from '../components/Kausi';
import Kuva, { kuvaOsoite } from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import type { KuvaNimi } from '../data/kuvat';
import { JULKAISIJA, MUOKATTU, kuvanOsoite, sivunOsoite } from '../data/julkaisija';
import { useLocale } from '../i18n/useLocale';

/** Neljä marjaa samassa järjestyksessä kuin `berries.guides.cards`. Kuvan teksti kertoo juuri tästä kuvasta. */
export const MARJAKORTIT: readonly { polku: string; kuva: KuvaNimi; alt: string; avain: 'cloudberry' | 'bilberry' | 'lingonberry' | 'seaBuckthorn' }[] = [
  { polku: '/cloudberry', kuva: 'forage-cloudberry', alt: 'berries.guides.cards.0.imageAlt', avain: 'cloudberry' },
  { polku: '/bilberry', kuva: 'hero-bilberry-salla', alt: 'berries.guides.cards.1.imageAlt', avain: 'bilberry' },
  { polku: '/lingonberry', kuva: 'hero-lingonberry-kemijarvi', alt: 'lingonberry.hero.imageAlt', avain: 'lingonberry' },
  { polku: '/sea-buckthorn', kuva: 'sea-buckthorn-oulu-1200', alt: 'seaBuckthorn.versus.imageAlt', avain: 'seaBuckthorn' },
];
interface Kortti { name: string; latin: string; season: string; body: string; cta: string }
interface Muu { name: string; latin: string; when: string; body: string }

/** Marjakortit: kuva, nimi ja kypsä aika. Etusivu käyttää samoja kortteja. */
export function Marjakortit({ lyhyt = false }: { lyhyt?: boolean }) {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  const kortit = (t('berries.guides.cards', { returnObjects: true }) as Kortti[]) || [];
  return (
    <div className="ev-kortit ev-kortit--parit">
      {kortit.map((k, i) => (
        <Link key={k.latin} to={to(MARJAKORTIT[i].polku)} className="ev-kortti">
          <div className="ev-kortti-kuva"><Kuva nimi={MARJAKORTIT[i].kuva} alt={t(MARJAKORTIT[i].alt)} sizes="(min-width: 1024px) 355px, 50vw" /></div>
          <div className="ev-kortti-sisus">
            <h3>{k.name}</h3>
            {!lyhyt && <p className="fd-latina" lang="la">{k.latin}</p>}
            <p className="fd-kortin-aika">{k.season}</p>
            <p className={lyhyt ? 'fd-vain-leveana' : undefined}>{k.body}</p>
            <span className="ev-linkki">{k.cta}<Nuoli /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function Berries() {
  const { t } = useTranslation('pages');
  const { t: tn } = useTranslation('nav');
  const { to } = useLocale();
  const kortit = (t('berries.guides.cards', { returnObjects: true }) as Kortti[]) || [];
  const kuukaudet = (t('berries.calendar.items', { returnObjects: true }) as { period: string; title: string; body: string }[]) || [];
  const muut = (t('berries.other.items', { returnObjects: true }) as Muu[]) || [];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: t('berries.title'),
        description: t('berries.description'),
        url: sivunOsoite(to('/berries')),
        publisher: JULKAISIJA,
        datePublished: '2026-09-14T00:00:00+03:00',
        dateModified: MUOKATTU,
        image: kuvanOsoite(kuvaOsoite('hero-ingredients', 1200)),
      },
      {
        '@type': 'ItemList',
        name: t('berries.guides.headline'),
        itemListElement: kortit.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: sivunOsoite(to(MARJAKORTIT[i].polku)) })),
      },
    ],
  };
  return (
    <>
      <SEO titleKey="berries.title" descriptionKey="berries.description" path="/berries" schema={schema} />
      <div className="fd-sivu">
        <PageHero
          avain="berries"
          kuva="hero-ingredients"
          pinkki={{ teksti: t('berries.hero.primaryCta'), href: to('/foraging-guide') }}
          toinen={{ teksti: t('berries.hero.secondaryCta'), href: to('/local-ingredients') }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'guides', nimi: t('berries.guides.headline') },
            { osio: 'calendar', nimi: t('berries.calendar.kicker') },
            { osio: 'other-berries', nimi: t('berries.other.kicker') },
          ]} />
        </Osio>

        <Osio id="guides">
          <OsionOtsikko otsikko={t('berries.guides.headline')} johdanto={t('berries.guides.lead')} />
          <Marjakortit />
        </Osio>

        <Osio><Lyhyesti avain="berries" /></Osio>

        <Osio id="calendar">
          <OsionOtsikko otsikko={t('berries.calendar.headline')} />
          <div className="fd-paneeli">
            <Marjakalenteri marjat={kortit.map((k, i) => ({ avain: MARJAKORTIT[i].avain, nimi: k.name, aika: k.season, sivu: MARJAKORTIT[i].polku }))} />
            <ul className="fd-lista fd-lista--kaksi fd-kalenterin-alla">
              {kuukaudet.map((x) => <li key={x.period}><h3>{x.title}</h3><p>{x.body}</p></li>)}
            </ul>
          </div>
        </Osio>

        <Osio id="other-berries">
          <OsionOtsikko otsikko={t('berries.other.headline')} johdanto={t('berries.other.lead')} />
          <div className="fd-paneeli">
            <ul className="fd-lista fd-lista--kaksi">
              {muut.map((m) => (
                <li key={m.latin}>
                  <h3>{m.name} <em lang="la">{m.latin}</em></h3>
                  <p className="fd-aika">{m.when}</p>
                  <p>{m.body}</p>
                </li>
              ))}
            </ul>
            <p className="fd-luvut-alla fd-pieni">{t('berries.other.note')}</p>
          </div>
        </Osio>

        <SuomikauppaPicks variant="berries" />
        <Jatka avain="berries" kohteet={[{ sivu: '/foraging-guide' }, { sivu: '/traditional-recipes#recipe-3' }, { hotellit: 'Rovaniemi, Finland', sid: 'berries_stay_rovaniemi' }]} />
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-ingredients', ...MARJAKORTIT.map((m) => (m.avain === 'lingonberry' ? { kuva: m.kuva, teksti: `${tn('berries.lingonberry')}, Kemijärvi 2026` } : m.avain === 'bilberry' ? { kuva: m.kuva, teksti: `${tn('berries.bilberry')}, Salla 2026` } : m.kuva))]} />
      <NewsletterSection />
    </>
  );
}
