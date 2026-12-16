// Chapter reviews reuse the drill generators without touching regular practice scores.
function chapterRecap(id) {
  const lesson = Number(id)
  function card([, prompt, answer, why, title, audio, meta], drill) {
    const item = { title, prompt, answer, why, drill }
    if (meta?.options?.length) item.choices = meta.options
    else if (meta?.aliases) item.aliases = meta.aliases
    if (audio) item.audio = audio
    return item
  }

  if (lesson >= 1 && lesson <= 12) {
    const bank = shuffleList(words[lesson - 1].split(',').map(entry => entry.split(' ')))
    // Prefer a second word whose spelling does not already display its reading.
    const readingEntry = lesson>=3 ? pick(kanjiFor([lesson])).word : bank[0]
    const [second, kana, meaning] = readingEntry
    const [word, reading, gloss] = bank.find(row => row !== readingEntry)
    const [blank, sentence] = shuffleList(rules.filter(row => +row[0] === lesson))
    const listening = Math.random() < 0.4
    const items = []
    if (lesson <= 2) {
      const script = lesson === 1 ? 'hira' : 'kata'
      items.push(card(kanaLab.practice(script, pick(['basic', 'similar', 'words']), pick(['choice', 'reverse'])), 10))
    }
    items.push({
      title: 'Choose the meaning', prompt: lesson <= 2 ? word + '（' + reading + '）' : word,
      answer: gloss.replaceAll('-', ' '),
      choices: choices(gloss, bank.map(row => row[2])).map(value => value.replaceAll('-', ' ')),
      why: word + '（' + reading + '） means ' + gloss.replaceAll('-', ' ') + '.', drill: 5
    }, ...(lesson>=3?[{
      title: 'Choose the reading', prompt: second, answer: kana,
      choices: choices(kana, kanjiFor([lesson]).map(entry=>entry.word[1])),
      why: second + ' is read ' + kana + ' and means ' + meaning.replaceAll('-', ' ') + '.', drill: 4
    }]:[]), card(make(blank, true), 1),
    card(passageCard(lesson, listening), listening ? 6 : 3),
    card(make(sentence), 2))
    return items
  }

  if (lesson === 13) {
    const first = card(lab(16), 16)
    const second = card(lab(16), 16)
    const sound = card(lab(17), 17)
    const [description, model, why] = pick([
      ['Your heart is pounding before a speech.', 'スピーチの前にむねがどきどきします。', 'どきどき depicts a pounding heartbeat. Show what triggers it with a time phrase.'],
      ['Rain is falling heavily outside.', '外では雨がざあざあふっています。', 'ざあざあ evokes heavy rain. しとしと suggests a much gentler drizzle.'],
      ['A child is smiling happily.', 'こどもがにこにこわらっています。', 'にこにこ shows a cheerful expression and modifies the way the child smiles.'],
      ['You slept soundly last night.', 'きのうの夜はぐっすりねました。', 'ぐっすり describes the depth of sleep. Use a past ending for last night.']
    ])
    const [context, effect] = pick([
      ['ほしがきらきらひかっています','Describes how the stars shine'],
      ['雨がしとしとふっています','Describes how the rain falls'],
      ['いもうとがすらすら読みます','Describes how the speaker’s sister reads']
    ])
    const items = [first, sound]
    if (second.answer !== first.answer) items.push(second)
    items.push({
      title: 'Identify the function',
      prompt: 'What does the ideophone do here?\n' + context,
      answer: effect,
      choices: shuffleList([effect, 'Marks the subject', 'Signals past tense', 'Names the object']),
      why: 'The ideophone modifies the verb adverbially. きらきら depicts sparkling light, しとしと evokes a gentle drizzle and すらすら expresses fluency.', drill: 16
    }, {
      title: 'Write a sentence using an ideophone', prompt: description, answer: model, why, drill: 17
    })
    return items
  }

  if (lesson === 14) {
    const first = card(lab(12), 12)
    const second = card(lab(12), 12)
    const [, prompt, answer, why, title, , { chunks }] = lab(18)
    const [s, o, v] = chunks.map(chunk => chunk[0])
    const [person, object, verb] = chunks.map(chunk => chunk[1])
    const [location, model] = pick([
      ['school', '学生が学校で作文を書きました。'],
      ['the café', '友だちがきっさてんでおちゃを飲みました。'],
      ['home', 'いもうとが家で本を読みました。']
    ])
    const place = pick(['としょかん','学校','家'])
    const items = [first]
    if (second.answer !== first.answer) items.push(second)
    items.push({
      title, prompt: prompt + '\n' + pick([[o,s,v], [v,o,s], [s,v,o], [o,v,s]]).join('　/　'),
      answer, why, aliases: [s,person].flatMap(a => [o,object].flatMap(b => [v,verb].map(c => a+b+c))), drill: 18
    }, {
      title: 'Repair the location marker',
      prompt: 'Replace に with the particle marking where the action happens.\n' + place + 'に新聞を読みます。',
      answer: 'で', aliases: [place + 'で新聞を読みます。'], why: place + 'で新聞を読みます。\nUse で for the location of reading. Compare ' + place + 'に新聞があります, where に marks the location of an object.', drill: 12
    }, {
      title: 'Write your own SOV sentence',
      prompt: 'Say who did what at ' + location + '. Include the place with で. Use が, を and polite past tense.',
      answer: model,
      why: 'Name the person with が, the setting with で, the direct object with を and the action with a verb ending in ました. Check that the verb fits the object.', drill: 18
    })
    return items
  }

  if (lesson === 15) {
    const [fact, subject] = pick([['じゅぎょうは九時からです', 'the start time'], ['明日は休みです', 'the day off'], ['しけんは金曜日です', 'the exam date']])
    const shared = Math.random() < 0.5
    const feature = pick(['ね', 'よ'])
    const count = pick([3, 5, 6, 8])
    const rate = count * 2
    const outline = topic => {
      const item = card(essayCard(topic), 7)
      item.title = topic === 'particles' ? 'Outline · Sentence-final particles' : 'Outline · Mini study'
      item.prompt = 'Sketch a four-point outline.\n' + item.prompt
      return item
    }
    return [{
      title: 'Choose the most natural ending',
      prompt: (shared ? 'You both know about ' + subject + '. Invite agreement.' : 'Your classmate is unsure about ' + subject + '. Tell them what you just confirmed.') + '\n' + fact + '＿。',
      answer: shared ? 'ね' : 'よ', choices: shuffleList(['ね','よ']),
      why: 'ね invites alignment with a shared understanding. よ presents information to the listener. Context and intonation affect both readings.', drill: 7
    }, outline('particles'), {
      title: 'Compare samples fairly',
      prompt: 'A speaker used sentence-final ' + feature + ' in ' + count + ' of 50 utterances with a friend. What is the rate per 100 utterances?',
      answer: String(rate), choices: choices(String(rate), [String(count), String(count / 2), String(100 - rate)]),
      why: 'Divide occurrences by eligible utterances and multiply by 100. Here ' + count + ' ÷ 50 × 100 = ' + rate + '. Apply the same coding rule to both groups.', drill: 7
    }, outline('study')]
  }
  throw new RangeError('Choose a chapter from 1 to 15.')
}
