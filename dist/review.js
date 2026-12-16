// Quick review reads course results but never writes practice or exam scores.
(() => {
  const panel = document.getElementById('quickReview')
  const launch = document.getElementById('reviewBtn')
  const chapters = [...earlyLessons, ...laterLessons, ...examLessons]
  const bank = new Map()
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      for (const check of step.checks) {
        bank.set(check.prompt, {chapter, step, check})
      }
    }
  }

  // A weak section contributes its missed checks first, then its other checks.
  // An unsuccessful chapter challenge also makes that chapter eligible.
  function weaknesses() {
    const saved = readStorage('japc11.learn.v1', {})?.chapters
    const ranks = new Map()
    for (const chapter of chapters) {
      const row = saved?.[chapter.id]
      if (!row) continue
      function missed(title) {
        const first = row.results?.[title]
        const latest = first?.latest || first
        return latest?.right < latest?.total
      }
      const challenge = missed('Chapter challenge')
      for (const step of chapter.steps) {
        const attempt = row.sessions?.[step.title]
        const misses = new Set(attempt?.misses?.map(i => attempt.questions?.[i]?.prompt))
        if (!misses.size && !missed(step.title) && !challenge) continue
        for (const {prompt} of step.checks) {
          ranks.set(prompt, misses.has(prompt) ? 0 : misses.size || missed(step.title) ? 1 : 2)
        }
      }
    }
    return ranks
  }

  let previous = new Set()
  function pool(scope, ranks) {
    const possible = [...bank.keys()].filter(prompt => {
      const {chapter} = bank.get(prompt)
      if (scope === 'weak') return ranks.has(prompt)
      if (scope === 'focus') return laterLessons.includes(chapter)
      if (scope === 'skills') return examLessons.includes(chapter)
      return scope === 'all' || chapter.id === Number(scope)
    })
    const freshness = (a,b) => Number(previous.has(a)) - Number(previous.has(b))
    if (scope === 'weak') return shuffleList(possible).sort((a,b) => ranks.get(a) - ranks.get(b) || freshness(a,b))

    // Sample different sections before taking two questions on the same form.
    const steps = new Set()
    const first = [], rest = []
    for (const prompt of shuffleList(possible).sort(freshness)) {
      const {step} = bank.get(prompt)
      if (steps.has(step)) rest.push(prompt)
      else first.push(prompt)
      steps.add(step)
    }
    return first.concat(rest).sort(freshness)
  }

  const storage = 'japc11.quickReview.v1'
  let run, scope = 'focus', count = 10
  try {
    const saved = restoreStudySpelling(JSON.parse(sessionStorage.getItem(storage)))
    if (saved && saved.prompts.length && saved.prompts.every(q => bank.has(q))) {
      run = saved
      previous = new Set(run.prompts)
      scope = run.scope
      count = run.count
    }
  } catch { /* Browser storage can be disabled. Keep the current round in memory. */ }

  function save() {
    try {
      if (run) sessionStorage.setItem(storage, JSON.stringify(run))
      else sessionStorage.removeItem(storage)
    } catch { /* Closing the dialog still preserves a round while the page is open. */ }
  }

  function el(parent, tag, text='', className='') {
    const node = document.createElement(tag)
    node.textContent = text
    node.className = className
    parent.append(node)
    return node
  }
  function action(parent, title, handle, style='') {
    const b = el(parent, 'button', title, style)
    b.type = 'button'
    b.onclick = handle
    return b
  }
  const header = el(panel, 'div', '', 'qr-head')
  el(header, 'strong', 'Quick review')
  action(header, 'Close', () => panel.close())
  const body = el(panel, 'div', '', 'qr-main')
  let keys = []
  function reset() {
    keys = []
    body.replaceChildren()
    panel.scrollTop = 0
  }
  function heading(text) {
    const h = el(body,'h2',text)
    h.tabIndex = -1
    h.focus({preventScroll:true})
  }
  function setup() {
    run = null
    save()
    reset()
    heading('What do you want to review?')
    const ranks = weaknesses()
    const label = el(body, 'label', 'Topic')
    const select = el(label, 'select')
    const scopes = [
      ['focus', 'Genki I · Lessons 6–12'],
      ['skills', 'JAPC11 · Exam skills'],
      ['all', 'All lessons and exam skills'],
      ['weak', 'Missed sections']
    ]
    for (const [value,name] of scopes) {
      const option = new Option(name, value)
      option.disabled = value === 'weak' && !ranks.size
      select.add(option)
    }
    const group = el(select, 'optgroup')
    group.label = 'One chapter'
    for (const c of chapters) group.append(new Option(c.id + ' · ' + c.title, c.id))
    if (scope === 'weak' && !ranks.size) scope = 'focus'
    select.value = scope
    const hint = el(body,'small')
    const picker = el(body, 'fieldset')
    el(picker,'legend','Questions')
    const sizes = el(picker,'div','','qr-sizes')
    for (const length of [5,10,20]) {
      const size = el(sizes,'label')
      const radio = el(size,'input')
      radio.type = 'radio'
      radio.name = 'qr-size'
      radio.checked = count === length
      radio.onchange = () => { count = length; update() }
      el(size,'span', String(length))
    }
    const note = el(body,'p','','qr-note')
    const start = action(body, '', () => {
      const prompts = pool(scope, ranks).slice(0,count)
      if (!prompts.length) return
      previous = new Set(prompts)
      run = {scope, count, prompts, first:{}, remaining:[], retry:false}
      beginRound(prompts.map((_, i) => i))
    }, 'primary')
    function update() {
      scope = select.value
      const available = pool(scope, ranks).length
      hint.textContent = scope === 'weak' ? 'Uses your latest guided results, starting with missed questions.'
        : !ranks.size ? 'Missed sections unlock after you miss a question in Learn.' : ''
      note.textContent = (available < count ? 'Only ' + available + ' unique questions available. ' : '') +
        'Check each answer, then retry misses. Scores stay separate from Learn, drills and mocks.'
      start.textContent = 'Start · ' + Math.min(count, available) + ' questions'
      start.disabled = !available
    }
    select.onchange = update
    update()
  }

  function beginRound(ids) {
    run.order = shuffleList(ids)
    run.remaining = []
    run.index = 0
    prepare()
  }
  function prepare() {
    const {check} = bank.get(run.prompts[run.order[run.index]])
    run.choices = shuffleList([check.answer, ...check.wrong])
    run.choice = null
    save()
    question()
  }
  function question() {
    reset()
    const {order, index, choice, retry} = run
    const id = order[index]
    const {chapter,step,check} = bank.get(run.prompts[id])
    const answered = choice !== null
    const position = (retry ? 'Retry ' : 'Question ') + (index + 1) + ' of ' + order.length
    const top = el(body, 'div', '', 'qr-top')
    el(top,'strong',position)
    el(top,'small','Chapter ' + chapter.id)
    const meter = el(body,'progress')
    meter.max = order.length
    meter.value = index + Number(answered)
    meter.setAttribute('aria-label','Questions answered this round')
    heading(check.prompt)
    const options = el(body,'div','','qr-options')
    for (const [i,value] of run.choices.entries()) {
      const b = action(options,'',() => {
        if (run.choice !== null) return
        run.choice = value
        if (!retry) run.first[id] = value
        if (value !== check.answer) run.remaining.push(id)
        save()
        question()
      })
      const key = el(b,'kbd',String(i+1))
      key.setAttribute('aria-hidden','true')
      el(b,'span',value)
      b.disabled = answered
      if (answered) {
        if (value === check.answer) b.className = 'qr-right'
        else if (value === choice) b.className = 'qr-wrong'
      } else keys.push(b)
    }
    if (answered) {
      const right = choice === check.answer
      const result = el(body,'div','','qr-feedback' + (right ? '' : ' qr-miss'))
      result.setAttribute('role','status')
      el(result,'strong',right ? 'Correct' : 'Answer · ' + check.answer)
      el(result,'p',check.why)
      const details = el(result,'details')
      el(details,'summary',step.title)
      el(details,'p',step.teach)
      el(details,'p',step.example).lang = 'ja'
      el(details,'p',step.translation)
      const finish = index+1 === order.length
      const b = action(body,finish ? 'See results' : 'Next question', () => {
        run.index++
        if (finish) { save(); results() }
        else prepare()
      },'primary')
      b.focus({preventScroll:true})
      b.scrollIntoView({block:'nearest'})
    } else {
      el(body,'small','Choose an answer or press a number key. Close to pause.','qr-hint')
    }
    const exit = el(body,'div','','qr-exit')
    action(exit,'Change set',() => {
      keys = []
      exit.replaceChildren()
      el(exit,'span','Discard this set?')
      action(exit,'Keep going',question).focus()
      action(exit,'Discard',setup)
    })
  }
  function results() {
    reset()
    const {prompts, first, remaining} = run
    const misses = prompts.map((q,id) => ({...bank.get(q), id})).filter(x => first[x.id] !== x.check.answer)
    const correct = prompts.length - misses.length
    el(body,'small','First try · ' + Math.round(100 * correct / prompts.length) + '%')
    heading(correct + ' of ' + prompts.length + ' correct')
    if (misses.length) {
      const message = remaining.length ? remaining.length + ' to retry. Your first score stays the same.' : 'You cleared every missed question on review.'
      el(body,'p',message)
    }
    const actions = el(body,'nav')
    if (remaining.length) action(actions, 'Retry misses', () => {
      run.retry = true
      beginRound(remaining)
    }, 'primary')
    action(actions,'New set',setup,remaining.length ? '' : 'primary')
    if (misses.length) el(body,'h3','Review by question')
    for (const {chapter,step,check,id} of misses) {
      const row = el(body,'details','','qr-row')
      el(row,'summary',check.prompt)
      el(row,'p','First choice · ' + first[id])
      el(row,'strong','Answer · ' + check.answer)
      el(row,'p',check.why)
      action(row,'Open lesson · ' + step.title, () => {
        panel.close()
        window.openStudySection(chapter.id,step.title)
      })
    }
  }
  panel.addEventListener('keydown',e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.isComposing || !/^[1-9]$/.test(e.key)) return
    const b = keys[Number(e.key)-1]
    if (b) { e.preventDefault(); b.click() }
  })
  launch.addEventListener('click', () => {
    panel.showModal()
    if (!run) setup()
    else if (run.index === run.order.length) results()
    else question()
  })
})()
