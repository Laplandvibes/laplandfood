// Pysäyttää rakennuksen, jos linkki vie osioon, jota kohdesivulla ei ole (malli: laplandskiresorts 25.12.2026, laplandflights c492b12).
// Tarkistaa kaikki tavat, joilla tällä sivustolla linkitetään osioon: '/sivu#osio', `${to('/sivu')}#osio`, '#osio' ja hakemiston { osio: 'x' }.
// Tunnuksen pitää löytyä kohdesivun omasta tiedostosta tai komponentista, jonka sivu näyttää (suoraan tai toisen osan kautta).
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, resolve, relative } from 'node:path'

const lue = (k) => readdirSync(k, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? lue(join(k, d.name)) : /\.tsx?$/.test(d.name) ? [resolve(k, d.name)] : []))
const siisti = (s) => s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[\s;{(,])\/\/[^\n]*/g, '$1')
const T = new Map(lue('src').map((f) => [f, siisti(readFileSync(f, 'utf8'))]))
const nimi = (f) => relative('.', f).replace(/\\/g, '/')
const kohde = (mista, polku) => ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map((p) => resolve(dirname(mista), polku + p)).find((p) => T.has(p) && existsSync(p))
const tuodut = new Map([...T].map(([f, s]) => {
  const n = []
  for (const m of s.matchAll(/import\s+(?!type\b)([^;'"]+?)\s+from\s*['"](\.[^'"]+)['"]/g)) {
    const nimet = m[1].replace(/[{}]/g, ',').split(',').map((x) => x.trim().split(/\s+as\s+/).pop()).filter((x) => /^[A-Z]\w*$/.test(x))
    if (nimet.some((x) => new RegExp(`<${x}[\\s/>.]`).test(s))) n.push(m[2])
  }
  return [f, n.map((p) => kohde(f, p)).filter(Boolean)]
}))
const ulottuu = (alku) => { const n = new Set(); const p = [alku]; while (p.length) { const f = p.pop(); if (n.has(f)) continue; n.add(f); p.push(...tuodut.get(f)) } return n }

const app = resolve('src/App.tsx')
const sivut = new Map([...T.get(app).matchAll(/const (\w+) = lazy\(\(\) => import\(['"](\.[^'"]+)['"]\)\)/g)].map((m) => [m[1], kohde(app, m[2])]))
const reitit = new Map([...T.get(app).matchAll(/\{ path: '(\/[^']*)', element: <(\w+)/g)].filter((m) => sivut.has(m[2])).map((m) => [m[1].replace(/\/$/, '') || '/', sivut.get(m[2])]))
if (reitit.size < 19) { console.error(`check-anchors: App.tsx:stä löytyi vain ${reitit.size} reittiä, tarkistus ei tunnista reittejä`); process.exit(1) }
const ulottuma = new Map([...new Set(reitit.values())].map((f) => [f, ulottuu(f)]))

/** Tunnus on tiedostossa sellaisenaan (id="x", id: 'x', tunnus="x"), numerosarjana (`x-${i}`) tai asetuksena (osio: 'x' + id={cfg…}). */
const onTunnus = (s, id) => {
  const sarja = id.match(/^(.+)-\d+$/)?.[1]
  return new RegExp(`\\b(?:id|tunnus)=(?:"${id}"|\\{["'\`]${id}["'\`]\\})`).test(s)
    || (sarja && new RegExp(`\\b(?:id|tunnus)=\\{\`${sarja}-\\$\\{`).test(s))
    || (sarja && new RegExp(`\\btunnus="${sarja}"`).test(s))
    || new RegExp(`vertailu: \\{[^}]*osio: '${id}'`).test(s)
}
const loytyy = (sivu, id) => [...ulottuma.get(sivu)].some((f) => onTunnus(T.get(f), id))

const viat = []; let linkkeja = 0
for (const [f, s] of T) {
  const linkit = [
    ...[...s.matchAll(/["'`](\/[a-z][^"'`#$\s]*)#([a-z][\w-]*)["'`]/gi)].map((m) => [m[1], m[2]]),
    ...[...s.matchAll(/\$\{to\(['"](\/[^'"]*)['"]\)\}#([a-z][\w-]*)`/gi)].map((m) => [m[1], m[2]]),
    ...[...s.matchAll(/(?:href=|href: |['"`,\[]\s?)["'`]?#([a-z][\w-]{2,})["'`]/gi)].map((m) => [undefined, m[1]]).filter(([, id]) => !/^[0-9a-f]{3,8}$/i.test(id)),
    ...[...s.matchAll(/\{ osio: '([a-z][\w-]*)', nimi/gi)].map((m) => [undefined, m[1]]),
  ]
  for (const [polku, id] of linkit) {
    if (f.includes('shared')) continue
    linkkeja++
    const teksti = `${polku ?? ''}#${id}`
    if (polku) {
      const sivu = reitit.get(polku.replace(/\/$/, '') || '/')
      if (!sivu) viat.push(`${nimi(f)}: ${teksti} (sivua ei ole App.tsx:ssä)`)
      else if (!loytyy(sivu, id)) viat.push(`${nimi(f)}: ${teksti} (osiota ei ole sivulla ${nimi(sivu)})`)
      continue
    }
    for (const [sivu, osat] of ulottuma) if (osat.has(f) && !loytyy(sivu, id)) viat.push(`${nimi(f)}: ${teksti} (osiota ei ole sivulla ${nimi(sivu)})`)
  }
}
if (viat.length) { console.error('check-anchors: linkki vie osioon, jota ei ole:\n  ' + [...new Set(viat)].join('\n  ')); process.exit(1) }
if (linkkeja < 40) { console.error(`check-anchors: osiolinkkejä löytyi vain ${linkkeja}, tarkistus ei tunnista linkkejä`); process.exit(1) }
console.log(`check-anchors: ${linkkeja} osiolinkkiä kunnossa, ${reitit.size} reittiä`)
