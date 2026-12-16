// Run with node check-kanji.cjs from this folder.
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const dist = path.join(__dirname, 'dist')
const context = vm.createContext({})
vm.runInContext(fs.readFileSync(path.join(dist, 'syllabus.js'), 'utf8'), context)
const run = source => vm.runInContext(source, context)
const rows = run('kanjiSyllabus')
const ordered = rows.map(row => row.characters).join('\n')
// Fingerprint of the ten numbered tables transcribed from the third edition.
assert.equal(crypto.createHash('sha256').update(ordered).digest('hex'),
  'a789c301ed6d6344fc49edb823998ffa91a257141c5f8bc9bd07fb4d87dd31c6')
const all = new Set(ordered.replaceAll('\n', ''))
assert.equal(all.size, 145)
const cumulative = new Set()
const characters = text => text.match(/[\p{Script=Han}々]/gu) || []

for (const row of rows) {
  for (const c of row.characters) cumulative.add(c)
  const practiced = new Set()
  for (const [word, reading, gloss] of row.words) {
    assert.ok(gloss && /^[ぁ-ゖー]+$/u.test(reading), word)
    for (const c of characters(word)) {
      assert.ok(cumulative.has(c), 'Outside lesson range: ' + word)
      practiced.add(c)
    }
  }
  for (const c of row.characters) assert.ok(practiced.has(c), 'Missing word for ' + c)
}
assert.equal(run('kanjiFor([1,2]).length'), 0)
assert.equal(run('restoreStudySpelling({prompt:"荷物",draft:"荷物"}).prompt'), 'にもつ')
assert.equal(run('restoreStudySpelling({prompt:"荷物",draft:"荷物"}).draft'), '荷物')

function auditDirectory(dir) {
  for (const item of fs.readdirSync(dir, {withFileTypes: true})) {
    const file = path.join(dir, item.name)
    if (item.isDirectory()) {
      if (item.name !== 'pages') auditDirectory(file)
    } else if (/\.(js|html|css|svg|json)$/.test(item.name)) {
      const glyphs = new Set(characters(fs.readFileSync(file, 'utf8')))
      for (const c of glyphs) assert.ok(all.has(c), path.relative(dist, file) + ' contains ' + c)
    }
  }
}
auditDirectory(dist)
console.log('Verified all 145 textbook entries, lesson word coverage, saved-draft migration and authored study content.')
