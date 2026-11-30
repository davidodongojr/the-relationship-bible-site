// Keeps the homepage's numbers true: counts the reflection pages in r/ and the
// plan pages in p/, and writes them into index.html's data-count tiles.
// Run after adding share pages:  node scripts/update-home-counts.mjs
import { readdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const countPages = (folder) =>
  readdirSync(join(root, folder), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(root, folder, entry.name, 'index.html')))
    .length

const counts = { reflections: countPages('r'), plans: countPages('p') }
const file = join(root, 'index.html')
let html = readFileSync(file, 'utf8')
for (const [name, value] of Object.entries(counts)) {
  html = html.replace(new RegExp(`(data-count="${name}">)\d+(<)`), `$1${value}$2`)
}
writeFileSync(file, html)
console.log(counts)
