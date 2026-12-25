import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Kuva from './Kuva';
import PageBreadcrumb from './PageBreadcrumb';
import { Nuoli, ilmanNuolta, type Suunta } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';

export interface HeroNappi {
  teksti: string;
  href: string;
  /** Sivun sisäinen osio (#osio), oman sivuston sivu tai kumppanin varaussivu. */
  ulos?: boolean;
  rel?: string;
}

function Nappi({ nappi, luokka }: { nappi: HeroNappi; luokka: string }) {
  const suunta: Suunta = nappi.ulos ? 'ulos' : 'oikea';
  const sisus = <>{ilmanNuolta(nappi.teksti)}<Nuoli suunta={suunta} /></>;
  if (nappi.ulos) return <a href={nappi.href} target="_blank" rel={nappi.rel ?? 'noopener'} className={`ev-nappi ${luokka}`}>{sisus}</a>;
  if (nappi.href.startsWith('#')) return <a href={nappi.href} className={`ev-nappi ${luokka}`}>{sisus}</a>;
  return <Link to={nappi.href} className={`ev-nappi ${luokka}`}>{sisus}</Link>;
}

/**
 * Alasivun yläosa (SAANNOT 101, 113, 117, 121): puhelimella kuva ylhäällä ja teksti alla, tietokoneella valkoinen kortti,
 * jossa teksti on vasemmalla ja puhdas valokuva oikealla. Kuvan päällä ei ole tekstiä. Yksi pinkki nappi ja enintään yksi toinen.
 * Otsikko on otsikkotiedoston H1 kokonaisena (`<avain>.hero.h1`), ei kahdesta osasta koottu.
 */
export default function PageHero({ avain, kuva, kohta, pinkki, toinen, johdanto, children }: {
  avain: string;
  kuva: KuvaNimi;
  kohta?: string;
  pinkki?: HeroNappi;
  toinen?: HeroNappi;
  johdanto?: string;
  children?: ReactNode;
}) {
  const { t } = useTranslation('pages');
  return (
    <section className="fd-hero">
      <div className="ev-sisus">
        <div className="fd-hero-kortti">
          <div className="fd-hero-kuva">
            <Kuva nimi={kuva} alt={t(`${avain}.hero.imageAlt`)} sizes="(min-width: 1536px) 780px, (min-width: 1024px) 52vw, 100vw" heti kohta={kohta} />
          </div>
          <div className="fd-levy">
            <PageBreadcrumb />
            <h1>{t(`${avain}.hero.h1`)}</h1>
            <p className="fd-levy-johdanto">{johdanto ?? t(`${avain}.hero.subtitle`)}</p>
            {(pinkki || toinen) && (
              <div className="fd-teko">
                {pinkki && <Nappi nappi={pinkki} luokka="ev-nappi--teko" />}
                {toinen && <Nappi nappi={toinen} luokka="fd-nappi-reuna" />}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
