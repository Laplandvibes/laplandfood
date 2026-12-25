import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Kysymykset, Nuoli, Osio, OsionOtsikko, taustat } from './evOsat';
import { useLocale } from '../i18n/useLocale';

export interface FAQItem { question: string; answer: string }

/** Jokaisesta vastauksesta pääsee sivulle, joka kertoo asiasta lisää. Sama järjestys kuin `home.faq.items`. */
const LINKIT: readonly (readonly [string, string])[][] = [
  [['/traditional-recipes', 'links.recipes'], ['/local-ingredients', 'links.ingredients']],
  [['/michelin-dining', 'links.michelin'], ['/modern-lapland', 'links.modern']],
  [['/traditional-recipes', 'recipesMenu.all'], ['/food-tours', 'links.foodTours']],
  [['/foraging-guide', 'links.foraging'], ['/food-tours', 'links.foodTours']],
  [['/cloudberry', 'links.cloudberry'], ['/berries', 'berries.allBerries']],
];
const POSTI = 'info@laplandvibes.com';

export default function FAQ() {
  const { t } = useTranslation('pages');
  const { t: tn } = useTranslation('nav');
  const { to } = useLocale();
  const items = (t('home.faq.items', { returnObjects: true }) as FAQItem[]) || [];
  return (
    <Osio id="faq" tausta={taustat('jaa', 'lumi')}>
      <OsionOtsikko otsikko={t('home.faq.headline')} johdanto={t('home.faq.lead')} />
      <Kysymykset
        items={items.map((f, i) => ({
          q: f.question,
          a: (
            <>
              <p>{f.answer}</p>
              <p className="fd-ukk-linkit">
                {(LINKIT[i] ?? []).map(([polku, nimi]) => <Link key={polku} to={to(polku)} className="ev-linkki">{tn(nimi)}<Nuoli /></Link>)}
              </p>
            </>
          ),
        }))}
      />
      <p className="fd-ukk-loppu">{t('home.faq.stillPrefix')}<a href={`mailto:${POSTI}`} className="fd-linkki">{POSTI}</a>{t('home.faq.stillSuffix')}</p>
    </Osio>
  );
}
