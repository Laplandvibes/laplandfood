import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, Jatka, KuvaJaTeksti, Lyhyesti } from '../components/Sivuosat';
import { Muotoiltu, Nuoli, Osio, OsionOtsikko, Vali, otsikoksi } from '../components/evOsat';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

interface RaakaAine { name: string; season: string; description: string; nutritional: string; uses: string }

/** Sama järjestys kuin `localIngredients.ingredients`. */
const KUVA: readonly KuvaNimi[] = ['ingredient-reindeer', 'ingredient-berries', 'ingredient-mushrooms', 'ingredient-fish', 'ingredient-herbs', 'ingredient-cloudberries'];
const LINKKI = ['#reindeer', '/berries', '/foraging-guide#forage-3', '#fish', '/foraging-guide#forage-4', '/cloudberry'];

/** Videon ensimmäinen katselu merkitään kerran (Umami, ei evästettä). */
let videoLaskettu = false;
function laskeVideo() {
  if (videoLaskettu) return;
  videoLaskettu = true;
  try { (window as unknown as { umami?: { track: (e: string, d?: object) => void } }).umami?.track('video_play', { video: 'fish-tasting' }); } catch { /* mittaus ei estä katselua */ }
}

export default function LocalIngredients() {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  const k = 'localIngredients';
  const aineet = (t(`${k}.ingredients`, { returnObjects: true }) as RaakaAine[]) || [];
  const vali = (osa: string) => (t(`${k}.${osa}.subheads`, { returnObjects: true }) as string[]) || [];
  const poro = vali('reindeerDeep');
  const hilla = vali('cloudberryDeep');
  const kala = vali('fishDeep');
  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path="/local-ingredients" />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva="hero-ingredients-sienikeitto"
          kohta="46% 50%"
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: to('/foraging-guide') }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to('/traditional-recipes') }}
        />
        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'ingredients', nimi: t('nav:links.ingredients') },
            { osio: 'reindeer', nimi: t(`${k}.reindeerDeep.kicker`) },
            { osio: 'cloudberry', nimi: t(`${k}.cloudberryDeep.kicker`) },
            { osio: 'fish', nimi: t(`${k}.fishDeep.kicker`) },
            { osio: 'video', nimi: t(`${k}.fishVideo.kicker`) },
            { osio: 'rights', nimi: t(`${k}.everymansRight.kicker`) },
          ]} />
        </Osio>

        <Osio id="ingredients"><Lyhyesti avain={k} />
          <div className="ev-kortit ev-kortit--3 fd-aineet">
            {aineet.map((a, i) => {
              const l = LINKKI[i];
              return (
                <article key={a.name} id={`ingredient-${i}`} className="ev-kortti">
                  <div className="ev-kortti-kuva"><Kuva nimi={KUVA[i]} alt={a.name} sizes="(min-width: 1024px) 478px, (min-width: 640px) 46vw, 100vw" /></div>
                  <div className="ev-kortti-sisus">
                    <h3>{l.startsWith('#') ? <a href={l}>{a.name}</a> : <Link to={to(l)}>{a.name}</Link>}</h3>
                    <p className="fd-kortin-aika">{a.season}</p>
                    <p>{a.description}</p>
                    <dl className="fd-kortin-tiedot">
                      <div><dt>{t(`${k}.labels.nutrition`).replace(/[:：]\s*$/, '')}</dt><dd>{a.nutritional}</dd></div>
                      <div><dt>{t(`${k}.labels.usedIn`).replace(/[:：]\s*$/, '')}</dt><dd>{a.uses}</dd></div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        </Osio>

        <KuvaJaTeksti id="reindeer" otsikko={t(`${k}.reindeerDeep.headline`)} kuva="lead-reindeer" alt={t(`${k}.reindeerDeep.imageAlt`)}>
          <p><Muotoiltu avain={`${k}.reindeerDeep.p1`} /></p>
          <h3>{poro[0]}</h3>
          <p><Muotoiltu avain={`${k}.reindeerDeep.p2`} /></p>
          <h3>{poro[1]}</h3>
          <p><Muotoiltu avain={`${k}.reindeerDeep.p3`} /></p>
        </KuvaJaTeksti>
        <Osio luokka="fd-alkuosio" id="reindeer-taste">
          <div className="fd-paneeli fd-saat">
            <div className="fd-teksti">
              <h3>{t(`${k}.reindeerDeep.tasteQ`)}</h3>
              <p><Muotoiltu avain={`${k}.reindeerDeep.tasteA1`} /></p>
              <p>{t(`${k}.reindeerDeep.tasteA2`)} <Link to={to('/poronkaristys')} className="fd-linkki">{t('nav:recipesMenu.poronkaristys')}</Link></p>
            </div>
            <div className="fd-teksti">
              <h3>{poro[2]}</h3>
              <p><Muotoiltu avain={`${k}.reindeerDeep.p4`} /></p>
              <h3>{poro[3]}</h3>
              <p><Muotoiltu avain={`${k}.reindeerDeep.p5`} /></p>
            </div>
          </div>
        </Osio>

        <SuomikauppaPicks variant="reindeer" />

        <KuvaJaTeksti id="cloudberry" otsikko={t(`${k}.cloudberryDeep.headline`)} kuva="lead-cloudberry" alt={t(`${k}.cloudberryDeep.imageAlt`)} toisin>
          <p><Muotoiltu avain={`${k}.cloudberryDeep.p1`} /></p>
          <h3>{hilla[0]}</h3>
          <p><Muotoiltu avain={`${k}.cloudberryDeep.p2`} /></p>
          <h3>{hilla[1]}</h3>
          <p><Muotoiltu avain={`${k}.cloudberryDeep.p3`} /></p>
          <p><Muotoiltu avain={`${k}.cloudberryDeep.p4`} /></p>
          <p><Link to={to('/cloudberry')} className="ev-linkki">{t(`${k}.cloudberryDeep.guideLinkLabel`)}<Nuoli /></Link></p>
        </KuvaJaTeksti>

        <KuvaJaTeksti id="fish" otsikko={t(`${k}.fishDeep.headline`)} kuva="lead-lake-fish" alt={t(`${k}.fishDeep.imageAlt`)}>
          <p><Muotoiltu avain={`${k}.fishDeep.p1`} /></p>
          <h3>{kala[0]}</h3>
          <p><Muotoiltu avain={`${k}.fishDeep.p2`} /></p>
          <h3>{kala[1]}</h3>
          <p><Muotoiltu avain={`${k}.fishDeep.p3`} /></p>
          <h3>{kala[2]}</h3>
          <p>
            {t(`${k}.fishDeep.p4Prefix`)}<Vali /><Link to={`${to('/traditional-recipes')}#recipe-2`} className="fd-linkki">{t(`${k}.fishDeep.p4LinkLabel`)}</Link>{t(`${k}.fishDeep.p4Suffix`)}
          </p>
        </KuvaJaTeksti>

        <Osio id="video">
          <div className="fd-paneeli fd-video">
            <div>
              <h2 className="ev-h2">{otsikoksi(t(`${k}.fishVideo.headline`))}</h2>
              <div className="fd-teksti"><p>{t(`${k}.fishVideo.body`)}</p><p className="fd-pieni">{t(`${k}.fishVideo.caption`)}</p></div>
            </div>
            <video controls preload="none" playsInline poster="/videos/fish-tasting.jpg" aria-label={t(`${k}.fishVideo.label`)} onPlay={laskeVideo}>
              <source src="/videos/fish-tasting.mp4" type="video/mp4" />
            </video>
          </div>
        </Osio>

        <Osio id="rights">
          <OsionOtsikko otsikko={t(`${k}.everymansRight.headline`)} />
          <div className="fd-paneeli">
            <div className="fd-teksti fd-teksti--kaksi">
              <p><Muotoiltu avain={`${k}.everymansRight.p1`} /></p>
              <p><Muotoiltu avain={`${k}.everymansRight.p2`} /></p>
            </div>
            <div className="fd-napit">
              <Link to={to('/foraging-guide')} className="ev-nappi">{t(`${k}.everymansRight.ctaPrimary`)}<Nuoli /></Link>
              <Link to={`${to('/food-tours')}#tour-2`} className="ev-nappi ev-nappi--toinen">{t(`${k}.everymansRight.ctaSecondary`)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>

        <Jatka avain={k} kohteet={[{ sivu: '/traditional-recipes' }, { sivu: '/food-tours' }, { hotellit: 'Rovaniemi, Finland', sid: 'ingredients_stay_rovaniemi' }]} />
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-ingredients-sienikeitto', ...KUVA, { kuva: 'lead-reindeer', teksti: t(`${k}.reindeerDeep.caption`) }, 'lead-cloudberry', { kuva: 'lead-lake-fish', teksti: t(`${k}.fishDeep.caption`) }]} />
      <NewsletterSection />
    </>
  );
}
