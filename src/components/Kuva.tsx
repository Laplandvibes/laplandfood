import { KUVAT, type KuvaNimi } from '../data/kuvat';

/** Kuvan osoite tietyllä leveydellä (suurin, jos leveyttä ei ole). */
export const kuvaOsoite = (nimi: KuvaNimi, leveys?: number): string => {
  const w = KUVAT[nimi].w as readonly number[];
  const k = leveys ? (w.find((x) => x >= leveys) ?? w[w.length - 1]) : w[w.length - 1];
  return `/images/k/${nimi}-${k}.webp`;
};

/** Valokuva oikean kokoisena joka näytölle. `sizes` kertoo, kuinka leveänä kuva näkyy. */
export default function Kuva({ nimi, alt, sizes = '(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw', heti = false, kohta, luokka }: {
  nimi: KuvaNimi;
  alt: string;
  sizes?: string;
  /** Ensimmäinen kuva ruudulla: ladataan heti ja ensimmäisenä. */
  heti?: boolean;
  /** Kohta, joka pysyy näkyvissä, kun kuva rajautuu (object-position). */
  kohta?: string;
  luokka?: string;
}) {
  const k = KUVAT[nimi];
  return (
    <img
      src={kuvaOsoite(nimi, 1200)}
      srcSet={(k.w as readonly number[]).map((w) => `/images/k/${nimi}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={k.s[0]}
      height={k.s[1]}
      alt={alt}
      loading={heti ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={heti ? 'high' : undefined}
      className={luokka}
      style={kohta ? { objectPosition: kohta } : undefined}
    />
  );
}
