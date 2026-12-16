// Local recall evidence. Session counts require a 30-minute gap between answers.
(() => {
  const key = 'japc11.recall.v1'
  const hour = 3600000
  const blank = () => ({version:1, skills:{}, pins:[], errors:[], corrected:[], endings:[], stamps:[]})
  const stampNames = {
    forms:['て','Form collector','Answer て-form prompts correctly across four ending groups.'],
    repairs:['↺','Second reading','Correct three different previously missed items.'],
    mock:['✓','Exam day','Complete and score a full paper mock.']
  }
  function validate(v) {
    const list = (a, n, predicate) => Array.isArray(a) && a.length<=n && a.every(predicate)
    const token = x => typeof x==='string' && x.length>0 && x.length<=100
    const time = x => Number.isSafeInteger(x) && x>=0 && x<=Date.now()+hour
    if(!v || v.version!==1 || !v.skills || typeof v.skills!=='object' || Array.isArray(v.skills)) return false
    if(!list(Object.entries(v.skills),120,([k,s])=> token(k) && !['__proto__','prototype','constructor'].includes(k) && s && time(s.last) && time(s.pass) && [0,1,2].includes(s.sessions))) return false
    return list(v.pins,12,n=>Number.isInteger(n)&&n>=1&&n<=12) && list(v.stamps,3,x=>Object.hasOwn(stampNames,x)) &&
      list(v.errors,2000,token) && list(v.corrected,3,token) && list(v.endings,20,token)
  }
  function status(s,now) {
    if(!s)return 'New'
    if(!s.sessions || now-s.last >= (s.sessions===2?7:1)*24*hour)return 'Due for review'
    return s.sessions===2?'Retained':'Practised'
  }
  const endingGroups = {'って':'tt','んで':'nd','いて':'ki','いで':'gi','して':'si'}
  function fieldCard(detail) {
    if(!detail || detail.skill!=='te-form' || detail.firstTry!==true || detail.assisted ||
      typeof detail.correct!=='boolean' || typeof detail.item!=='string' || !detail.item ||
      !['tt','nd','ki','gi','si','ru','ex'].includes(detail.group))return null
    return [6,detail.item+' → て-form','','','Conjugation • type the form',null,{endingGroup:detail.group}]
  }
  function record(v,card,correct,now) {
    const topic=String(card[4]).slice(0,100)
    if(!topic || ['__proto__','constructor','prototype'].includes(topic))return
    const id=(topic+'|'+card[1]).slice(0,100)
    const s=v.skills[topic] ||= {last:0,pass:0,sessions:0}
    if(correct){
      if(!s.sessions || now-s.last>=hour/2){s.sessions=Math.min(2,s.sessions+1);s.pass=now}
      if(v.errors.includes(id)){
        if(v.corrected.length<3 && !v.corrected.includes(id))v.corrected.push(id)
        v.errors=v.errors.filter(x=>x!==id)
      }
      if(/ → て-form$/.test(card[1])){
        const verb=card[1].split(' → ')[0], ending=String(card[2])
        const exceptional=verb==='行く'||verb==='来る'||verb.endsWith('する')
        const group=card[6]?.endingGroup || (exceptional?'ex':endingGroups[ending.slice(-2)]||'ru')
        if(!v.endings.includes(group))v.endings.push(group)
      }
    }else{
      s.sessions=0;s.pass=0
      if(!v.errors.includes(id))v.errors=[...v.errors.slice(-1999),id]
    }
    s.last=now
    if(v.endings.length>=4 && !v.stamps.includes('forms'))v.stamps.push('forms')
    if(v.corrected.length>=3 && !v.stamps.includes('repairs'))v.stamps.push('repairs')
  }
  if(typeof document==='undefined'){module.exports={blank,validate,status,record,fieldCard};return}
  let journal=blank()
  function load(){
    try{const data=JSON.parse(localStorage.getItem(key));if(validate(data))journal=data}catch{}
  }
  load()
  const byId=id=>document.getElementById(id)
  const box=document.createElement('section')
  box.style.cssText='padding:1rem;border-block:1px solid #d2c6b3;margin-block:1rem'
  byId('dashboard').append(box)
  function element(parent,tag,text){
    const el=document.createElement(tag);el.textContent=text;parent.append(el);return el
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify(journal))}
    catch{element(box,'p','Storage unavailable. Export this journal before closing.')}
  }
  function mockStamp(){
    try{
      const full=JSON.parse(localStorage.getItem('kotoba.mock.v1'))?.history?.full
      if(Array.isArray(full)&&full.length===3&&full.every(x=>Array.isArray(x)&&x[1]>0)&&!journal.stamps.includes('mock')){
        journal.stamps.push('mock');save()
      }
    }catch{}
  }
  function render(){
    mockStamp();box.replaceChildren()
    element(box,'h3','Recall journal')
    element(box,'p','Chapter completion tracks what you finished. Closed-book drill answers track recall. Retained takes correct answers at least 30 minutes apart. Review is due after a miss, after one day of practice, or after seven days of retention.')
    const now=Date.now()
    if(!Object.keys(journal.skills).length)element(box,'p','New · Try a closed-book drill to record your first answer.')
    for(const [name,s] of Object.entries(journal.skills).sort((a,b)=>a[1].sessions-b[1].sessions))
      element(box,'p',name+' · '+status(s,now))
    const weak=element(box,'button','Review missed drill questions')
    weak.onclick=()=>{byId('dashboard').close();location.hash='drills';switchTo(8)}
    const designs={
      forms:'M9 27c4-1 6-6 7-14m0 8 5-5m-6 6-4-5 M20 24c3-1 4-5 5-12m-1 6 4-3',
      repairs:'M12 18a8 8 0 1 1 2 9 M8 16l4 5 5-5 M16 24l3 3 6-8',
      mock:'M12 10h11l4 4v15H12z M22 10v5h5 M15 20h8 M15 24l2 2 5-5'
    }
    for(const [code,[,name,criterion]] of Object.entries(stampNames)){
      const earned=journal.stamps.includes(code)
      const row=element(box,'div','')
      row.style.cssText='display:flex;align-items:center;gap:.7rem;margin:.65rem 0'
      const ns='http://www.w3.org/2000/svg', art=document.createElementNS(ns,'svg')
      art.setAttribute('viewBox','0 0 40 40')
      art.setAttribute('aria-hidden','true')
      art.style.cssText='width:2.6rem;flex:none;transform:rotate(-5deg);color:'+(earned?'#a33728':'#686962')
      art.innerHTML='<rect x="3" y="3" width="34" height="34" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="'+designs[code]+'"/>'
      row.append(art)
      const caption=element(row,'div','')
      element(caption,'strong',name+' · '+(earned?'Earned':'Locked'))
      element(caption,'div',criterion)
    }
    element(box,'h4','Pinned lessons')
    if(!journal.pins.length)element(box,'p','Pin a lesson from Learn to return to it here.')
    for(const n of journal.pins){
      const b=element(box,'button','Lesson '+n)
      b.onclick=()=>{byId('dashboard').close();location.hash='learn';const select=byId('chooseChapter');select.value=n;select.dispatchEvent(new Event('change'))}
    }
    element(box,'h4','Recall journal backup')
    element(box,'p','This file contains recall evidence, earned stamps and pinned lessons.')
    const download=element(box,'button','Export journal')
    download.onclick=()=>{
      const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(journal)],{type:'application/json'}))
      a.href=u;a.download='japanese-recall-journal.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)
    }
    const label=element(box,'label','Restore journal from file ')
    const file=document.createElement('input');file.type='file';file.accept='.json,application/json';label.append(file)
    file.onchange=async()=>{
      try{
        const f=file.files[0];if(!f)return
        if(f.size>1000000)throw Error()
        const v=JSON.parse(await f.text());if(!validate(v))throw Error()
        if(!confirm('Replace recall evidence, stamps and lesson pins in this browser with this backup?'))return
        journal=v;save();render();updatePin()
      }catch{element(box,'p','This file could not be restored. Select a valid recall journal backup.')}
    }
  }
  const pin=element(byId('courseResources').parentElement,'button','Pin lesson')
  const lesson=()=>Number(byId('chooseChapter').value)
  function updatePin(){
    pin.hidden=lesson()<1||lesson()>12
    pin.textContent=journal.pins.includes(lesson())?'Unpin lesson':'Pin lesson'
  }
  pin.onclick=()=>{const n=lesson();if(n<1||n>12)return;journal.pins=journal.pins.includes(n)?journal.pins.filter(x=>x!==n):[...journal.pins,n];save();updatePin()}
  new MutationObserver(updatePin).observe(byId('chapterName'),{childList:true,subtree:true})
  new MutationObserver(()=>{if(byId('dashboard').open)render()}).observe(byId('dashboard'),{attributes:true,attributeFilter:['open']})
  addEventListener('storage',e=>{if(e.key===key){load();updatePin();if(byId('dashboard').open)render()}})
  addEventListener('field-recall',event=>{
    const card=fieldCard(event.detail)
    if(card)window.RecallJournal.record(card,event.detail.correct)
  })
  updatePin()
  window.RecallJournal={record(card,correct){load();record(journal,card,correct,Date.now());save()}}
})()
