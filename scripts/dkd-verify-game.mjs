import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
const [, , game, folder] = process.argv
const manifest = { DraBornRunner: 'manifest.json', DraBornPlatform: 'version.json', DraBornVerse: 'client.json' }[game]
const { files } = JSON.parse(readFileSync(join(folder, manifest)))
if (!files['index.html']) throw Error(game + ' missing index.html')
for (const [file, expected] of Object.entries(files)) {
  if (file.includes('..') || file.startsWith('/')) throw Error(file)
  const bytes = readFileSync(join(folder, file))
  const hash = createHash('sha256').update(bytes).digest('hex')
  if (hash !== (expected.sha256 ?? expected)) throw Error(game + '/' + file)
}
console.log(game, Object.keys(files).length)
