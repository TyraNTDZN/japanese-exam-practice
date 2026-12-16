;(() => {
  const panel = document.getElementById('handwriting')
  const launch = document.getElementById('writeBtn')
  panel.setAttribute('aria-labelledby', 'hwTitle')
  panel.innerHTML = `
    <nav class="dialogHead">
      <strong id="hwTitle">Word handwriting</strong>
      <button id="hwClose">Close</button>
    </nav>
    <div class="hw-layout">
      <div class="hw-prompt">
        <div class="hw-pickers">
          <label>Script
            <select id="hwScript">
              <option value="hira">Hiragana</option>
              <option value="kata">Katakana</option>
              <option value="kanji">Kanji</option>
            </select>
          </label>
          <label>Word
            <select id="hwWord"></select>
          </label>
        </div>
        <div class="hw-line">
          <span id="hwReading"></span>
          <button id="hwReveal" aria-expanded="false" aria-controls="hwModel">Show word</button>
        </div>
        <div id="hwSlots" role="group" aria-label="Select a character to edit"></div>
        <div id="hwModel" lang="ja" hidden></div>
      </div>
      <div class="hw-editor">
        <nav class="hw-position" aria-label="Character navigation">
          <button id="hwPrev" aria-label="Previous character">←</button>
          <strong id="hwPosition"></strong>
          <button id="hwNext" aria-label="Next character">→</button>
        </nav>
        <canvas width="320" height="320" id="hwBoard" lang="ja" aria-label="Character writing pad"></canvas>
        <nav class="hw-tools" aria-label="Drawing tools">
          <button id="hwUndo">Undo</button>
          <button id="hwClear">Clear</button>
          <button id="hwTrace" aria-pressed="false">Trace</button>
        </nav>
      </div>
      <div class="hw-actions">
        <nav>
          <button id="hwCheck">Check character</button>
          <button id="hwAll" class="primary">Check word</button>
        </nav>
        <div id="hwResult" role="status"></div>
        <nav>
          <button id="hwRedo">Redo word</button>
          <button id="hwAnother">Next word →</button>
        </nav>
        <small>Scores estimate shape. Check size and stroke order yourself.</small>
      </div>
    </div>`

  const get = id => panel.querySelector('#hw' + id)
  const script = get('Script')
  const wordMenu = get('Word')
  const board = get('Board')
  const context = board.getContext('2d')
  const sample = document.createElement('canvas')
  sample.lang = 'ja'
  sample.width = sample.height = 320
  const buffer = sample.getContext('2d', {willReadFrequently:true})
  const banks = {hira:[], kata:[], kanji:[]}
  for (const key of ['hira', 'kata']) {
    banks[key] = kanaLab.words[key].map(entry => ({
      text:entry[key], reading:entry.romaji, meaning:entry.meaning, tip:entry.help
    }))
  }
  for (const {word:[text,reading,meaning]} of kanjiEntries) {
    banks.kanji.push({text,reading,meaning:meaning.replaceAll('-', ' ')})
  }

  let deck = []
  let word
  let boxes = []
  let index = 0
  let pen = null
  let frame = null
  let tracing = false
  let showScore = false

  function ink(ctx, strokes) {
    ctx.strokeStyle = '#164940'
    ctx.lineWidth = 10
    ctx.lineCap = ctx.lineJoin = 'round'
    for (const stroke of strokes) {
      if (!stroke.length) continue
      ctx.beginPath()
      ctx.moveTo(...stroke[0])
      for (const point of stroke) ctx.lineTo(...point)
      ctx.stroke()
    }
  }

  function paintBoard() {
    frame = null
    const box = boxes[index]
    context.clearRect(0,0,320,320)
    if (tracing) {
      context.fillStyle = '#c9dcd5'
      drawGlyph(context,box.char)
    }
    ink(context,box.strokes)
  }

  function paint() {
    if (frame!==null) cancelAnimationFrame(frame)
    paintBoard()
    const box = boxes[index]
    const preview = box.canvas.getContext('2d')
    preview.clearRect(0,0,320,320)
    ink(preview,box.strokes)
    get('Undo').disabled = get('Clear').disabled = !box.strokes.length
  }

  function describe(box, i) {
    const estimate = box.result
    box.label.textContent = estimate ? estimate.score+'%' : i+1
    box.button.dataset.state = estimate ? (estimate.score>=80?'close':'retry') : ''
    const status = estimate ? estimate.score+'% shape match' : box.strokes.length?'written':'empty'
    box.button.setAttribute('aria-label','Character '+(i+1)+', '+status)
  }

  function message() {
    const score = boxes[index].result
    const lines = []
    if (showScore) {
      const mean = boxes.reduce((sum,box)=>sum+box.result.score,0)/boxes.length
      lines.push('Word shape · '+Math.round(mean)+'%')
    }
    if (score) lines.push(boxes[index].char+' · '+score.score+'%　'+score.advice)
    else lines.push('Write one character per box. Use the arrows or tap a box to move.')
    if (!get('Model').hidden && word.tip) lines.push(word.tip)
    get('Result').textContent = lines.join('\n')
  }

  function selectBox(i) {
    if (pen!==null) finishStroke()
    index = i
    tracing = false
    get('Trace').setAttribute('aria-pressed','false')
    get('Position').textContent = 'Character '+(i+1)+' of '+boxes.length
    get('Prev').disabled = i===0
    get('Next').disabled = i===boxes.length-1
    boxes.forEach((box,j)=>box.button.setAttribute('aria-pressed',String(j===i)))
    paint()
    message()
  }

  function reveal(visible) {
    get('Model').hidden = !visible
    get('Reveal').textContent = visible ? 'Hide word' : 'Show word'
    get('Reveal').setAttribute('aria-expanded',String(visible))
  }

  function startWord() {
    pen = null
    panel.scrollTop = 0
    word = banks[script.value][wordMenu.selectedIndex]
    get('Reading').textContent = word.reading
    get('Reading').lang = script.value==='kanji'?'ja':'ja-Latn'
    get('Slots').replaceChildren()
    get('Model').replaceChildren()
    panel.style.setProperty('--hw-size',[...word.text].length)
    boxes = [...word.text].map((char,i)=>{
      const button = document.createElement('button')
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 320
      const label = document.createElement('span')
      button.append(canvas,label)
      button.onclick = ()=>selectBox(i)
      get('Slots').append(button)
      const model = document.createElement('span')
      model.textContent = char
      get('Model').append(model)
      const box = {char,button,canvas,label,strokes:[],result:null}
      describe(box,i)
      return box
    })
    showScore = false
    reveal(false)
    selectBox(0)
  }

  function nextWord() {
    if (!deck.length) {
      deck = shuffleList(banks[script.value].map((_,i)=>i))
      if (deck.at(-1)===wordMenu.selectedIndex) deck.unshift(deck.pop())
    }
    wordMenu.selectedIndex = deck.pop()
    startWord()
  }

  function changeScript() {
    const bank = banks[script.value]
    const options = bank.map(item=>{
      const shared = bank.some(other=>other!==item && other.meaning===item.meaning)
      return new Option(shared ? item.meaning+' · '+item.reading : item.meaning)
    })
    wordMenu.replaceChildren(...options)
    wordMenu.selectedIndex = -1
    deck = []
    nextWord()
    persist('kotobaWritingScript',script.value)
  }

  // Always compare clean ink against clean model pixels, excluding the trace layer.
  function compare(box) {
    buffer.clearRect(0,0,320,320)
    ink(buffer,box.strokes)
    const actual = pixels(buffer)
    if (!actual.length) return 'Write a larger character in this box first.'
    buffer.clearRect(0,0,320,320)
    buffer.fillStyle = '#000'
    drawGlyph(buffer,box.char)
    const target = pixels(buffer)
    if (!target.length) return 'Japanese text could not render on this device.'
    const fit = coverage(actual,target)
    const filled = coverage(target,actual)
    const score = Math.round(100*Math.min(fit,filled))
    let advice = 'Close shape. Compare the finer details.'
    if (score<80) {
      advice = filled<fit ? 'Check for missing lines or tight spacing.' : 'Check for extra or misplaced lines.'
    }
    // The overlap measurement rescales strokes. Flag details it cannot distinguish.
    if ('っゃゅょッャュョェ'.includes(box.char)) {
      advice += ' Keep '+box.char+' smaller than the full-size kana beside it.'
    }
    if (box.char==='ー') advice += ' The long-vowel bar takes a full beat.'
    box.result = {score,advice}
    return ''
  }

  function check(whole) {
    if (pen!==null) return
    if (whole) {
      const empty = boxes.findIndex(box=>!box.strokes.length)
      if (empty>=0) {
        selectBox(empty)
        get('Result').textContent = 'Fill box '+(empty+1)+' before checking the whole word.'
        return
      }
    }
    let lowest = 0
    for (let i=0;i<boxes.length;i++) {
      if (!whole && i!==index) continue
      const error = boxes[i].result ? '' : compare(boxes[i])
      if (error) {
        selectBox(i)
        get('Result').textContent = error
        return
      }
      describe(boxes[i],i)
      if (whole && boxes[i].result.score<boxes[lowest].result.score) lowest = i
    }
    if (whole) {
      showScore = true
      reveal(true)
      selectBox(lowest)
    } else message()
  }

  function edited() {
    showScore = false
    boxes[index].result = null
    describe(boxes[index],index)
    paint()
    message()
  }

  function record(event) {
    // Capture high-frequency pen samples but repaint at most once per display frame.
    const points = event.getCoalescedEvents?.()
    const stroke = boxes[index].strokes.at(-1)
    const bounds = board.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    for (const point of points?.length ? points : [event]) {
      const x = (point.clientX-bounds.left)*320/bounds.width
      const y = (point.clientY-bounds.top)*320/bounds.height
      stroke.push([x,y])
    }
  }

  function finishStroke(cancelled=false) {
    pen = null
    const box = boxes[index]
    if (cancelled || !box.strokes.at(-1).length) {
      box.strokes.pop()
      paint()
      return
    }
    // Changing the message earlier can re-centre the dialog under a moving finger.
    edited()
  }

  board.onpointerdown = event=>{
    if (pen!==null || event.button!==0 || event.isPrimary===false) return
    board.setPointerCapture(event.pointerId)
    pen = event.pointerId
    boxes[index].strokes.push([])
    record(event)
    paintBoard()
  }
  board.onpointermove = event=>{
    if (pen!==event.pointerId) return
    record(event)
    if (frame===null) frame=requestAnimationFrame(paintBoard)
  }
  board.onpointerup = event=>{
    if (pen!==event.pointerId) return
    record(event)
    finishStroke()
  }
  board.onpointercancel = event=>{
    if (pen===event.pointerId) finishStroke(true)
  }
  board.onlostpointercapture = event=>{
    if (pen===event.pointerId) finishStroke()
  }

  get('Prev').onclick = ()=>selectBox(index-1)
  get('Next').onclick = ()=>selectBox(index+1)
  get('Undo').onclick = ()=>{
    pen = null
    boxes[index].strokes.pop()
    edited()
  }
  get('Clear').onclick = ()=>{
    pen = null
    boxes[index].strokes = []
    edited()
  }
  get('Trace').onclick = ()=>{
    tracing = !tracing
    get('Trace').setAttribute('aria-pressed',String(tracing))
    paint()
  }
  get('Reveal').onclick = ()=>{
    reveal(get('Model').hidden)
    message()
  }
  get('Check').onclick = ()=>check(false)
  get('All').onclick = ()=>check(true)
  get('Redo').onclick = startWord
  get('Another').onclick = nextWord
  wordMenu.onchange = ()=>{
    deck = deck.filter(i=>i!==wordMenu.selectedIndex)
    startWord()
  }
  script.onchange = changeScript
  get('Close').onclick = ()=>panel.close()
  panel.onclose = ()=>{
    if (pen!==null) finishStroke(true)
  }
  launch.onclick = ()=>{
    if (!word) {
      const previous = readStorage('kotobaWritingScript','hira')
      script.value = Object.hasOwn(banks,previous)?previous:'hira'
      changeScript()
    }
    panel.showModal()
  }
})()
