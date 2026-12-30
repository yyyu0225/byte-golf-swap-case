import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs'
const f = readdirSync('/input').find(x => x.endsWith('.in'))
const b = readFileSync('/input/' + f)
for (let i = 0; i < b.length; i++) {
  const c = b[i]
  if (c > 64 && c < 91) b[i] = c + 32
  else if (c > 96 && c < 123) b[i] = c - 32
}
mkdirSync('/output', { recursive: true })
writeFileSync('/output/' + f.replace(/\.in$/, '.out'), b)
