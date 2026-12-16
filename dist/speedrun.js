(() => {
  const panel = document.getElementById('speedrun')
  const launch = document.getElementById('speedBtn')
  const topics = {
    mixed: 'Mixed practice',
    course: 'Genki 6–12',
    grammar: 'Grammar',
    forms: 'Conjugations',
    sov: 'Sentence order',
    kana: 'Hiragana & katakana',
    kanji: 'Kanji',
    words: 'Word classes & ideophones',
    particles: 'Particles'
  }
  const durations = [30, 60, 120]
  const settingsKey = 'kotoba.speedrun.settings'
  const settings = readStorage(settingsKey, {})
  let topic = Object.hasOwn(topics, settings.topic) ? settings.topic : 'mixed'
  let seconds = durations.includes(settings.seconds) ? settings.seconds : 60
  const bests = new Map()
  const recent = new Set()
  let round
  let timer
  let advance

  panel.setAttribute('aria-label', 'Speedrun')
  panel.innerHTML = `
    <div class="sr-head">
      <strong>Speedrun</strong>
      <button type="button" class="sr-exit">Close</button>
    </div>
    <div class="sr-body"></div>`
  const body = panel.querySelector('.sr-body')
  const exit = panel.querySelector('.sr-exit')
  const find = selector => body.querySelector(selector)

  function setView(markup) {
    body.innerHTML = markup
    panel.scrollTop = 0
    find('h2').focus({ preventScroll: true })
  }

  function bestKey() {
    return 'kotoba.speedrun.best.' + topic + '.' + seconds
  }

  function best() {
    const key = bestKey()
    return Math.max(bests.get(key) || 0, Number(readStorage(key, 0)) || 0)
  }

  function setup() {
    exit.textContent = 'Close'
    setView(`
      <h2 tabindex="-1">Race the clock</h2>
      <p>Each correct answer earns one point. A miss resets your streak. Review your mistakes after the round.</p>
      <label>Topic<select class="sr-topic"></select></label>
      <fieldset>
        <legend>Duration</legend>
        <div class="sr-times"></div>
      </fieldset>
      <div class="sr-record"></div>
      <button class="primary sr-start">Start round</button>
      <small>Tap a choice or use keys 1–4. Speedrun scores stay separate from your study progress.</small>`)
    const select = find('.sr-topic')
    for (const [value, label] of Object.entries(topics)) {
      select.add(new Option(label, value, false, value === topic))
    }
    const showBest = () => {
      const record = best()
      find('.sr-record').textContent = record
        ? 'Personal best · ' + record + ' correct'
        : 'Play a full round to set your first record.'
    }
    select.onchange = () => {
      topic = select.value
      showBest()
    }
    for (const duration of durations) {
      const label = document.createElement('label')
      const radio = document.createElement('input')
      radio.type = 'radio'
      radio.name = 'speedDuration'
      radio.checked = seconds === duration
      radio.onchange = () => {
        seconds = duration
        showBest()
      }
      label.append(radio, duration + ' sec')
      find('.sr-times').append(label)
    }
    showBest()
    find('.sr-start').onclick = start
  }

  function stop() {
    clearInterval(timer)
    clearTimeout(advance)
    round = null
  }

  function start() {
    stop()
    persist(settingsKey, { topic, seconds })
    exit.textContent = 'End round'
    setView(`
      <div class="sr-stats">
        <div><small>Time left</small><b role="timer"></b></div>
        <div><small>Correct</small><b class="sr-points">0</b></div>
        <div><small>Streak</small><b class="sr-streak">0</b></div>
      </div>
      <div class="sr-track"><div></div></div>
      <div class="sr-question" aria-live="polite">
        <small></small>
        <h2 tabindex="-1"></h2>
      </div>
      <div class="sr-options"></div>
      <div class="sr-feedback" role="status"></div>`)
    round = {
      end: Date.now() + seconds * 1000,
      score: 0, streak: 0, longest: 0, misses: [], locked: true
    }
    timer = setInterval(tick, 100)
    tick()
    showCard()
  }

  function tick() {
    if (!round) return
    const left = round.end - Date.now()
    if (left <= 0) return finish()
    const time = Math.ceil(left / 1000)
    const display = find('[role=timer]')
    display.textContent = Math.floor(time / 60) + ':' + String(time % 60).padStart(2, '0')
    display.classList.toggle('sr-urgent', time <= 10)
    find('.sr-track div').style.transform = 'scaleX(' + left / (seconds * 1000) + ')'
  }

  function showCard() {
    if (!round) return
    if (Date.now() >= round.end) return finish()
    const card = getChallengeCard(topic, recent)
    const [, prompt, , , title, , meta] = card
    recent.delete(prompt)
    recent.add(prompt)
    if (recent.size > 80) recent.delete(recent.values().next().value)
    round.card = card
    round.locked = false
    find('.sr-question small').textContent = title
    const heading = find('h2')
    heading.textContent = prompt
    heading.classList.toggle('sr-glyph', prompt.length <= 4)
    heading.focus({ preventScroll: true })
    const answers = find('.sr-options')
    answers.replaceChildren()
    answers.classList.toggle('sr-long', meta.options.some(label => label.length > 12))
    const feedback = find('.sr-feedback')
    feedback.textContent = ''
    feedback.classList.remove('sr-error')
    meta.options.forEach((value, i) => {
      const b = document.createElement('button')
      const shortcut = document.createElement('kbd')
      shortcut.textContent = i + 1
      b.append(shortcut, value)
      b.onclick = () => answer(card, value)
      answers.append(b)
    })
    panel.scrollTop = 0
  }

  function answer(card, choice) {
    if (!round || round.locked || card !== round.card) return
    if (Date.now() >= round.end) return finish()
    round.locked = true
    const [, prompt, key, why, title, , meta] = card
    const right = choice === key
    const feedback = find('.sr-feedback')
    if (right) {
      round.score++
      round.streak++
      round.longest = Math.max(round.longest, round.streak)
      feedback.textContent = round.streak > 1 ? 'Correct · ' + round.streak + ' in a row' : 'Correct · +1'
    } else {
      round.misses.push({ prompt, key, choice, why, title })
      round.streak = 0
      feedback.classList.add('sr-error')
      feedback.textContent = 'Answer · ' + key
    }
    find('.sr-points').textContent = round.score
    find('.sr-streak').textContent = round.streak
    const buttons = find('.sr-options').children
    meta.options.forEach((value, i) => {
      buttons[i].disabled = true
      if (value === key) buttons[i].classList.add('sr-right')
      else if (value === choice) buttons[i].classList.add('sr-wrong')
    })
    advance = setTimeout(showCard, right ? 350 : 1050)
  }

  function review(misses) {
    const list = find('.sr-review')
    if (!misses.length) return
    const label = document.createElement('strong')
    label.textContent = 'Review misses · ' + misses.length
    list.append(label)
    for (const { prompt, key, choice, why, title } of misses) {
      const detail = document.createElement('details')
      const summary = document.createElement('summary')
      summary.textContent = prompt
      const task = document.createElement('small')
      task.textContent = title
      const correction = document.createElement('p')
      correction.textContent = 'Your choice · ' + choice + '\nCorrect answer · ' + key
      const note = document.createElement('p')
      note.textContent = why
      detail.append(summary, task, correction, note)
      list.append(detail)
    }
  }

  function finish() {
    if (!round) return
    const { end, score, longest, misses } = round
    stop()
    const complete = Date.now() >= end
    const record = complete && score > best()
    if (record) {
      bests.set(bestKey(), score)
      persist(bestKey(), score)
    }
    const count = score + misses.length
    const accuracy = count ? Math.round(score * 100 / count) + '%' : '–'
    const heading = complete ? (record ? 'New personal best' : 'Time’s up') : 'Round ended early'
    exit.textContent = 'Close'
    setView(`
      <small>${topics[topic]} · ${seconds} sec</small>
      <h2 tabindex="-1">${heading}</h2>
      <div class="sr-stats">
        <div><small>Correct</small><b>${score}/${count}</b></div>
        <div><small>Accuracy</small><b>${accuracy}</b></div>
        <div><small>Best streak</small><b>${longest}</b></div>
      </div>
      <p>${complete ? 'Personal best · ' + best() + ' correct' : 'Only full rounds count toward personal bests.'}</p>
      <nav><button class="primary sr-again">Play again</button><button class="sr-change">Change settings</button></nav>
      <div class="sr-review"></div>`)
    find('.sr-again').onclick = start
    find('.sr-change').onclick = setup
    review(misses)
  }

  panel.addEventListener('keydown', event => {
    if (!round || event.ctrlKey || event.altKey || event.metaKey || event.repeat) return
    if (!/^[1-4]$/.test(event.key)) return
    event.preventDefault()
    const options = round.card[6].options
    const index = Number(event.key) - 1
    if (index < options.length) answer(round.card, options[index])
  })
  exit.onclick = () => round ? finish() : panel.close()
  panel.addEventListener('close', stop)
  launch.addEventListener('click', () => {
    panel.showModal()
    setup()
  })
})()
