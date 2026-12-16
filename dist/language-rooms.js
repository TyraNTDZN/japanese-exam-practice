// Original short scenes. Each record supplies text, a useful word in context and recall tasks.
(() => {
  const scenes = [
    ['わたしは エマです。ルンド大学の がくせいです。','大学','だいがく','daigaku','university','Where does Emma study?','Lund University','Introduce yourself and name your school.','わたしは アリです。ルンド大学の がくせいです。','Use の to link the school to がくせい.'],
    ['この 本は 七百円です。あの 本は 千円です。','本','ほん','hon','book','How much is the nearer book?','700 yen','Ask the price of a book near the listener.','その 本は いくらですか。','Choose その for something near the listener.'],
    ['土曜日に ともだちと えいがを 見ます。日曜日に 日本語を べんきょうします。','土曜日','どようび','doyōbi','Saturday','Which day is set aside for Japanese?','Sunday','Invite a friend to see a film on Saturday.','土曜日に えいがを 見ませんか。','Use the polite negative question for an invitation.'],
    ['きのう、こうえんに 行きました。木の 下に いぬが いました。','下','した','shita','below','Where was the dog?','Under a tree','Describe an animal you saw yesterday.','きのう、こうえんに ねこが いました。','Use いました for a living creature in the past.'],
    ['きのうは さむかったです。でも、山は とても きれいでした。','山','やま','yama','mountain','What was beautiful?','The mountain','Describe yesterday using one い-adjective and one な-adjective.','きのうは あつかったです。川は きれいでした。','Compare あつかった with きれいでした.'],
    ['本を よんで、手紙を 書きました。それから、うちに 帰りました。','手紙','てがみ','tegami','letter','What happened between reading and going home?','The speaker wrote a letter.','Say what you did in order using the て-form.','水を 飲んで、本を よみました。','The last verb carries tense.'],
    ['母は 今、本を よんでいます。父は 高校で はたらいています。','高校','こうこう','kōkō','high school','Who works at a high school?','The father','Describe an action happening now and an ongoing job.','今、手紙を 書いています。母は 大学で はたらいています。','A time expression can distinguish an action now from ongoing employment.'],
    ['アリさんは「あしたは 雨だ」と 言いました。わたしも そう 思います。','雨','あめ','ame','rain','What does Ali expect tomorrow?','Rain','Report an opinion about tomorrow’s weather.','あしたは いい 天気だと 思います。','Use a plain clause before と 思います.'],
    ['きのう 買った 本を 友だちに あげます。友だちは 本が 好きです。','友だち','ともだち','tomodachi','friend','When did the speaker buy the book?','Yesterday','Describe a book using a clause before 本.','これは きのう よんだ 本です。','The plain verb directly modifies 本.'],
    ['この 町は あの 町より 小さいです。でも、この 町の ほうが にぎやかです。','町','まち','machi','town','Which town is livelier?','This town','Compare two towns on one feature.','あの 町の ほうが この 町より 大きいです。','Mark the comparison standard with より.'],
    ['休みには 山に 行ったり、川で およいだり しました。また 旅行したいです。','旅行','りょこう','ryokō','travel','Name the two example activities.','Going to the mountains and swimming in the river.','Give two examples of holiday activities.','本を よんだり、映画を 見たり しました。','Build each example from the past plain form plus り.'],
    ['あした テストが あるので、今夜は 早く ねたいです。朝、もう 一度 よみます。','今夜','こんや','konya','tonight','Why does the speaker want an early night?','There is a test tomorrow.','Explain a plan and give a reason with ので.','あしたは 早く 起きるので、今夜は 早く ねます。','Use the plain verb before ので.']
  ]
  const el=(tag,s)=>Object.assign(document.createElement(tag),{textContent:s||''})
  function button(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}
  function stop(){window.speechSynthesis?.cancel()}
  function audio(text){
    const box=el('div');box.className='room-audio'
    const msg=el('small','Device TTS');msg.setAttribute('role','status')
    function play(rate){
      const syn=window.speechSynthesis, v=syn?.getVoices().find(x=>x.localService&&/^ja(?:-|_|$)/i.test(x.lang))
      if(!v){msg.textContent='Japanese voice unavailable on this device.';return}
      stop();const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=rate
      u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))msg.textContent='Audio unavailable. Check your device’s Japanese voice.'}
      syn.speak(u);msg.textContent='Device TTS'
    }
    box.append(button('Play / replay',()=>play(1)),button('Slower',()=>play(.72)),button('Stop',stop),msg)
    return box
  }
  const modes=['Reading','Listening','Speaking','Writing']
  let dialog
  function open(mode='Reading',lesson=1){
    if(!modes.includes(mode))mode='Reading'
    lesson=Math.max(1,Math.min(12,Math.floor(Number(lesson))||1))
    if(!dialog){dialog=el('dialog');dialog.className='language-room';dialog.setAttribute('aria-label','Language practice');dialog.onclose=stop;document.body.append(dialog)}
    stop();dialog.replaceChildren()
    const header=el('nav');header.append(el('strong','Language practice'),button('Close',()=>dialog.close()))
    const tabs=el('nav');modes.forEach(m=>{const b=button(m,()=>open(m,lesson));b.setAttribute('aria-pressed',String(m===mode));tabs.append(b)})
    const select=el('select');select.setAttribute('aria-label','Lesson')
    scenes.forEach((_,i)=>select.add(new Option('Lesson '+(i+1),i+1)));select.value=lesson;select.onchange=()=>open(mode,+select.value)
    const [passage,word,kana,romaji,gloss,question,answer,task,model,why]=scenes[lesson-1]
    const panel=el('section'),feedback=el('section'),response=el('textarea')
    const receptive=mode==='Reading'||mode==='Listening'
    const supported=()=>{const p=el('p');p.lang='ja';const i=passage.indexOf(word);p.append(passage.slice(0,i));const ruby=el('ruby',word);ruby.append(el('rt',kana));p.append(ruby,passage.slice(i+word.length));return p}
    const draftKey='japc11.room.'+lesson+'.'+mode
    try{response.value=localStorage.getItem(draftKey)||''}catch{}
    response.setAttribute('aria-label','Your response');response.placeholder=mode==='Speaking'?'Optional notes after speaking':'Your response'
    response.oninput=()=>{try{localStorage.setItem(draftKey,response.value)}catch{}}
    if(mode==='Reading'){const p=el('p',passage);p.lang='ja';panel.append(p)}
    if(mode==='Listening')panel.append(audio(passage))
    panel.append(el('h3',receptive?question:task),response)
    const reveal=button('Check against model',()=>{
      feedback.replaceChildren(el('h3',receptive?'Answer and transcript':'One possible response'),el('p',receptive?answer:model),el('p',receptive?passage:why),audio(receptive?passage:model))
      const hints=el('details'),summary=el('summary','Word help');const glossRow=el('p',word+' · '+kana+' · '+gloss)
      hints.append(summary,supported(),glossRow,button('Show romaji',e=>{e.currentTarget.replaceWith(el('span',romaji))}))
      const save=button('Save word to review',()=>{try{localStorage.setItem('japc11.room.word.'+lesson,word);save.textContent='Saved'}catch{save.textContent='Saving unavailable'}})
      const native=el('a','Official Genki student audio resources');native.href='https://genki3.japantimes.co.jp/en/student/';native.target='_blank';native.rel='noopener noreferrer'
      hints.append(save);feedback.append(hints,native);reveal.disabled=true
    })
    const saved=el('details');saved.append(el('summary','Saved words'))
    saved.ontoggle=()=>{if(!saved.open)return;const list=el('ul');scenes.forEach((s,i)=>{try{if(localStorage.getItem('japc11.room.word.'+(i+1)))list.append(el('li',s[1]+' · '+s[2]+' · '+s[4]))}catch{}});if(!list.children.length)list.append(el('li','No saved words yet.'));saved.replaceChildren(el('summary','Saved words'),list)}
    // Glosses and saved readings are available only after deliberate self-check.
    const old=reveal.onclick;reveal.onclick=()=>{old();feedback.append(saved)}
    dialog.append(header,tabs,select,el('h2',mode+' · Lesson '+lesson),panel,reveal,feedback)
    if(!dialog.open)dialog.showModal()
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-language-room]');if(b)open(b.dataset.languageRoom,b.dataset.lesson)})
  // Attach only to teaching examples and disclosed answers. Prompts and choices
  // have no controls from this module, including while practising closed book.
  function attachSupport(){
    for(const node of document.querySelectorAll('#learnCard .example strong[lang=ja],#learnCard .learnKey,#solution:not([hidden]) #answer')){
      const text=node.textContent.trim()
      if(!/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text))continue
      let controls=node.nextElementSibling
      if(controls?.classList.contains('room-support')){
        if(controls.dataset.source===text)continue
        controls.remove()
      }
      controls=document.createElement('details');controls.className='room-support';controls.dataset.source=text
      controls.append(el('summary','Audio and word help'),audio(text))
      const entries=typeof kanjiEntries==='undefined'?[]:kanjiEntries
      const matches=entries.map(entry=>entry.word).filter(([w])=>text.includes(w)&&w.length>1)
      const selected=[]
      for(const row of matches.sort((a,b)=>b[0].length-a[0].length)){
        if(!selected.some(([w])=>w.includes(row[0])))selected.push(row)
      }
      for(const [word,reading,meaning] of selected){
        const gloss=el('p');const ruby=el('ruby',word);ruby.append(el('rt',reading));gloss.append(ruby,' · '+meaning.replaceAll('-',' '));controls.append(gloss)
      }
      node.after(controls)
      const old=node.closest('.example')?.querySelector('nav button')
      if(old)old.hidden=true
    }
  }
  for(const id of ['learnCard','solution']){
    const target=document.getElementById(id)
    if(target)new MutationObserver(attachSupport).observe(target,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})
  }
  attachSupport()
  window.JapaneseRooms={open,audio}
})()
