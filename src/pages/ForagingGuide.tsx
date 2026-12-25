import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import { Hakemisto, KuvaJaTeksti, Lyhyesti, Vaiheet } from '../components/Sivuosat';
import { Muotoiltu, Nuoli, Osio, OsionOtsikko, otsikoksi } from '../components/evOsat';
import Kuva from '../components/Kuva';
import KuvienTekijat from '../components/KuvienTekijat';
import NewsletterSection from '../components/NewsletterSection';
import NordicbuddiesPicks from '../components/NordicbuddiesPicks';
import SuomikauppaPicks from '../components/SuomikauppaPicks';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

interface Laji { name: string; season: string; difficulty: string; location: string; identification: string; tips: string; safety: string; sustainability: string }

/** Myrkytystietokeskus, auki ympäri vuorokauden (hus.fi). Numero on kaikilla kielillä tekstissä `foragingGuide.alert.body`. */
const NUMERO = '0800 147 111';
const PUHELIN = 'tel:0800147111';
/**
 * Lajikuvat on tarkistettu lähteestä: metsämustikka, puolukka, hilla, herkkutatteja korissa ja nokkonen.
 * Väärä sieni kuvassa olisi vaarallinen, joten sienikuvaa ei vaihdeta ilman uutta tarkistusta.
 */
const KUVA: readonly KuvaNimi[] = ['forage-bilberry', 'forage-lingonberry', 'forage-cloudberry', 'forage-mushrooms', 'forage-nettle'];
const LAJISIVU: readonly (readonly [string, string] | null)[] = [['/bilberry', 'berries.bilberry'], ['/lingonberry', 'berries.lingonberry'], ['/cloudberry', 'links.cloudberry'], null, null];

/** "Mustikka (Vaccinium myrtillus)" → nimi ja tieteellinen nimi eri riveille. */
function Lajinimi({ nimi }: { nimi: string }) {
  const m = nimi.match(/^(.*?)\s*[(（]([^)）]+)[)）]\s*$/);
  return m ? <h3>{m[1]}<em lang="la">{m[2]}</em></h3> : <h3>{nimi}</h3>;
}

/** Teksti, jossa puhelinnumero on puhelimella napautettava. */
function Numerolla({ teksti }: { teksti: string }) {
  const [alku, ...loput] = teksti.split(NUMERO);
  if (!loput.length) return <>{teksti}</>;
  return <>{alku}<a href={PUHELIN}>{NUMERO}</a>{loput.join(NUMERO)}</>;
}

