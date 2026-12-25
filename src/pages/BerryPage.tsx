import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, Jatka, KuvaJaTeksti, Luvut, Lyhyesti, Vaiheet } from '../components/Sivuosat';
import { Muotoiltu, Nuoli, Osio, OsionOtsikko, otsikoksi } from '../components/evOsat';
import Kausi, { MARJAKAUSI } from '../components/Kausi';
import Kuva, { kuvaOsoite } from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import type { KuvaNimi } from '../data/kuvat';
import { JULKAISIJA, MUOKATTU, kuvanOsoite, sivunOsoite } from '../data/julkaisija';
import { gygDeepLink } from '../lib/gyg';
import { useLocale } from '../i18n/useLocale';

/**
 * Marjasivut: sama rakenne kaikilla neljällä. Tietokortti kertoo, missä marja kasvaa, milloin se poimitaan, miltä se näyttää,
 * mihin se sekoittuu (tai mitä pitää varoa) ja mitä siitä tehdään. Sitten kausi, maku, oikeudet, vertailu, tuotteet, hinta ja paikat.
 * Lajikuvat on tarkistettu: kuvassa on juuri se marja, josta sivu kertoo (src/data/photoCredits.ts).
 */
export interface BerryConfig {
  key: 'cloudberry' | 'bilberry' | 'lingonberry' | 'seaBuckthorn';
  path: string;
  /** Marjan järjestysnumero marjaoppaassa (`berries.guides.cards`). */
  kortti: number;
  hero: { kuva: KuvaNimi; kohta?: string };
  /** Tietokortin rivit pages.jsonin avaimina. `vara`: sekoittuva laji tai turvallisuus. */
  tieto: { missa: string; miltaNayttaa: string; vara: string; sekoittuu: boolean };
  maku: { kuva: KuvaNimi; alt?: string; teksti?: string };
  /** Vertailuosio: `versus` (tunnus #versus) tai hillalla `whyWild` (tunnus #why-wild). */
  vertailu: { avain: 'versus' | 'whyWild'; osio: string; kuva?: KuvaNimi; teksti?: string };
  tuotteet: readonly (KuvaNimi | null)[];
  gyg?: { path: string; sid: string };
  stay: { destination: string; sid: string };
  toinenSivu: string;
  kauppa: 'berries' | 'cloudberry';
  about: string;
  datePublished: string;
}

interface Kohta { title: string; body: string; period?: string; imageAlt?: string }

