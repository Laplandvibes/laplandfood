import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AffiliateCTA from '../components/AffiliateCTA';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto } from '../components/Sivuosat';
import { Nuoli, Osio, OsionOtsikko, Vali, otsikoksi, valimerkki } from '../components/evOsat';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import StarMap from '../components/StarMap';
import { useLocale } from '../i18n/useLocale';

/**
 * Suomen tähtiravintolat 2026 ja kolme Lapin ravintolaa. Tähdet ja vuodet ovat Michelinin listasta (julkaistu 1.6.2026),
 * aukioloajat ravintoloiden sivuilta ja arviot Googlesta, ja päivät ovat sivulla. Ravintoloiden kuvia ei ole, koska omaa tai
 * lisensoitua kuvaa niistä ei ole (Vesa 17.9.2026: tekoälykuva oikeasta ravintolasta on väärä väite).
 */
interface Tahtiravintola { name: string; city: string; stars: string; angle: string }
interface Lapinravintola { name: string; city: string; address: string; angle: string; order: string; hours: string; booking: string; rating: string; ratingCount: string }
interface Kartta { legendStars: string; caption: string; aria: string }

const TUNNUKSET = ['rovaniemi', 'inari', 'arctic_treehouse'];
const MICHELIN = 'https://guide.michelin.com/fi/en/restaurants';
const TAHTIKAUPUNKI = ['helsinki', 'helsinki', 'helsinki', 'helsinki', 'helsinki', 'helsinki', 'turku', 'porvoo'];
const LAPIN_KAUPUNKI = ['rovaniemi', 'inari', 'rovaniemi'];

function nastat(rivit: { city: string }[], kaupungit: string[]) {
  const ulos: { slug: string; label: string; count: number }[] = [];
  rivit.forEach((r, i) => {
    const slug = kaupungit[i];
    const vanha = ulos.find((p) => p.slug === slug);
    if (vanha) vanha.count += 1;
    else if (slug) ulos.push({ slug, label: r.city, count: 1 });
  });
  return ulos;
}

/** Aukioloajan jokainen jakso omalle rivilleen (SAANNOT 114). Päivämäärän piste (21.3.) ei katkaise riviä. */
function jaksot(s: string): string[] {
  const osat: string[] = [];
  let alku = 0;
  for (const m of s.matchAll(/[.。]\s*/g)) {
    const loppu = m.index + m[0].length;
    const jalkeen = s.slice(loppu);
    const paivays = /\d\.(?:[1-9]|1[0-2])\.$/.test(s.slice(0, m.index + 1));
    const uusi = /^(?:\d{1,2}[.–/-]|\d{1,2}\s|\d{1,2}월|[A-ZÅÄÖÉÀ가-힣])/.test(jalkeen);
    if (!jalkeen || m[0][0] === '。' || (m[0].length > 1 && !paivays && uusi)) {
      osat.push(s.slice(alku, loppu).trim());
      alku = loppu;
    }
  }
  if (alku < s.length) osat.push(s.slice(alku).trim());
  return osat;
}

