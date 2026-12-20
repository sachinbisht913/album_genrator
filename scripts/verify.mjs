import { readFile } from 'node:fs/promises'

const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
const engine = await readFile(new URL('../src/layoutEngine.ts', import.meta.url), 'utf8')
const required = [
  ['bulk importer', 'const upload=async(files:FileList|File[])'],
  ['duplicate hashing', 'crypto.subtle.digest'],
  ['import cancellation', 'importCancel'],
  ['story grouping', 'asset-story-group'],
  ['spread regeneration', 'regenerateSpread'],
  ['layout engine', 'chooseLayout'],
]
for (const [label, needle] of required) {
  if (!app.includes(needle) && !engine.includes(needle)) throw new Error(`Missing ${label}: ${needle}`)
}
console.log(`Verified ${required.length} core workflow markers.`)
