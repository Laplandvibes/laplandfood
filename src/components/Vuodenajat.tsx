import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Kuva from './Kuva';
import { Nuoli } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';
import { useLocale } from '../i18n/useLocale';

interface Vuodenaika { sami: string; en: string; when: string; body: string }

/** Kuva ja kaksi sivua jokaiselle vuodenajalle (sama järjestys kuin `traditionalRecipes.seasons.items`). */
export const VUODENAIKOJEN_KUVAT: readonly KuvaNimi[] = ['poronkaristys-reindeer-snow', 'season-giddadalvi', 'season-gidda', 'season-giddageassi', 'season-geassi', 'season-cakcageassi', 'season-cakca', 'season-cakcadalvi'];
const LINKIT: readonly (readonly [string, string])[][] = [
  [['/poronkaristys', 'recipesMenu.poronkaristys'], ['/traditional-recipes', 'recipesMenu.all']],
  [['/lohikeitto', 'recipesMenu.lohikeitto'], ['/local-ingredients', 'links.ingredients']],
  [['/foraging-guide', 'links.foraging'], ['/leipajuusto', 'recipesMenu.leipajuusto']],
  [['/foraging-guide', 'links.foraging'], ['/food-tours', 'links.foodTours']],
  [['/cloudberry', 'links.cloudberry'], ['/berries', 'berries.allBerries']],
  [['/bilberry', 'berries.bilberry'], ['/lingonberry', 'berries.lingonberry']],
  [['/poronkaristys', 'recipesMenu.poronkaristys'], ['/lingonberry', 'berries.lingonberry']],
  [['/lohikeitto', 'recipesMenu.lohikeitto'], ['/traditional-recipes', 'recipesMenu.all']],
];
/** Kuukausi (0 = tammikuu) → saamelainen vuodenaika. Syyskuun alku on vielä syyskesää, mutta raja on kuun mukaan. */
const KUUKAUSI = [0, 0, 1, 1, 2, 3, 4, 5, 6, 6, 7, 0];

/**
 * Kahdeksan vuodenaikaa valitsimena: sivu avautuu siihen vuodenaikaan, joka on nyt. Kaikki tekstit ovat sivulla koko ajan,
 * joten hakukone ja ruudunlukija näkevät ne. Nuolinäppäimet vaihtavat vuodenaikaa.
 */
export default function Vuodenajat({ tunnus = 'seasons' }: { tunnus?: string }) {
  const { t } = useTranslation('pages');
  const { t: tn } = useTranslation('nav');
  const { t: tc } = useTranslation('common');
  const { to } = useLocale();
  const ajat = (t('traditionalRecipes.seasons.items', { returnObjects: true }) as Vuodenaika[]) || [];
  const [i, setI] = useState(() => KUUKAUSI[new Date().getMonth()]);
  const [nyt] = useState(() => KUUKAUSI[new Date().getMonth()]);
  const napit = useRef<(HTMLButtonElement | null)[]>([]);
  const [nahty, setNahty] = useState<ReadonlySet<number>>(() => new Set([i]));
  useEffect(() => { setNahty((s) => (s.has(i) ? s : new Set([...s, i]))); }, [i]);
  const n = ajat.length;
  const siirry = (e: KeyboardEvent) => {
    const askel = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!askel) return;
    e.preventDefault();
    const uusi = (i + askel + n) % n;
    setI(uusi);
    napit.current[uusi]?.focus();
  };
  return (
    <div className="fd-paneeli fd-vuosi">
      <div className="fd-vuosi-valitsin" role="tablist" aria-label={tc('ui.chooseSeason')} onKeyDown={siirry}>
        {ajat.map((a, k) => (
          <button
            key={a.sami}
            ref={(el) => { napit.current[k] = el; }}
            type="button"
            role="tab"
            id={`${tunnus}-nappi-${k}`}
            aria-controls={`${tunnus}-${k}`}
            aria-selected={k === i}
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
          >
            {a.en}
            {k === nyt && <small>{tc('ui.now')}</small>}
          </button>
        ))}
      </div>
      {ajat.map((a, k) => (
        <div key={a.sami} className="fd-vuosi-paneeli" role="tabpanel" id={`${tunnus}-${k}`} aria-labelledby={`${tunnus}-nappi-${k}`} hidden={k !== i}>
          <div className="fd-vuosi-kuva">
            {nahty.has(k) && <Kuva nimi={VUODENAIKOJEN_KUVAT[k]} alt="" sizes="(min-width: 1536px) 890px, (min-width: 1024px) 60vw, 100vw" />}
          </div>
          <div className="fd-vuosi-teksti">
            <div>
              <h3>{a.en}</h3>
              <p className="fd-saameksi" lang="se">{a.sami}</p>
              <p className="fd-aika">{a.when}</p>
            </div>
            <p>{a.body}</p>
            <div className="fd-vuosi-linkit">
              {LINKIT[k].map(([polku, nimi]) => (
                <Link key={polku} to={to(polku)} className="ev-linkki">{tn(nimi)}<Nuoli /></Link>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
