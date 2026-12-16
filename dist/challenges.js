// The games use the same material as the untimed drills.
const getChallengeCard = (() => {
  const wordBank = kanjiEntries.map(entry => entry.word)
  const readings = wordBank.map(row => row[1])
  const topics = ['grammar', 'particles', 'words', 'kana', 'kanji']
  function kanji() {
    const [word, reading, meaning] = pick(wordBank)
    const prompt = word + '　·　' + meaning.replaceAll('-', ' ')
    const explanation = word + '（' + reading + '） means ' + meaning.replaceAll('-', ' ') + '.'
    const options = choices(reading, readings.filter(r => Math.abs(r.length - reading.length) <= 1))
    return quiz(prompt, reading, explanation, 'Choose the reading', options)
  }

  function conjugation() {
    const [, prompt, answer, why, , , data] = inflect()
    return quiz(prompt, answer, why, 'Choose the correct form', choices(answer, data.distractors))
  }

  function wordOrder() {
    const [, prompt, answer, why, , , {chunks}] = build()
    const [s, o, v] = chunks.map(chunk => chunk[0])
    return quiz(prompt, answer, why, 'Choose neutral subject → object → verb order',
      choices(answer, [o+s+v, s+v+o, v+s+o, o+v+s, v+o+s]))
  }

  function generate(category) {
    switch (category) {
      case 'course': {
        const c = pick(laterLessons), step = pick(c.steps), check = pick(step.checks)
        return quiz(check.prompt, check.answer, check.why, 'Lesson '+c.id+' · '+step.title, shuffleList([check.answer,...check.wrong]))
      }
      case 'sov': return wordOrder()
      case 'forms': return conjugation()
      case 'grammar': return pick([conjugation, conjugation, wordOrder, truth])()
      case 'words': return classification(Math.random() < .4)
      case 'particles': return particles()
      case 'kana': return kanaLab.practice('both', pick(['all','basic','voiced','combo','similar','words']), pick(['choice','reverse']))
      case 'kanji': return kanji()
      default: return generate(pick(topics))
    }
  }

  return function getChallengeCard(category, excludedPrompts = new Set()) {
    let card
    // A very long round can exhaust a small topic. Prefer a distant repeat.
    const recent = [...excludedPrompts].slice(-8)
    for (let attempt = 0; attempt < 50; attempt++) {
      const candidate = generate(category)
      if (!excludedPrompts.has(candidate[1])) return candidate
      if (!card || !recent.includes(candidate[1])) card = candidate
    }
    return card
  }
})()
