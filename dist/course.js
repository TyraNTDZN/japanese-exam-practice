(() => {
  // Chapters carry stable numeric IDs. Add new content to a collection without
  // changing the drill menu or the saved progress of other chapters.
  const curriculum = [
    {name:'Foundations', chapters:earlyLessons},
    {name:'Genki I · Exam focus', chapters:laterLessons},
    {name:'JAPC11 · Exam skills', chapters:examLessons}
  ]
  const chapters = curriculum.flatMap(group => group.chapters)
  const key = 'japc11.learn.v1'
  const state = readStorage(key,{active:1, chapters:{}})
  let chapter = chapters.find(c=>c.id===state.active) || chapters[0]
  let section
  let sequence
  let record
  let voice
  const card = $('learnCard')
  const recapKey = 'Chapter challenge'
  const chapterButtons = new Map()

  function save() { persist(key,state) }
  function element(parent,tag,text='',style='') {
    const node = document.createElement(tag)
    node.textContent = text
    if(style) node.className = style
    parent.append(node)
    return node
  }
  function button(parent,text,action,style='') {
    const node = element(parent,'button',text,style)
    node.type = 'button'
    node.onclick = action
    return node
  }
  function setArea() {
    const target = location.hash.slice(1)
    const area = ['drills','games','review','exam'].includes(target) ? target : 'learn'
    document.querySelectorAll('main > .area').forEach(node => node.hidden = node.id!==area)
    for(const link of $('sections').children){
      if(link.hash==='#'+area) link.setAttribute('aria-current','page')
      else link.removeAttribute('aria-current')
    }
    voice=null
    window.speechSynthesis?.cancel()
    window.scrollTo(0,0)
  }
  window.addEventListener('hashchange',setArea)
  document.querySelectorAll('[data-open]').forEach(node=>{
    node.onclick=()=>$(node.dataset.open).click()
  })

  function count(c) {
    const results=state.chapters[c.id]?.results
    if(!results)return 0
    return c.steps.filter(step=>results[step.title]).length + Number(!!results[recapKey])
  }
  function complete(c) {return count(c)===c.steps.length+1}
  function sectionTitles(c) {return [...c.steps.map(step=>step.title),recapKey]}
  const stamps=['会','市','時','町','好','手','家','友','話','旅','旅','病','語','文','書']
  function landscape(c) {return c.id<6?'spring':c.id<13?'bridge':'harbor'}
  function heading(c) {
    return c.id<=12?'Genki I · Chapter '+c.id:'JAPC11 · Exam skills '+(c.id-12)
  }
  function firstRemaining(c) {
    return sectionTitles(c).find(title=>!state.chapters[c.id]?.results[title]) || c.steps[0].title
  }
  function buildList() {
    for(const group of curriculum){
      element($('contents'),'small',group.name)
      const optgroup=element($('chooseChapter'),'optgroup')
      optgroup.label=group.name
      for(const c of group.chapters){
        const row=button($('contents'),'',()=>openChapter(c))
        const num=element(row,'span',c.id,'chapterNum')
        element(row,'span',c.title)
        const option=new Option(c.id+' · '+c.title,c.id)
        optgroup.append(option)
        chapterButtons.set(c.id,{row,num,option})
      }
    }
    $('chooseChapter').onchange=()=>openChapter(chapters.find(c=>c.id===+$('chooseChapter').value))
    $('chooseStep').onchange=()=>openSection($('chooseStep').value)
  }
  // Evaluate recent runs for review suggestions and keep initial scores intact.
  function latest(c,title) {
    const score=state.chapters[c.id]?.results[title]
    return score?.latest || score
  }
  function revisit(c,title) {
    if($('dashboard').open)$('dashboard').close()
    if($('learn').hidden)location.hash='learn'
    if(chapter!==c)openChapter(c)
    openSection(title)
    if(sequence && !sequence.queue.length){
      sequence=null
      render()
    }
    window.scrollTo(0,0)
  }
  function updateProgress() {
    const done=chapters.filter(complete).length
    $('courseMeter').max=chapters.length
    $('courseMeter').value=done
    $('courseCount').textContent=done+' / '+chapters.length
    for(const c of chapters){
      const {row,num,option}=chapterButtons.get(c.id)
      row.setAttribute('aria-current',c===chapter?'step':'false')
      row.classList.toggle('finished',complete(c))
      row.classList.toggle('started',count(c)>0)
      num.textContent=complete(c)?'✓':c.id
      option.textContent=(complete(c)?'✓ ':'')+c.id+' · '+c.title
    }
    $('chooseChapter').value=chapter.id
    $('chooseStep').replaceChildren()
    const sections=sectionTitles(chapter)
    for(const [index,title] of sections.entries()){
      const prefix=record.results[title]?'✓ ':index+1+' · '
      $('chooseStep').add(new Option(prefix+title,title))
    }
    $('chooseStep').value=section
    $('unitProgress').textContent=count(chapter)+' / '+sections.length+' done'
    const track=$('sectionTrack')
    track.replaceChildren()
    sections.forEach(key=>{
      const tick=element(track,'i')
      tick.className=record.results[key]?'done':section===key?'current':''
    })
    const report=$('courseReport')
    report.replaceChildren()
    element(report,'small','Guided practice')
    element(report,'strong',done+' of '+chapters.length+' chapters complete')
    const finished=chapters.flatMap(c=>sectionTitles(c).filter(title=>state.chapters[c.id]?.results[title])
      .map(title=>({c,title,score:latest(c,title)})))
    const rows=finished.map(({c,title})=>state.chapters[c.id].results[title])
    if(rows.length){
      const total=rows.reduce((sum,r)=>sum+r.total,0)
      const right=rows.reduce((sum,r)=>sum+r.right,0)
      element(report,'span','First tries on completed sections · '+right+' / '+total)
    }
    const priority=finished.filter(({score:s})=>s.right<s.total)
      .sort((a,b)=>a.score.right/a.score.total-b.score.right/b.score.total)[0]
    if(priority){
      const {c,title,score}=priority
      const panel=element(report,'div','','reviewPriority')
      element(panel,'small','Suggested review · Chapter '+c.id)
      element(panel,'p',title+' · '+score.right+' / '+score.total+' before retries on your last run.')
      button(panel,'Review this section →',()=>revisit(c,title),'primary')
    }
    button(report,'Resume '+chapter.title,()=>{
      $('dashboard').close()
      location.hash='learn'
      openChapter(chapter)
    })
  }
  window.openStudySection=(id,title)=>{
    const target=chapters.find(c=>c.id===Number(id))
    if(!target)return
    if($('learn').hidden)location.hash='learn'
    if(sectionTitles(target).includes(title))revisit(target,title)
    else openChapter(target)
  }
  function atlasText(text) {
    return text.toLowerCase().normalize('NFKC').replaceAll('te-form','て-form').replaceAll('sov','word order').replace(/[-‐–—]/g,' ')
  }
  function showAtlas() {
    const list=$('atlasList')
    list.replaceChildren()
    const term=atlasText($('atlasSearch').value.trim())
    const done=chapters.filter(complete).length
    $('atlasStatus').textContent=done+' of '+chapters.length+' chapter stamps collected'
    let found=0
    for(const group of curriculum){
      let grid=null
      for(const c of group.chapters){
        const full=atlasText(c.id+' '+c.title+' '+c.goal+' '+group.name)
        const match=c.steps.filter(step=>atlasText(step.title+' '+step.teach).includes(term))
        if(term&&!full.includes(term)&&!match.length)continue
        found++
        if(!grid){
          element(list,'h3',group.name)
          grid=element(list,'div','','atlas-grid')
        }
        const cell=element(grid,'div','','atlas-cell '+landscape(c))
        const b=button(cell,'',()=>{
          $('atlas').close()
          window.openStudySection(c.id)
        },'atlas-chapter')
        b.classList.toggle('collected',complete(c))
        const seal=element(b,'b',stamps[c.id-1]||'学','atlas-stamp')
        seal.setAttribute('aria-hidden','true')
        const name=element(b,'span')
        element(name,'small',(c.id<13?'Lesson ':'Exam skill ')+(c.id<13?c.id:c.id-12))
        element(name,'strong',c.title)
        const total=c.steps.length+1
        element(name,'span',complete(c)?'✓ Collected':count(c)+' of '+total+' sections','atlas-count')
        if(term){
          for(const step of match)button(cell,step.title,()=>{
            $('atlas').close()
            window.openStudySection(c.id,step.title)
          },'atlas-hit')
        }
      }
    }
    if(!found)element(list,'p','No matches. Try a chapter number, a grammar form or a shorter word.')
  }
  for(const entry of kanjiSyllabus){
    const row=element($('kanjiTable'),'div','','kanji-row')
    element(row,'small','Lesson '+entry.lesson+' · pp. '+entry.printedPages.join('–'))
    element(row,'p',[...entry.characters].join(' ')).lang='ja'
  }
  $('atlasBtn').onclick=()=>{
    $('atlasSearch').value=''
    showAtlas()
    $('atlas').showModal()
  }
  $('atlasSearch').oninput=showAtlas
  function openChapter(c) {
    chapter=c
    $('courseBody').querySelector('.postcard').dataset.landscape=landscape(c)
    $('chapterGlyph').textContent=stamps[c.id-1]||'学'
    $('chapterSerial').textContent=String(c.id).padStart(2,'0')
    state.active=c.id
    record=state.chapters[c.id]??={results:{},sessions:{}}
    $('chapterLabel').textContent=heading(c)
    $('chapterName').textContent=c.title
    $('goal').textContent=c.goal
    const saved=record.active
    openSection(sectionTitles(c).includes(saved)?saved:firstRemaining(c))
    window.scrollTo(0,0)
  }
  function openSection(title) {
    section=title
    record.active=title
    sequence=record.sessions[section]
    save()
    render()
  }
  function openBook(size) {
    book.value=size
    part.selectedIndex=0
    unit.selectedIndex=chapter.id-1
    showPage(range()[0])
    $('library').showModal()
  }
  function drill(index) {
    if(chapter.id<=12)lesson.value=chapter.id
    if(index===10&&chapter.id<=2)$('scriptChoice').value=chapter.id===1?'hira':'kata'
    switchTo(index)
  }
  function resources() {
    const bar=$('courseResources')
    bar.replaceChildren()
    if(chapter.id<=12){
      button(bar,'Textbook',()=>openBook(392))
      button(bar,'Workbook',()=>openBook(158))
    }
    button(bar,'Write words',()=>$('writeBtn').click())
    const modes={1:10,2:10,13:16,14:18,15:7}
    button(bar,'Extra drills',()=>drill(modes[chapter.id]??1))
  }
  function pronounce(text,status) {
    if(!window.speechSynthesis){
      status.textContent='Audio unavailable on this device. '+text
      return
    }
    voice=null
    speechSynthesis.cancel()
    const utterance=new SpeechSynthesisUtterance(text)
    voice=utterance
    utterance.lang='ja-JP'
    utterance.rate=.85
    utterance.onerror=()=>{
      if(voice===utterance)status.textContent='Audio unavailable. '+text
    }
    speechSynthesis.speak(utterance)
  }

  function teach() {
    const step=chapter.steps.find(s=>s.title===section)
    const finished=record.results[section]
    element(card,'small',finished?'Completed · review':step?'Learn':'Apply what you learned','eyebrow')
    element(card,'h2',section)
    if(step){
      element(card,'p',step.teach,'teaching')
      const demo=element(card,'div','','example')
      const row=element(demo,'nav')
      element(row,'small','Worked example')
      const audio=button(row,'▶ Listen',()=>pronounce(step.example,notice))
      const example=element(demo,'strong',step.example)
      example.lang='ja'
      element(demo,'p',step.translation)
      const notice=element(demo,'small','','voiceStatus')
      notice.setAttribute('role','status')
      if(!/[\u3041-\u9fa0]/.test(step.example))audio.hidden=true
    }else{
      const message=chapter.id<=12?'Practise the words and patterns in this chapter, then read, listen and write.':'Apply the exam skills from this chapter to new examples.'
      element(card,'p',message+' Check your answers as you go. Missed questions come back at the end.')
    }
    const actions=element(card,'nav','','lessonActions')
    const verb=finished?'Practise again':step?'Try '+step.checks.length+' questions':'Start challenge'
    button(actions,verb,begin,'primary')
    if(finished)button(actions,'Continue →',continueCourse)
    else if(step)button(actions,'Chapter challenge',()=>openSection(recapKey))
  }
  function begin() {
    const step=chapter.steps.find(s=>s.title===section)
    const questions=step?shuffleList(step.checks).map(check=>({
      prompt:check.prompt, answer:check.answer, why:check.why,
      choices:shuffleList([check.answer,...check.wrong])
    })):chapterRecap(chapter.id)
    sequence={
      questions,queue:questions.map((_,i)=>i),total:questions.length,
      right:0,attempts:0,misses:[],draft:'',show:false,feedback:null
    }
    record.sessions[section]=sequence
    save()
    render()
  }
  function mark(right,value) {
    if(sequence.feedback)return
    const index=sequence.queue[0]
    const first=sequence.attempts<sequence.total
    if(right&&first)sequence.right++
    if(!right){
      if(first)sequence.misses.push(index)
      sequence.queue.push(index)
    }
    sequence.attempts++
    sequence.feedback={right,value}
    save()
    render()
  }
  function advance() {
    const index=sequence.queue.shift()
    const item=sequence.questions[index]
    if(item.choices)item.choices=shuffleList(item.choices)
    sequence.draft=''
    sequence.show=false
    sequence.feedback=null
    if(!sequence.queue.length){
      const score={right:sequence.right,total:sequence.total}
      if(record.results[section])record.results[section].latest=score
      else record.results[section]=score
    }
    save()
    render()
  }
  function continueCourse() {
    const titles=sectionTitles(chapter)
    const start=titles.indexOf(section)+1
    const next=[...titles.slice(start),...titles.slice(0,start)].find(title=>!record.results[title])
    if(next)return openSection(next)
    const pos=chapters.indexOf(chapter)+1
    const nextChapter=[...chapters.slice(pos),...chapters.slice(0,pos)].find(c=>!complete(c))
    if(nextChapter)openChapter(nextChapter)
    else location.hash='drills'
  }

  function prompt() {
    const item=sequence.questions[sequence.queue[0]]
    const {feedback,show}=sequence
    const retry=sequence.attempts-(feedback?1:0)>=sequence.total
    const progress=retry?'Retry · '+sequence.queue.length+' remaining':'Question '+Math.min(sequence.attempts+(feedback?0:1),sequence.total)+' of '+sequence.total
    const head=element(card,'nav','','checkHeading')
    element(head,'small',progress,'eyebrow')
    const step=chapter.steps.find(s=>s.title===section)
    if(step){
      const hint=button(head,'Review lesson',()=>{
        box.hidden=!box.hidden
        hint.textContent=box.hidden?'Review lesson':'Hide lesson'
      })
      const box=element(card,'div',step.teach+'\n\n'+step.example+'\n'+step.translation,'lessonHint')
      box.hidden=true
    }
    if(item.title)element(card,'p',item.title,'taskNote')
    if(item.audio){
      const controls=element(card,'nav')
      button(controls,'▶ Listen',()=>pronounce(item.audio,transcript))
      button(controls,'Transcript',()=>{transcript.textContent=transcript.textContent?'':item.audio})
      const transcript=element(card,'p')
      transcript.lang='ja'
    }
    element(card,'h2',item.prompt,'testPrompt')
    if(item.choices){
      const options=element(card,'div','','learnChoices')
      for(const choice of item.choices){
        const option=button(options,choice,()=>mark(choice===item.answer,choice))
        if(feedback){
          option.disabled=true
          if(choice===item.answer)option.className='isRight'
          else if(choice===feedback.value)option.className='isWrong'
        }
      }
    }else{
      const input=element(card,'textarea')
      input.rows=chapter.id===15?6:3
      input.setAttribute('aria-label','Your answer')
      input.value=sequence.draft
      input.placeholder='Write here or answer on paper.'
      input.readOnly=show||!!feedback
      input.oninput=()=>{sequence.draft=input.value;save()}
      if(!show&&!feedback){
        const actions=element(card,'nav','','lessonActions')
        if(item.aliases){
          button(actions,'Check answer',()=>{
            const typed=normalize(input.value)
            if(!typed){input.focus();return}
            mark([item.answer,...item.aliases].some(value=>normalize(value)===typed),input.value)
          },'primary')
        }
        button(actions,'Compare with model',()=>{sequence.show=true;save();render()},item.aliases?'':'primary')
      }
    }
    if(show||feedback){
      const result=element(card,'div','','learnFeedback'+(feedback&&!feedback.right?' retry':''))
      result.setAttribute('role','status')
      const note=!feedback?'Compare your answer':feedback.right?'Correct ✓':'Try this again later in the section'
      element(result,'strong',note)
      element(result,'p',item.answer,'learnKey')
      element(result,'p',item.why)
      const controls=element(result,'nav')
      if(feedback){
        button(controls,sequence.queue.length===1?'See results →':'Next question →',advance,'primary')
      }else{
        button(controls,'Retry later',()=>mark(false,sequence.draft))
        button(controls,'Got it',()=>mark(true,sequence.draft),'primary')
      }
      result.scrollIntoView({block:'nearest'})
    }
  }

  function summary() {
    const done=complete(chapter)
    const remaining=chapters.filter(c=>!complete(c))
    element(card,'small',done?'Chapter complete':'Section complete','eyebrow')
    element(card,'h2',section)
    element(card,'p',sequence.right+' / '+sequence.total+' on the first try. '+(sequence.misses.length?'You cleared the missed questions on review.':'All correct.'))
    const actions=element(card,'nav','','lessonActions')
    button(actions,done?(remaining.length?'Continue course →':'Go to drills →'):'Next section →',continueCourse,'primary')
    button(actions,'Review lesson',()=>{
      delete record.sessions[section]
      sequence=null
      save()
      render()
    })
    button(actions,'Practise again',begin)
    for(const index of sequence.misses){
      const item=sequence.questions[index]
      const detail=element(card,'details')
      element(detail,'summary',item.prompt)
      element(detail,'p',item.answer+'\n'+item.why)
      if(Number.isInteger(item.drill))button(detail,'Practise this skill',()=>drill(item.drill))
    }
    if(done){
      const recap=element(card,'div','','chapterResults')
      element(recap,'small','Chapter review · latest scores before retries','eyebrow')
      for(const title of sectionTitles(chapter)){
        const score=latest(chapter,title)
        const row=button(recap,'',()=>revisit(chapter,title))
        element(row,'span',title)
        element(row,'strong',score.right+' / '+score.total,score.right<score.total?'revise':'')
      }
    }
    if(done&&!remaining.length)button(card,'Take a paper mock',()=>$('mockBtn').click())
  }
  function render() {
    voice=null
    window.speechSynthesis?.cancel()
    card.replaceChildren()
    updateProgress()
    resources()
    if(!sequence)teach()
    else if(sequence.queue.length)prompt()
    else summary()
    if(!$('learn').hidden&&!sequence?.feedback&&!sequence?.show){
      if(card.getBoundingClientRect().top<0)card.scrollIntoView({block:'start'})
    }
  }
  buildList()
  setArea()
  openChapter(chapter)
})()