export default function ForagingGuide() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const { t: tn } = useTranslation('nav');
  const { to } = useLocale();
  const k = 'foragingGuide';
  const lajit = (t(`${k}.items`, { returnObjects: true }) as Laji[]) || [];
  const saannot = (t(`${k}.mushroomSafety.rules`, { returnObjects: true }) as string[]) || [];
  const kuukaudet = (t(`${k}.calendar.items`, { returnObjects: true }) as { month: string; body: string }[]) || [];
  const saa = (t(`${k}.rights.can`, { returnObjects: true }) as string[]) || [];
  const eiSaa = (t(`${k}.rights.cannot`, { returnObjects: true }) as string[]) || [];
  const rivit = (l: Laji): [string, string][] => [
    [t(`${k}.labels.where`), l.location],
    [t(`${k}.labels.when`), l.season],
    [t(`${k}.labels.identify`), l.identification],
    [t(`${k}.labels.sustainability`), `${l.tips} ${l.sustainability}`],
  ];
  return (
    <>
      <SEO titleKey={`${k}.title`} descriptionKey={`${k}.description`} path="/foraging-guide" />
      <div className="fd-sivu">
        <PageHero
          avain={k}
          kuva="hero-foraging"
          kohta="42% 50%"
          pinkki={{ teksti: t(`${k}.hero.primaryCta`), href: `${to('/food-tours')}#tour-2` }}
          toinen={{ teksti: t(`${k}.hero.secondaryCta`), href: to('/traditional-recipes') }}
        />

        {/* Turvallisuus on sivun ensimmäinen osio: varoitus, numero napautettavana, viisi hengenvaarallista sientä ja viisi sääntöä. */}
        <Osio id="safety" luokka="fd-alkuosio">
          <div className="fd-varoitus" role="note">
            <div>
              <h2>{otsikoksi(t(`${k}.alert.kicker`))}</h2>
              <p><Numerolla teksti={t(`${k}.alert.body`)} /></p>
            </div>
            <a href={PUHELIN} className="fd-soita"><span>{tc('ui.poisonCall')}</span><b>{NUMERO}</b></a>
          </div>
        </Osio>
        <Osio luokka="fd-alkuosio" id="mushrooms">
          <div className="fd-paneeli">
            <h2 className="ev-h2 fd-h2-vasen">{otsikoksi(t(`${k}.mushroomSafety.headline`))}</h2>
            <div className="fd-varoitus-palstat">
              <div className="fd-teksti">
                <p><Muotoiltu avain={`${k}.mushroomSafety.p1`} /></p>
                <p><Muotoiltu avain={`${k}.mushroomSafety.p2`} /></p>
                <p><Muotoiltu avain={`${k}.mushroomSafety.p4`} /></p>
                <p>{t(`${k}.mushroomSafety.p5`)}</p>
              </div>
              <div className="fd-teksti fd-saannot-alue">
                <p><Muotoiltu avain={`${k}.mushroomSafety.rulesIntro`} /></p>
                <ol className="fd-saannot">{saannot.map((s) => <li key={s}><span>{s}</span></li>)}</ol>
              </div>
            </div>
          </div>
        </Osio>

        <Osio luokka="fd-alkuosio">
          <Hakemisto linkit={[
            { osio: 'mushrooms', nimi: t(`${k}.mushroomSafety.kicker`) },
            { osio: 'species', nimi: tn('links.foraging') },
            { osio: 'calendar', nimi: t(`${k}.calendar.kicker`) },
            { osio: 'rights', nimi: t(`${k}.rights.kicker`) },
          ]} />
        </Osio>

        <Osio id="species"><Lyhyesti avain={k} />
          <div className="fd-lajit fd-aineet">
            {lajit.map((l, i) => {
              const sivu = LAJISIVU[i];
              return (
                <article key={l.name} id={`forage-${i}`} className="fd-paneeli fd-laji">
                  <div className="fd-laji-kuva"><Kuva nimi={KUVA[i]} alt={l.name} sizes="(min-width: 1536px) 588px, (min-width: 1024px) 40vw, 100vw" /></div>
                  <div className="fd-laji-teksti">
                    <Lajinimi nimi={l.name} />
                    <dl>
                      <div className="fd-laji-vara"><dt>{i < 2 ? tc('ui.confused') : t(`${k}.labels.safety`)}</dt><dd>{l.safety}</dd></div>
                      {rivit(l).map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}
                    </dl>
                    {sivu && <p className="fd-laji-linkki"><Link to={to(sivu[0])} className="ev-linkki">{tn('berries.readGuide')}<Nuoli /></Link></p>}
                  </div>
                </article>
              );
            })}
          </div>
        </Osio>

        <Osio id="calendar">
          <OsionOtsikko otsikko={t(`${k}.calendar.headline`)} johdanto={t(`${k}.calendar.lead`)} />
          <div className="fd-paneeli"><Vaiheet malli="lista" vaiheet={kuukaudet.map((m) => ({ aika: m.month, teksti: m.body }))} /></div>
        </Osio>

        <Osio id="rights">
          <OsionOtsikko otsikko={t(`${k}.rights.headline`)} />
          <div className="fd-paneeli">
            <div className="fd-saat">
              <div><h3>{t(`${k}.rights.canHeadline`)}</h3><ul className="fd-pallot">{saa.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h3>{t(`${k}.rights.cannotHeadline`)}</h3><ul className="fd-pallot fd-pallot--ei">{eiSaa.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <p className="fd-luvut-alla">{t(`${k}.rights.closing`)}</p>
          </div>
        </Osio>

        <KuvaJaTeksti id="guide" otsikko={t(`${k}.guideCta.headline`)} kuva="forage-campfire" alt={t(`${k}.mushroomSafety.imageAlt`)} toisin>
          <p>{t(`${k}.guideCta.lead`)}</p>
          <p><Link to={`${to('/food-tours')}#tour-2`} className="ev-nappi ev-nappi--teko">{t(`${k}.guideCta.cta`)}<Nuoli /></Link></p>
        </KuvaJaTeksti>

        <NordicbuddiesPicks />
        <SuomikauppaPicks variant="berries" />
      </div>
      <KuvienTekijat kumppanit kuvat={['hero-foraging', ...KUVA, { kuva: 'forage-campfire', teksti: t(`${k}.mushroomSafety.caption`).replace(/[.。]$/, '') }]} />
      <NewsletterSection />
    </>
  );
}