export default function BerryPage({ cfg }: { cfg: BerryConfig }) {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const { to, locale } = useLocale();
  const k = cfg.key;
  const lista = <T,>(avain: string) => (t(avain, { returnObjects: true }) as T[]) || [];
  const v = cfg.vertailu.avain;
  const vaiheet = lista<Kohta>(`${k}.season.phases`);
  const tuotteet = lista<Kohta>(`${k}.products.items`);
  const tavat = lista<Kohta>(`${k}.where.ways`);
  const luvut = lista<{ value: string; label: string }>(`${k}.price.facts`);
  const nimi = t(`berries.guides.cards.${cfg.kortti}.name`);
  const aika = t(`berries.guides.cards.${cfg.kortti}.season`);
  const kuvalla = tuotteet.map((p, i) => ({ p, kuva: cfg.tuotteet[i] })).filter((x) => x.kuva);
  const ilman = tuotteet.filter((_, i) => !cfg.tuotteet[i]);
  // Hillan kolmas kortti on lämmin leipäjuusto lakkahillolla: sivuston oma resepti.
  const juusto = k === 'cloudberry';
  const kaksi = kuvalla.length + (juusto ? 1 : 0) === 2;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: t(`${k}.title`),
    description: t(`${k}.description`),
    about: cfg.about,
    publisher: JULKAISIJA,
    author: JULKAISIJA,
    datePublished: cfg.datePublished,
    dateModified: MUOKATTU,
    image: kuvanOsoite(kuvaOsoite(cfg.hero.kuva, 1200)),
    mainEntityOfPage: { '@type': 'WebPage', '@id': sivunOsoite(to(cfg.path)) },
  };

  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path={cfg.path} schema={schema} />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva={cfg.hero.kuva}
          kohta={cfg.hero.kohta}
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: to('/foraging-guide') }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to(cfg.toinenSivu) }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'season', nimi: t(`${k}.season.kicker`) },
            { osio: 'taste', nimi: t(`${k}.taste.kicker`) },
            { osio: 'right-to-pick', nimi: t(`${k}.rights.kicker`) },
            { osio: cfg.vertailu.osio, nimi: t(`${k}.${v}.kicker`) },
            { osio: 'products', nimi: t(`${k}.products.kicker`) },
            { osio: 'price', nimi: t(`${k}.price.kicker`) },
            { osio: 'where-to-taste', nimi: t(`${k}.where.kicker`) },
          ]} />
        </Osio>

        {/* Tietokortti: sama viiden rivin järjestys kaikilla marjoilla. */}
        <Osio luokka="fd-alkuosio" nimi={nimi}>
          <div className="fd-paneeli fd-tieto">
            <dl>
              <div><dt>{t('foragingGuide.labels.where')}</dt><dd>{t(cfg.tieto.missa)}</dd></div>
              <div><dt>{t('foragingGuide.labels.when')}</dt><dd>{aika}<Kausi jakso={MARJAKAUSI[k]} nimi={`${nimi}, ${aika}`} /></dd></div>
              <div><dt>{t('foragingGuide.labels.identify')}</dt><dd>{t(cfg.tieto.miltaNayttaa)}</dd></div>
              <div className="fd-tieto-vara"><dt>{cfg.tieto.sekoittuu ? tc('ui.confused') : t('foragingGuide.labels.safety')}</dt><dd>{t(cfg.tieto.vara)}</dd></div>
              <div>
                <dt>{t(`${k}.products.kicker`)}</dt>
                <dd className="fd-tieto-rivi">{tuotteet.map((p) => <a key={p.title} href="#products" className="fd-linkki">{otsikoksi(p.title)}</a>)}</dd>
              </div>
            </dl>
          </div>
        </Osio>

        <Osio><Lyhyesti avain={k} /></Osio>

        <Osio id="season">
          <OsionOtsikko otsikko={t(`${k}.season.headline`)} johdanto={t(`${k}.season.lead`)} />
          <div className="fd-paneeli"><Vaiheet vaiheet={vaiheet.map((x) => ({ aika: x.period, otsikko: x.title, teksti: x.body }))} /></div>
        </Osio>

        <KuvaJaTeksti id="taste" otsikko={t(`${k}.taste.headline`)} kuva={cfg.maku.kuva} alt={t(cfg.maku.alt ?? `${k}.taste.imageAlt`)}>
          <p className="fd-nosto"><Muotoiltu avain={`${k}.taste.answer`} /></p>
          <p><Muotoiltu avain={`${k}.taste.p2`} /></p>
          <p><Muotoiltu avain={`${k}.taste.p3`} /></p>
        </KuvaJaTeksti>

        <Osio id="right-to-pick">
          <OsionOtsikko otsikko={t(`${k}.rights.headline`)} />
          <div className="fd-paneeli">
            <div className="fd-teksti fd-teksti--kaksi">
              <p><Muotoiltu avain={`${k}.rights.p1`} /></p>
              <p><Muotoiltu avain={`${k}.rights.p2`} /></p>
            </div>
            <div className="fd-napit">
              <Link to={`${to('/foraging-guide')}#rights`} className="ev-nappi">{t(`${k}.rights.ctaPrimary`)}<Nuoli /></Link>
              <Link to={`${to('/traditional-recipes')}#recipe-3`} className="ev-nappi ev-nappi--toinen">{t(`${k}.rights.ctaSecondary`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>

        <KuvaJaTeksti id={cfg.vertailu.osio} otsikko={t(`${k}.${v}.headline`)} kuva={cfg.vertailu.kuva} alt={cfg.vertailu.kuva ? t(`${k}.${v}.imageAlt`) : undefined} toisin>
          <p><Muotoiltu avain={`${k}.${v}.p1`} /></p>
          <p><Muotoiltu avain={`${k}.${v}.p2`} /></p>
          <p><Muotoiltu avain={`${k}.${v}.p3`} /></p>
          <p><Muotoiltu avain={`${k}.${v}.p4`} /></p>
        </KuvaJaTeksti>

        <Osio id="products">
          <OsionOtsikko otsikko={t(`${k}.products.headline`)} johdanto={t(`${k}.products.lead`)} />
          <div className={`ev-kortit ev-kortit--rivit${kaksi ? ' ev-kortit--2' : ' ev-kortit--3'}`}>
            {kuvalla.map(({ p, kuva }) => (
              <article key={p.title} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi={kuva!} alt={p.imageAlt ?? p.title} sizes={kaksi ? '(min-width: 1536px) 726px, (min-width: 640px) 48vw, 118px' : '(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px'} /></div>
                <div className="ev-kortti-sisus"><h3>{otsikoksi(p.title)}</h3><p>{p.body}</p></div>
              </article>
            ))}
            {juusto && (
              <Link to={`${to('/leipajuusto')}#recipe`} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva nimi="hero-leipajuusto-cloudberry" alt={t('leipajuusto.recipes.items.0.imageAlt')} sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 118px" /></div>
                <div className="ev-kortti-sisus">
                  <h3>{otsikoksi(t('leipajuusto.recipes.items.0.name'))}</h3>
                  <p>{t('leipajuusto.recipes.items.0.description')}</p>
                  <span className="ev-linkki">{t('leipajuusto.hero.primaryCta')}<Nuoli /></span>
                </div>
              </Link>
            )}
          </div>
          {ilman.map((p) => (
            <div key={p.title} className="fd-paneeli fd-lisarivi"><h3>{otsikoksi(p.title)}</h3><p>{p.body}</p></div>
          ))}
        </Osio>

        <Osio id="price">
          <OsionOtsikko otsikko={t(`${k}.price.headline`)} johdanto={t(`${k}.price.lead`)} />
          <div className="fd-paneeli">
            <Luvut luvut={luvut} />
            <p className="fd-luvut-alla">{t(`${k}.price.p2`)}</p>
          </div>
        </Osio>

        <Osio id="where-to-taste">
          <OsionOtsikko otsikko={t(`${k}.where.headline`)} johdanto={t(`${k}.where.lead`)} />
          <div className="fd-paneeli">
            <Vaiheet vaiheet={tavat.map((x) => ({ otsikko: x.title, teksti: x.body }))} />
            <div className="fd-napit">
              {cfg.gyg && <a href={gygDeepLink(cfg.gyg.path, cfg.gyg.sid, locale)} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--teko">{t(`${k}.where.gygCta`)}<Nuoli suunta="ulos" /></a>}
              <Link to={`${to('/michelin-dining')}#lapland`} className="ev-nappi ev-nappi--toinen">{t(`${k}.where.diningCta`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>

        <SuomikauppaPicks variant={cfg.kauppa} />

        <Jatka avain={k} kohteet={[
          { sivu: '/foraging-guide' },
          k === 'cloudberry' ? { sivu: '/traditional-recipes#recipe-3' } : { sivu: '/berries' },
          { hotellit: cfg.stay.destination, sid: cfg.stay.sid },
        ]} />
      </div>
      <KuvienTekijat
        kumppanit
        kuvat={[
          cfg.hero.kuva,
          cfg.maku.teksti ? { kuva: cfg.maku.kuva, teksti: t(cfg.maku.teksti) } : cfg.maku.kuva,
          cfg.vertailu.kuva && (cfg.vertailu.teksti ? { kuva: cfg.vertailu.kuva, teksti: t(cfg.vertailu.teksti) } : cfg.vertailu.kuva),
          ...cfg.tuotteet,
          juusto && 'hero-leipajuusto-cloudberry',
        ]}
      />
      <NewsletterSection />
    </>
  );
}
