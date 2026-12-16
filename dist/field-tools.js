// Field journal tools. The conjugation index shares the drill engine's explicit verb forms.
(() => {
  const groups = {
    tt:'Godan · う / つ / る → って', nd:'Godan · む / ぶ / ぬ → んで',
    ki:'Godan · く → いて', gi:'Godan · ぐ → いで', si:'Godan · す → して',
    ru:'Ichidan · drop る, add て', ex:'Exceptions · 行く / する / 来る'
  }
  const labels = ['Plain nonpast','Plain negative','Plain past','Plain past negative',
    'Polite nonpast','Polite negative','Polite past','Polite past negative','Linking form']
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[‐‑–ー-](?=[a-z])/g,' ').replace(/\s+/g,' ').trim()
  const teAlias = 'te form teform てフォーム て\u5f62'
  const unique = new Set()
  const cards = []
  for (const [object,meaning,word,stem,te,past,neg,kana] of inflectionVerbs) {
    if (unique.has(word)) continue
    unique.add(word)
    const group = word==='行く'||word==='来る'||word.endsWith('する') ? 'ex'
      : stem===word.slice(0,-1) ? 'ru'
      : ({う:'tt',つ:'tt',る:'tt',む:'nd',ぶ:'nd',ぬ:'nd',く:'ki',ぐ:'gi',す:'si'})[word.at(-1)]
    const forms=[word,neg,past,neg.slice(0,-1)+'かった',...['ます','ません','ました','ませんでした'].map(s=>stem+s),te]
    const note = word==='行く'?'行く takes 行って and 行った. Other く verbs normally take いて and いた.'
      :word==='ある'?'The plain negative of ある is ない. Its linking form is regular.'
      :word==='来る'?'The reading changes between くる, きて and こない.'
      :word.endsWith('する')?'する changes to して. Keep any preceding noun.'
      :group==='tt'&&word.endsWith('る')?'This る verb is godan. Its linking form ends in って.'
      :groups[group]
    cards.push({word,kana,meaning:meaning.replaceAll('-',' '),group,forms,
      readings:forms.map(f=>verbReading(f,word,kana)),note,object})
  }
  for(const [word,kana,meaning,kind] of adjectiveForms){
    const base=word==='いい'?'よ':word.slice(0,-1)
    const suffix=kind?['だ','じゃない','だった','じゃなかった','です','じゃないです','でした','じゃなかったです','で']
      :['い','くない','かった','くなかった','いです','くないです','かったです','くなかったです','くて']
    const forms=suffix.map((s,i)=>kind?word+s:word==='いい'&&(i===0||i===4)?word+(i===4?'です':''):base+s)
    cards.push({word,kana,meaning,group:null,forms,readings:forms.map(f=>kind?f.replace(word,kana):f.replace(base,word==='いい'?'よ':kana.slice(0,-1))),
      note:kind?'Nouns and な-adjectives take the same predicate endings. Link two descriptions with で.'
        :word==='いい'?'いい uses よ before く or かった.':'Replace the last い with くて to link descriptions.'})
  }
  const lessons=[...earlyLessons,...laterLessons,...examLessons]
  const rows = lessons.flatMap(c=>c.steps.map(s=>({title:s.title,lesson:c.id,section:s.title,
    detail:c.title,terms:[c.title,s.title,s.teach,s.example,s.translation].join(' ')})))
  words.forEach((list,i)=>list.split(',').forEach(raw=>{
    const [word,kana,meaning]=raw.split(' ')
    rows.push({title:word,lesson:i+1,detail:kana+' · '+meaning.replaceAll('-',' '),vocab:true,terms:raw})
  }))
  cards.forEach(card=>rows.push({title:card.word,detail:card.meaning,terms:[card.meaning,card.word,card.kana,...card.forms,...card.readings].join(' '),card}))
  rows.unshift({title:'Form the て-form',lesson:6,detail:'Practise by verb ending or exception',terms:teAlias,drill:true})
  const search = query => {
    let q=normalize(query)
    const m=q.match(/^(?:lesson|chapter|l)\s*(\d+)\b\s*|^(\d+)$/)
    const lesson=m?Number(m[1]||m[2]):null
    if(m)q=q.slice(m[0].length)
    return rows.filter(r=>(lesson===null||r.lesson===lesson)&&normalize(r.terms).includes(q))
  }
  const dialog=document.createElement('dialog')
  dialog.id='fieldTools'
  dialog.setAttribute('aria-labelledby','fieldTitle')
  document.body.append(dialog)
  function add(parent,tag,text){
    const el=document.createElement(tag)
    if(text!==undefined)el.textContent=text
    parent.append(el)
    return el
  }
  function btn(parent,label,fn){
    const b=add(parent,'button',label)
    b.type='button'
    b.onclick=fn
    return b
  }
  function select(parent,label,entries,onChange){
    const l=add(parent,'label',label+' ')
    const s=add(l,'select')
    entries.forEach(([v,t])=>s.add(new Option(t,v)))
    s.onchange=onChange
    return s
  }
  const head=add(dialog,'header')
  add(head,'h2','Study index').id='fieldTitle'
  btn(head,'Close',()=>dialog.close())
  const tabs=add(dialog,'nav')
  const body=add(dialog,'section')
  function open(mode='search',selected){
    if(!dialog.open)dialog.showModal()
    body.replaceChildren()
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
    if(mode==='forms')explorer(selected)
    else if(mode==='drill')drill(selected)
    else index()
  }
  for(const [mode,label] of [['search','Search'],['forms','Conjugation explorer'],['drill','て-form practice']])
    btn(tabs,label,()=>open(mode)).dataset.mode=mode
  function goto(r){
    if(r.card)return open('forms',r.card)
    if(r.drill)return open('drill')
    dialog.close()
    if(r.vocab){
      location.hash='drills'
      $('lesson').value=r.lesson
      $('mode').selectedIndex=5
      switchTo(5)
    }else{
      location.hash='learn'
      $('chooseChapter').value=r.lesson
      $('chooseChapter').onchange()
      $('chooseStep').value=r.section
      $('chooseStep').onchange()
    }
  }
  function index(){
    const l=add(body,'label','Search Japanese, English, a conjugated word or a lesson')
    const input=add(l,'input')
    input.type='search'
    input.placeholder='Try te form, かいて or lesson 8'
    const count=add(body,'small')
    count.setAttribute('aria-live','polite')
    const list=add(body,'div')
    list.className='fieldResults'
    let limit=18
    function render(){
      const hits=search(input.value)
      count.textContent=hits.length+' matches'
      list.replaceChildren()
      hits.slice(0,limit).forEach(r=>{
        const b=btn(list,r.title,()=>goto(r))
        add(b,'small',(r.lesson?'Lesson '+r.lesson+' · ':'')+r.detail)
      })
      if(hits.length>limit)btn(list,'Show more',()=>{limit+=18;render()})
      if(!hits.length)add(list,'p','Try the dictionary form, a kana reading or a lesson number.')
    }
    input.oninput=()=>{limit=18;render()}
    render()
    input.focus()
  }
  function explorer(selected=cards[0]){
    const choice=select(body,'Word',cards.map(c=>[c.word,c.word+' · '+c.meaning]),()=>open('forms',cards.find(c=>c.word===choice.value)))
    choice.value=selected.word
    add(body,'p',selected.note)
    const table=add(body,'table')
    const tr=add(table,'tr')
    ;['Form','Japanese','Reading'].forEach(x=>add(tr,'th',x))
    labels.forEach((label,i)=>{
      const row=add(table,'tr')
      ;[label,selected.forms[i],selected.readings[i]].forEach(x=>add(row,'td',x))
    })
    if(selected.group)btn(body,'Practise this ending',()=>open('drill',selected.group))
  }
  function drill(initial='all'){
    const category=select(body,'Verb group',[['all','All groups'],...Object.entries(groups)],()=>{bag=[];next()})
    category.value=initial
    const exercise=add(body,'section')
    let bag=[]
    function next(){
      if(!bag.length){
        bag=cards.filter(c=>c.group&&(category.value==='all'||c.group===category.value))
        for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
      }
      const c=bag.pop()
      exercise.replaceChildren()
      add(exercise,'p','Write the て-form in kana or kanji.')
      add(exercise,'h3',c.word+' · '+c.kana)
      const form=add(exercise,'form')
      const label=add(form,'label','Your answer')
      const input=add(label,'input')
      input.autocomplete='off'
      input.lang='ja'
      const submit=add(form,'button','Check')
      const status=add(exercise,'p')
      status.setAttribute('role','status')
      form.onsubmit=e=>{
        e.preventDefault()
        if(!input.value.trim()||submit.disabled)return
        const correct=[c.forms[8],c.readings[8]].includes(normalize(input.value))
        input.disabled=submit.disabled=true
        window.dispatchEvent(new CustomEvent('field-recall',{detail:{skill:'te-form',item:c.word,group:c.group,correct,firstTry:true}}))
        status.textContent=(correct?'Correct. ':'Answer: ')+c.forms[8]+'（'+c.readings[8]+'） · '+c.note
        btn(exercise,'Next word',next).focus()
      }
      input.focus()
    }
    next()
  }
  window.openFieldTools=open
  const launchers=document.querySelectorAll('[data-field-tools]')
  if(launchers.length)launchers.forEach(el=>el.addEventListener('click',()=>open(el.dataset.fieldTools||'search')))
  else btn(document.querySelector('nav[aria-label="Study tools"]')||document.body,'Study index',()=>open())
})()
