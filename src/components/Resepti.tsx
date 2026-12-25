import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Kuva from './Kuva';
import { otsikoksi } from './evOsat';
import type { KuvaNimi } from '../data/kuvat';

export interface ReseptiTiedot {
  name: string;
  description: string;
  time: string;
  serves: string;
  level: string;
  ingredients: string[];
  instructions: string[];
  tip: string;
}

type Lukko = { release: () => Promise<void> };
type Navi = Navigator & { wakeLock?: { request: (t: 'screen') => Promise<Lukko> } };

/** Pitää puhelimen näytön päällä ruokaa laittaessa. Nappi näkyy vain laitteessa, joka osaa sen. */
function NayttoPaalla() {
  const { t } = useTranslation('common');
  const [osaa, setOsaa] = useState(false);
  const [paalla, setPaalla] = useState(false);
  const lukko = useRef<Lukko | null>(null);
  useEffect(() => { setOsaa('wakeLock' in navigator && window.matchMedia('(pointer: coarse)').matches); }, []);
  useEffect(() => {
    if (!paalla) return;
    let pois = false;
    const pyyda = async () => {
      try {
        const l = await (navigator as Navi).wakeLock!.request('screen');
        if (pois) void l.release(); else lukko.current = l;
      } catch { setPaalla(false); }
    };
    void pyyda();
    // Selain vapauttaa lukon, kun välilehti menee taustalle. Pyydetään se takaisin, kun lukija palaa.
    const palasi = () => { if (document.visibilityState === 'visible') void pyyda(); };
    document.addEventListener('visibilitychange', palasi);
    return () => { pois = true; document.removeEventListener('visibilitychange', palasi); void lukko.current?.release(); lukko.current = null; };
  }, [paalla]);
  if (!osaa) return null;
  return (
    <button type="button" className="fd-naytto" aria-pressed={paalla} onClick={() => setPaalla((v) => !v)}>
      <i aria-hidden="true" />
      {paalla ? t('ui.awakeOn') : t('ui.keepAwake')}
    </button>
  );
}

function Ainekset({ rivit }: { rivit: readonly string[] }) {
  const id = useId();
  return (
    <ul className="fd-ainekset">
      {rivit.map((r, i) => (
        <li key={`${id}${i}`}>
          <label><input type="checkbox" /><span>{r}</span></label>
        </li>
      ))}
    </ul>
  );
}

function Osat({ r }: { r: ReseptiTiedot }) {
  const { t } = useTranslation('pages');
  const n = (k: string) => t(`traditionalRecipes.recipeLabels.${k}`);
  return (
    <>
      <div className="fd-resepti-osat">
        <div>
          <h4>{n('ingredients')}</h4>
          <Ainekset rivit={r.ingredients} />
        </div>
        <div>
          <h4>{n('instructions')}</h4>
          <ol className="fd-ohje">{r.instructions.map((v, i) => <li key={i}>{v}</li>)}</ol>
        </div>
      </div>
      {r.tip && <p className="fd-vinkki"><strong>{n('tip')}</strong>{r.tip}</p>}
    </>
  );
}

function Tiedot({ r }: { r: ReseptiTiedot }) {
  const { t } = useTranslation('pages');
  return (
    <dl className="fd-resepti-tiedot">
      {(['time', 'serves', 'level'] as const).map((k) => (
        <div key={k}><dt>{t(`traditionalRecipes.recipeLabels.${k}`)}</dt><dd>{r[k]}</dd></div>
      ))}
    </dl>
  );
}

/** Pääresepti auki: kuva, tiedot, ainekset kuitattavina riveinä ja vaiheet isolla. */
export function Resepti({ r, id, kuva, alt, koko = false, kohta, lisa }: { r: ReseptiTiedot; id: string; kuva?: KuvaNimi; alt?: string; koko?: boolean; kohta?: string; lisa?: ReactNode }) {
  return (
    <article id={id} className="fd-paneeli fd-resepti">
      <div className={kuva ? 'fd-resepti-ylos' : 'fd-resepti-ylos fd-resepti-ylos--teksti'}>
        {kuva && (
          <div className={`fd-resepti-kuva${koko ? ' fd-resepti-kuva--koko' : ''}`}>
            <Kuva nimi={kuva} alt={alt ?? r.name} kohta={kohta} sizes="(min-width: 1536px) 735px, (min-width: 1024px) 48vw, 100vw" />
          </div>
        )}
        <div className="fd-resepti-alku">
          <h3>{otsikoksi(r.name)}</h3>
          <p>{r.description}</p>
          <Tiedot r={r} />
          <NayttoPaalla />
          {lisa}
        </div>
      </div>
      <Osat r={r} />
    </article>
  );
}

/** Muut reseptit avattavina: nimi, aika ja annokset näkyvät heti, resepti avautuu napautuksesta. */
export function Lisaresepti({ r, id, kuva, alt, koko = false }: { r: ReseptiTiedot; id: string; kuva?: KuvaNimi; alt?: string; koko?: boolean }) {
  const { t } = useTranslation('pages');
  const ref = useRef<HTMLDetailsElement>(null);
  // Linkki suoraan reseptiin (#recipe-2) avaa sen.
  useEffect(() => {
    const avaa = () => { if (window.location.hash === `#${id}` && ref.current) ref.current.open = true; };
    avaa();
    window.addEventListener('hashchange', avaa);
    return () => window.removeEventListener('hashchange', avaa);
  }, [id]);
  return (
    <details id={id} ref={ref} className="fd-lisaresepti">
      <summary>
        {kuva && <span className="fd-lisaresepti-kuva"><Kuva nimi={kuva} alt={alt ?? r.name} sizes="168px" /></span>}
        <span><b>{otsikoksi(r.name)}</b><small><span>{r.time}</span><span>{/^[\d–\u2060-]+$/.test(r.serves) ? `${t('traditionalRecipes.recipeLabels.serves')} ${r.serves}` : r.serves}</span></small></span>
        <i aria-hidden="true" />
      </summary>
      <div className={kuva ? 'fd-resepti-ylos' : 'fd-resepti-ylos fd-resepti-ylos--teksti'}>
        {kuva && (
          <div className={`fd-resepti-kuva${koko ? ' fd-resepti-kuva--koko' : ''}`} aria-hidden="true">
            <Kuva nimi={kuva} alt="" sizes="(min-width: 1536px) 735px, (min-width: 1024px) 48vw, 100vw" />
          </div>
        )}
        <div className="fd-resepti-alku">
          <p>{r.description}</p>
          <Tiedot r={r} />
          <NayttoPaalla />
        </div>
      </div>
      <Osat r={r} />
    </details>
  );
}
