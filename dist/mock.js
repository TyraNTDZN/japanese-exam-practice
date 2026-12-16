(() => {
  const panel = document.getElementById('mock')
  const launch = document.getElementById('mockBtn')
  const storageKey = 'kotoba.mock.v1'
  const names = ['Grammatik 2', 'Satsmönster', 'Reading & writing']
  const lengths = { full: [45, 25, 20], short: [8, 4, 3] }
  const lessons = [6, 7, 8, 9, 10, 11, 12]
  let saved = true
  let clock
  let run
  let history = {}
  let corrections = {}
  let recentKind
  panel.setAttribute('aria-label', 'Timed JAPC11 practice')

  try {
    const data = restoreStudySpelling(JSON.parse(localStorage.getItem(storageKey)))
    run = data?.run
    history = data?.history || {}
    corrections = data?.corrections || {}
    recentKind = data?.recentKind
  } catch {
    saved = false
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ run, history, corrections, recentKind }))
    } catch {
      saved = false
    }
  }

  function paperItem([, prompt, answer, why, task, , meta]) {
    const chunks = meta?.chunks
    let options = meta?.options || []
    if (chunks?.length) {
      options = shuffleList(chunks.map(x => x[0]))
      if (options.join('') === answer) options.reverse()
    }
    const question = options.length ? prompt + '\n' + options.join('　/　') : prompt
    return { task, question, answer, why }
  }

  function generatePaper(short) {
    // Use a different grammar target for each blank and each translation.
    const pool = shuffleList(rules.filter(row => lessons.includes(+row[0])))
    // Represent all seven focus lessons on a long paper before sampling extras.
    const prompts = []
    for (const lesson of shuffleList(lessons).slice(0, short ? 2 : lessons.length)) {
      const index = pool.findIndex(row => +row[0] === lesson)
      prompts.push(...pool.splice(index, 1))
    }
    if (!short) prompts.push(...pool.splice(0, 3))
    const grammar = []
    const used = new Set()
    const counts = short ? [2, 2, 1, 1, 1, 1] : [7, 7, 5, 3, 4, 4]
    counts.forEach((count, i) => {
      const mode = [11, 12, 16, 17, 18, 19][i]
      for (let n = 0; n < count; n++) {
        let card
        for (let retry = 0; retry < 30; retry++) {
          card = lab(mode, lessons)
          if (!used.has(card[1])) break
        }
        used.add(card[1])
        grammar.push(paperItem(card))
      }
    })
    for (const rule of pool.splice(0, short ? 1 : 6)) {
      grammar.push(paperItem(make(rule, true)))
    }
    const patterns = shuffleList(prompts).map(rule => paperItem(make(rule)))
    const reading = shuffleList(lessons).slice(0, short ? 1 : 4)
      .map(lesson => paperItem(passageCard(lesson, false)))
    const [city, destination] = pick([['Kyoto','きょうと'], ['Osaka','おおさか'], ['Tokyo','東京'], ['Hiroshima','ひろしま']])
    const [meal, food] = pick([['breakfast','あさごはん'], ['lunch','ひるごはん'], ['dinner','ばんごはん']])
    const [day, weekday] = pick([['Saturday','土曜日'], ['Sunday','日曜日'], ['Monday','月曜日']])
    const writing = pick([
      ['Give two examples of things you did last ' + day + ' using たり.', 'せんしゅうの' + weekday + 'は本を読んだり、映画を見たりしました。', 'Use two plain past forms with り and finish with しました.'],
      ['Say you have been to ' + city + ' before.', destination + 'に行ったことがあります。', 'Express experience with the plain past followed by ことがあります.'],
      ['Say you have not eaten ' + meal + ' yet.', 'まだ' + food + 'を食べていません。', 'Use まだ with the negative of ている.']
    ])
    const second = pick([
      ['Explain what you intend to do next ' + day + ' using つもり.', 'らいしゅうの' + weekday + 'は友だちに会うつもりです。', 'Use the dictionary form followed by つもりです for an intention.'],
      ['Give a tired friend one piece of advice.', '今日は早くねたほうがいいです。', 'For a positive suggestion use the plain past followed by ほうがいいです.'],
      ['Invite a friend to join you for ' + meal + '.', 'いっしょに' + food + 'を食べませんか。', 'A polite negative question with ませんか makes an invitation.']
    ])
    for (const [question, answer, why] of (short ? [writing] : [writing, second])) {
      reading.push({ task: 'Write a complete sentence in Japanese', question, answer, why })
    }
    return [shuffleList(grammar), patterns, reading]
  }

  const style = document.createElement('style')
  style.textContent = `
    #mock { box-sizing:border-box; width:min(94vw,760px); max-height:90dvh; padding:0; border:0; border-radius:20px; color:inherit; background:#fff; overflow:auto; overscroll-behavior:contain }
    #mock::backdrop { background:rgba(14,32,55,.48) }
    #mock .mock-head { position:sticky; top:0; z-index:1; padding:12px 18px; border-bottom:1px solid #dfe5ec; background:white; display:flex; align-items:center; gap:10px; flex-wrap:wrap }
    #mock .mock-head b { flex:1 }
    #mock .mock-clock { font:600 19px/1.5 system-ui; font-variant-numeric:tabular-nums }
    #mock .mock-body { padding:clamp(16px,4vw,32px); line-height:1.55; overflow-wrap:anywhere }
    #mock .mock-body h2 { font-size:clamp(22px,4vw,30px); line-height:1.25; margin:0 0 15px }
    #mock .mock-rows { padding:10px 0 18px; display:grid; gap:10px }
    #mock .mock-rows div { display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; border-bottom:1px solid #e1e6eb; padding:6px 0 }
    #mock .mock-item { padding:16px 0; border-top:1px solid #dde4ea; scroll-margin-top:135px }
    #mock .mock-item:focus { outline:2px solid var(--jade); outline-offset:3px }
    #mock .mock-item[data-mark="0"] .mock-key { background:#fff1e9 }
    #mock .mock-head button { font-size:14px; padding:7px 10px }
    #mock .mock-repair { background:#f6f7f1; padding:14px; border-radius:14px; margin:14px 0 }
    #mock .mock-repair summary { font-size:15px }
    #mock .mock-repair .mock-item { border:0; padding-bottom:0 }
    #mock .mock-clock[data-urgent=true] { color:#a03e24 }
    #mock button { min-height:42px }
    #mock p { white-space:pre-line; margin:8px 0 14px; font-size:16px }
    #mock .mock-item p:first-of-type { font-size:18px }
    #mock .mock-key { background:#edf6f1; padding:14px; border-radius:12px; line-height:1.55; white-space:pre-line }
    #mock .mock-actions { display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin:12px 0 }
    #mock .mock-actions [aria-pressed=true] { border-color:#174d46; color:white; background:#174d46 }
    #mock button:disabled { opacity:.5; cursor:default }
    #mock small { font-size:14px }
  `
  document.head.append(style)

  function add(parent, tag, content, className) {
    const element = document.createElement(tag)
    element.textContent = content
    if (className) element.className = className
    parent.append(element)
    return element
  }

  function button(parent, label, action, primary = false) {
    const b = add(parent, 'button', label, primary ? 'primary' : '')
    b.type = 'button'
    b.onclick = action
    return b
  }

  function start(kind) {
    run = { kind, sections: generatePaper(kind === 'short'), index: 0 }
    beginSection()
  }

  function beginSection() {
    run.offset = 0
    run.ends = Date.now() + lengths[run.kind][run.index] * 60000
    run.phase = 'paper'
    save()
    render()
  }

  function summary(body, kind, scores) {
    const rows = add(body, 'div', '', 'mock-rows')
    names.forEach((name, i) => {
      const row = add(rows, 'div', '')
      add(row, 'span', name)
      const display = scores ? scoreLine(...scores[i]) : lengths[kind][i] + ' min'
      add(row, 'b', display)
    })
    if (scores) {
      const total = scores.reduce((sum, item) => [sum[0] + item[0], sum[1] + item[1]], [0, 0])
      add(body, 'b', 'Total · ' + scoreLine(...total))
    }
  }

  function scoreLine(correct, count) {
    return correct + '/' + count + ' · ' + Math.round(100 * correct / count) + '%'
  }

  function showCorrections(body, kind) {
    const groups = corrections[kind]
    if (!groups) return
    const order = [0, 1, 2].filter(i => groups[i].length)
    const rate = i => history[kind][i][0] / history[kind][i][1]
    order.sort((a, b) => rate(a) - rate(b))
    if (!order.length) {
      add(body, 'p', 'Full marks. All three sections are complete.')
      return
    }
    const box = add(body, 'div', '', 'mock-repair')
    add(box, 'b', 'Start with ' + names[order[0]])
    add(box, 'p', 'Retry each question on paper before opening its model answer. Your mock score stays separate.')
    for (const section of order) {
      const missed = groups[section]
      const details = add(box, 'details', '')
      add(details, 'summary', names[section] + ' · ' + missed.length + ' missed')
      const queue = shuffleList(missed)
      const holder = add(details, 'div', '')
      let index = 0
      function draw() {
        holder.replaceChildren()
        const item = queue[index]
        add(holder, 'small', 'Retry ' + (index + 1) + ' of ' + queue.length)
        const row = showQuestion(holder, item, item.number - 1)
        const key = add(row, 'div', item.answer + '\n' + item.why, 'mock-key')
        key.hidden = true
        const actions = add(row, 'div', '', 'mock-actions')
        const reveal = button(actions, 'Check answer', () => {
          key.hidden = false
          reveal.hidden = true
        }, true)
        if (queue.length > 1) {
          button(actions, 'Next miss', () => {
            index = (index + 1) % queue.length
            draw()
          })
        }
      }
      draw()
    }
  }

  function home(body) {
    add(body, 'h2', 'Timed paper mock')
    add(body, 'p', 'Use paper and a pen. Work closed-book. Each section starts when you’re ready. Closing the mock keeps the timer running. Mark all three sections at the end.')
    summary(body, 'full')
    const actions = add(body, 'div', '', 'mock-actions')
    button(actions, 'Start 90 min', () => start('full'), true)
    button(actions, 'Start 15 min', () => start('short'))
    add(body, 'small', 'Short version · 8 min grammar, 4 min patterns and 3 min reading and writing.')
    const order = recentKind === 'short' ? ['short', 'full'] : ['full', 'short']
    for (const kind of order) {
      if (!history[kind]) continue
      add(body, 'h3', kind === 'full' ? 'Last 90-minute mock' : 'Last 15-minute mock')
      summary(body, kind, history[kind])
      showCorrections(body, kind)
    }
    add(body, 'p', 'Original practice questions · 75% practice target · One point per item. Mock scores are separate from regular drills.')
  }

  function sectionDone() {
    run.offset = 0
    run.phase = run.index < 2 ? 'break' : 'mark'
    save()
    render()
  }

  function showQuestion(body, item, i) {
    const row = add(body, 'div', '', 'mock-item')
    add(row, 'small', (i + 1) + '. ' + item.task)
    add(row, 'p', item.question)
    return row
  }

  function paper(body, head) {
    const count = run.sections[run.index].length
    add(body, 'h2', names[run.index])
    add(body, 'p', count + ' items · Write your answers on paper. Use a fresh page for each section.')
    run.sections[run.index].forEach((item, i) => showQuestion(body, item, i))
    const actions = add(body, 'div', '', 'mock-actions')
    const finish = button(actions, 'Finish section early', () => {
      finish.hidden = true
      confirm.hidden = false
      cancel.hidden = false
    }, true)
    const cancel = button(actions, 'Keep working', () => {
      finish.hidden = false
      confirm.hidden = true
      cancel.hidden = true
    })
    const confirm = button(actions, 'End this section now', sectionDone, true)
    confirm.hidden = cancel.hidden = true
    const timer = add(head, 'span', '', 'mock-clock')
    timer.setAttribute('role', 'timer')
    function tick() {
      const left = Math.ceil((run.ends - Date.now()) / 1000)
      if (left <= 0) return sectionDone()
      timer.dataset.urgent = left <= 60
      timer.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0')
    }
    clock = setInterval(tick, 500)
    tick()
  }

  function mark(body, head) {
    add(body, 'h2', 'Mark your paper')
    add(body, 'p', 'Give one point for each complete, correct answer. Accept alternatives with the same meaning and requested grammar. Mark blanks as missed.')
    const all = run.sections.flat()
    const rows = []
    const finish = document.createElement('button')
    const progress = button(head, '', () => {
      const missing = all.findIndex(item => item.mark === undefined)
      const target = rows[missing] || finish
      target.scrollIntoView({block: 'center'})
      target.focus({preventScroll:true})
    })
    function update() {
      const done = all.filter(item => item.mark !== undefined).length
      progress.textContent = done === all.length ? 'Go to results' : (all.length - done) + ' unmarked ↓'
      finish.disabled = done < all.length
      finish.textContent = finish.disabled ? 'Mark ' + (all.length - done) + ' more to finish' : 'Save results'
    }
    run.sections.forEach((items, section) => {
      add(body, 'h3', names[section])
      items.forEach((item, i) => {
        const row = showQuestion(body, item, i)
        rows.push(row)
        row.tabIndex = -1
        add(row, 'div', item.answer + '\n' + item.why, 'mock-key')
        const controls = add(row, 'div', '', 'mock-actions')
        function highlight() {
          row.dataset.mark = item.mark ?? ''
          for (const [n, b] of Array.from(controls.children).entries()) {
            b.setAttribute('aria-pressed', String(n === item.mark))
          }
        }
        ;['Missed', 'Correct'].forEach((label, n) => {
          button(controls, label, () => {
            item.mark = n
            highlight()
            update()
            save()
          })
        })
        highlight()
      })
    })
    finish.className = 'primary'
    finish.onclick = () => {
      recentKind = run.kind
      corrections[run.kind] = run.sections.map(items => items.flatMap((item, i) =>
        item.mark === 0 ? [{...item, number: i + 1}] : []
      ))
      history[run.kind] = run.sections.map(items => [items.filter(item => item.mark).length, items.length])
      run = null
      save()
      render()
    }
    body.append(finish)
    update()
  }

  function render() {
    clearInterval(clock)
    const offset = run?.offset || 0
    panel.scrollTop = 0
    panel.replaceChildren()
    const head = add(panel, 'div', '', 'mock-head')
    add(head, 'b', run?.phase === 'paper' ? 'Section ' + (run.index + 1) + ' / 3' : 'JAPC11 · Mock')
    const close = button(head, 'Close', () => panel.close())
    const body = add(panel, 'div', '', 'mock-body')
    if (!saved) add(body, 'p', 'Storage is unavailable. Keep this page open so you can finish.')
    if (!run) return home(body)
    if (run.phase === 'paper' && run.ends <= Date.now()) return sectionDone()
    if (run.phase === 'paper') {
      paper(body, head)
      head.append(close)
    } else if (run.phase === 'break') {
      add(body, 'h2', names[run.index] + ' complete')
      add(body, 'p', 'Next up · ' + names[run.index + 1] + ' · ' + lengths[run.kind][run.index + 1] + ' min')
      button(body, 'Start next section', () => {
        run.index++
        beginSection()
      }, true)
    } else {
      mark(body, head)
    }
    const controls = add(body, 'div', '', 'mock-actions')
    button(controls, 'Discard this attempt', () => {
      controls.replaceChildren()
      button(controls, 'Keep working', render)
      button(controls, 'Confirm discard', () => {
        run = null
        save()
        render()
      })
    })
    panel.scrollTop = offset
  }

  panel.addEventListener('scroll', () => {
    if (run && panel.open) run.offset = panel.scrollTop
  })
  launch.addEventListener('click', () => {
    panel.showModal()
    render()
  })
  panel.addEventListener('close', () => {
    clearInterval(clock)
    if (run) save()
  })
})()