export default function MichelinDining() {
  const { t } = useTranslation('pages');
  const { to, locale } = useLocale();
  const k = 'michelinDining';
  const tahdet = (t(`${k}.michelin.rooms`, { returnObjects: true }) as Tahtiravintola[]) || [];
  const lappi = (t(`${k}.lapland.rooms`, { returnObjects: true }) as Lapinravintola[]) || [];
  const neuvot = (t(`${k}.before.items`, { returnObjects: true }) as { label: string; body: string }[]) || [];
  const kartta = (t(`${k}.michelin.map`, { returnObjects: true }) as Kartta) || ({} as Kartta);
  const n = (x: string) => t(`${k}.lapland.labels.${x}`);
  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path="/michelin-dining" />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva="hero-michelin-kuusamo"
          kohta="50% 58%"
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: '#michelin' }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: '#lapland' }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'michelin', nimi: kartta.legendStars },
            { osio: 'lapland', nimi: t(`${k}.lapland.kicker`) },
            { osio: 'before', nimi: t(`${k}.before.headline`) },
            { osio: 'stay', nimi: t(`${k}.stayNear.headline`) },
          ]} />
        </Osio>

        <Osio id="michelin">
          <OsionOtsikko otsikko={t(`${k}.michelin.headline`)} johdanto={t(`${k}.michelin.lead`)} />
          <div className="fd-paneeli">
            <div className="fd-tahtialue">
              <ul className="fd-tahdet">
                {tahdet.map((r) => {
                  const merkit = (r.stars.match(/★/g) || []).join('');
                  return (
                    <li key={r.name}>
                      <span className="fd-tahti" role="img" aria-label={t(`${k}.michelin.labels.${merkit.length > 1 ? 'twoStars' : 'oneStar'}`)}>{merkit}</span>
                      <div>
                        <h3>{r.name} <span>{r.city}</span></h3>
                        <p>{r.angle}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <StarMap
                stars={nastat(tahdet, TAHTIKAUPUNKI)}
                rooms={nastat(lappi, LAPIN_KAUPUNKI)}
                legendStars={kartta.legendStars}
                legendRooms={t(`${k}.lapland.kicker`)}
                caption={kartta.caption}
                ariaLabel={kartta.aria}
                distance="800 km"
              />
            </div>
          </div>
          <div className="fd-paneeli fd-lisarivi"><h3>{t(`${k}.michelin.bibLabel`)}</h3><p>{t(`${k}.michelin.bibBody`)}</p></div>
          <div className="fd-paneeli fd-lisarivi"><h3>{t(`${k}.michelin.north.label`)}</h3><p>{t(`${k}.michelin.north.body`)}</p></div>
          <p className="fd-alahuomio">{t(`${k}.michelin.note`)}</p>
          <div className="fd-napit">
            <AffiliateCTA partner="hotels" sid="michelin_helsinki" destination="Helsinki, Finland" className="ev-nappi ev-nappi--teko">{t(`${k}.michelin.ctaHotels`)}<Nuoli suunta="ulos" /></AffiliateCTA>
            <a href={MICHELIN} target="_blank" rel="noopener" className="ev-nappi ev-nappi--toinen">{t(`${k}.michelin.linkLabel`)}<Nuoli suunta="ulos" /></a>
          </div>
        </Osio>

        <Osio id="lapland">
          <OsionOtsikko otsikko={t(`${k}.lapland.headline`)} johdanto={t(`${k}.lapland.lead`)} />
          <div className="fd-paikat">
            {lappi.map((r, i) => (
              <article key={r.name} id={`lapland-room-${i}`} className="fd-paneeli fd-paikka">
                <header>
                  <div><h3>{r.name}</h3><p>{r.address}</p></div>
                  {r.rating && <p className="fd-arvio"><b><i aria-hidden="true">★</i>{r.rating}</b><span>{n('rating')}</span><span>{r.ratingCount}</span></p>}
                </header>
                <p>{r.angle}</p>
                <dl>
                  <div><dt>{n('order')}</dt><dd>{r.order}</dd></div>
                  <div><dt>{n('hours')}</dt><dd>{jaksot(r.hours).map((x) => <span key={x}>{x}</span>)}</dd></div>
                  <div><dt>{n('booking')}</dt><dd>{r.booking}</dd></div>
                </dl>
                <AffiliateCTA partner="hotels" sid={`lapland_room_${TUNNUKSET[i]}`} destination={`${r.city}, Finland`} className="ev-nappi ev-nappi--toinen">
                  {t(`${k}.stayNear.${r.city === 'Inari' || LAPIN_KAUPUNKI[i] === 'inari' ? 'ctaInari' : 'ctaRovaniemi'}`)}<Nuoli suunta="ulos" />
                </AffiliateCTA>
              </article>
            ))}
          </div>
          <p className="fd-alahuomio">{t(`${k}.lapland.booking`)}</p>
        </Osio>

        <Osio id="before">
          <OsionOtsikko otsikko={t(`${k}.before.headline`)} johdanto={t(`${k}.before.lead`)} />
          <div className="fd-paneeli"><ul className="fd-lista fd-lista--kaksi">{neuvot.map((x) => <li key={x.label}><h3>{x.label}</h3><p>{x.body}</p></li>)}</ul></div>
        </Osio>

        <Osio id="stay">
          <div className="fd-paneeli fd-kutsu">
            <h2 className="ev-h2">{otsikoksi(t(`${k}.stayNear.headline`))}</h2>
            <div className="fd-teksti">
              <p>{t(`${k}.stayNear.lead`)}</p>
              <p>{t(`${k}.stayNear.tourPrefix`)}<Vali /><Link to={to('/food-tours')} className="fd-linkki">{t(`${k}.stayNear.tourLabel`)}</Link>{valimerkki(locale, '.')}</p>
            </div>
            <div className="fd-napit">
              <AffiliateCTA partner="hotels" sid="michelin_stay_rovaniemi" destination="Rovaniemi, Finland" className="ev-nappi ev-nappi--teko">{t(`${k}.stayNear.ctaRovaniemi`)}<Nuoli suunta="ulos" /></AffiliateCTA>
              <AffiliateCTA partner="hotels" sid="michelin_stay_inari" destination="Inari, Finland" className="ev-nappi ev-nappi--toinen">{t(`${k}.stayNear.ctaInari`)}<Nuoli suunta="ulos" /></AffiliateCTA>
            </div>
          </div>
          <p className="fd-alahuomio">{t(`${k}.sources`)}</p>
        </Osio>
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-michelin-kuusamo']} />
      <NewsletterSection />
    </>
  );
}
