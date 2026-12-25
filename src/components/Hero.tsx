import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocale } from '../i18n/useLocale';
import Kuva from './Kuva';
import { Nuoli, ilmanNuolta } from './evOsat';

/** Etusivun yläosa: poronkäristys lautasella, otsikko, yksi pinkki ja yksi reunustettu nappi. */
export default function Hero() {
  const { t } = useTranslation('pages');
  const { to } = useLocale();
  return (
    <section className="fd-hero fd-hero--iso">
      <div className="fd-hero-kuva" data-lv-tp-tausta="hero">
        <Kuva nimi="hero-poronkaristys-annos" alt={t('hero.imageAlt')} sizes="(min-width: 1680px) 74vw, (min-width: 1024px) 84vw, 100vw" heti />
      </div>
      <div className="ev-sisus">
        <div className="fd-levy">
          <h1>{t('hero.h1')}</h1>
          <p className="fd-levy-johdanto">{t('hero.subhead')}</p>
          <div className="fd-teko">
            <Link to={to('/traditional-recipes')} className="ev-nappi ev-nappi--teko">{ilmanNuolta(t('hero.ctaPrimary'))}<Nuoli /></Link>
            <Link to={to('/local-ingredients')} className="ev-nappi fd-nappi-reuna">{ilmanNuolta(t('hero.ctaSecondary'))}<Nuoli /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
