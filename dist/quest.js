(() => {
  const panel = document.getElementById('quest')
  const launch = document.getElementById('questBtn')
  const storageKey = 'exam.fuji.v1'
  const profile = readStorage(storageKey, {answers:0, best:0, wins:0, run:null})
  const stations = ['Cedar forest', 'Stone steps', 'Cloud ridge', 'Mountain hut', 'Summit']
  const routes = {
    kana:'Kana', kanji:'Kanji readings', grammar:'Grammar', particles:'Particles', words:'Word classes & ideophones'
  }
  const supplies = [
    {name:'Tea', detail:'Start with an extra heart.', threshold:0, item:'hearts'},
    {name:'Lantern', detail:'Start with two hints.', threshold:5, item:'hints'},
    {name:'Charm', detail:'Block the first mistake, even on a steep trail.', threshold:12, item:'guards'}
  ]
  const rewards = [
    {name:'Rice ball', detail:'Recover up to two hearts.', apply:r => { r.hearts = Math.min(5,r.hearts+2) }},
    {name:'Wind charm', detail:'Block the next loss of hearts.', apply:r => { r.guards++ }},
    {name:'Lantern oil', detail:'Gain two hints. Each narrows one question.', apply:r => { r.hints+=2 }},
    {name:'Lucky bell', detail:'Earn 5 extra points on every future correct answer.', apply:r => { r.bonus+=5 }}
  ]
  let run = profile.run
  let body
  let keyboard = []

  function save() {
    profile.run = run
    persist(storageKey,profile)
  }
  function el(parent,tag,text='',className='') {
    const node = document.createElement(tag)
    node.className = className
    node.textContent = text
    parent.append(node)
    return node
  }
  function button(parent,text,action,className='') {
    const b = el(parent,'button',text,className)
    b.type = 'button'
    b.onclick = action
    return b
  }
  function tile(parent,name,detail,action) {
    const b = button(parent,'',action,'q-tile')
    el(b,'strong',name)
    el(b,'span',detail)
    return b
  }

  // Draw a small pixel landscape. The hiker moves up the trail as stages clear.
  function landscape(parent,position) {
    const canvas = el(parent,'canvas','','q-landscape')
    canvas.width = 352
    canvas.height = 92
    canvas.setAttribute('aria-hidden','true')
    const ctx = canvas.getContext('2d')
    const dusk = run && run.stage >= 3
    function box(x,y,w,h,color) {
      ctx.fillStyle = color
      ctx.fillRect(Math.round(x),Math.round(y),w,h)
    }
    function ridge(points,color) {
      for (let i=1;i<points.length;i++) {
        const [x0,y0]=points[i-1]
        const [x1,y1]=points[i]
        for (let x=x0;x<x1;x++) {
          const y = Math.round(y0+(y1-y0)*(x-x0)/(x1-x0))
          box(x,y,1,92-y,color)
        }
      }
    }
    const sky = ctx.createLinearGradient(0,0,0,88)
    sky.addColorStop(0,dusk?'#7378a7':'#86c6c7')
    sky.addColorStop(1,dusk?'#ffba88':'#fff1c8')
    box(0,0,352,92,sky)
    for (let y=-18;y<=18;y++) {
      const w = Math.round(Math.sqrt(18*18-y*y))
      box(78-w,34+y,w*2,1,dusk?'#ff9169':'#fff3c9')
    }
    for (const [x,y] of [[11,19],[83,41],[131,14],[299,24]]) {
      box(x,y,43,3,'#fff6df')
      box(x+12,y-3,20,3,'#fff6df')
      box(x+16,y-5,10,2,'#fff6df')
      box(x+47,y+1,7,2,'#fff6df')
    }
    ridge([[0,37],[38,54],[55,49],[89,60],[132,31],[181,69],[249,40],[310,60],[352,37]],dusk?'#877692':'#79aaa1')
    ridge([[0,70],[45,50],[100,74],[182,58],[215,44],[252,17],[274,17],[318,53],[352,70]],dusk?'#484c77':'#426e76')
    ridge([[214,46],[252,17],[274,17],[310,47]],'#fff9e6')
    ridge([[0,83],[40,77],[144,65],[194,54],[232,34],[238,39],[251,27],[256,34],[265,29],[276,37],[278,30],[302,40],[352,61]],dusk?'#4a4b70':'#426e76')
    ridge([[0,70],[61,82],[133,58],[168,60],[184,52],[204,58],[242,39],[292,63],[352,45]],dusk?'#373f5c':'#2e5e56')
    ridge([[0,81],[25,74],[77,78],[123,68],[165,77],[227,52],[284,78],[352,63]],dusk?'#222d47':'#17483f')
    for(let i=0;i<38;i++) {
      const x = (i*37)%360
      const h = 7+(i*19)%18
      for(let y=0;y<h;y++) {
        const width = Math.floor(y/4)
        box(x-width,92-h+y,2*width+1,1,dusk?'#20283c':'#12382e')
      }
    }
    const path = [[26,73],[82,69],[134,53],[185,53],[225,36],[263,16]]
    for (let i=1;i<path.length;i++){
      const [x,y]=path[i-1]
      const [nx,ny]=path[i]
      for(let step=0;step<1;step+=.12){
        box(x+(nx-x)*step,y+(ny-y)*step,3,2,i<=position?'#ffd36a':'#d7e3de')
      }
    }
    path.forEach(([x,y],i)=>{
      box(x-4,y-4,9,9,'#183734')
      box(x-3,y-3,7,7,i<=position?'#ffca54':'#f8f6dd')
    })
    box(270,3,1,14,'#413e46')
    box(271,3,10,6,'#eb583a')
    box(281,4,3,5,'#c43c25')
    const [x,y] = path[position]
    const sprite=['   rrrr   ','  rrrrrr  ',' rrrrrrrr ','  bbsssb  ','  bbssbs  ','   ssss   ',' wwrrrrrr ',' bbbrwwb  ',' bbbrwwbs ','  brrrr   ','   b  b   ','  bb  bb  ']
    const palette={b:'#202331',s:'#ffce93',r:'#f15336',w:'#ffefc0'}
    sprite.forEach((row,j)=>[...row].forEach((c,i)=>{
      if(palette[c])box(x+i-5,y+j-15,1,1,palette[c])
    }))
  }

  function start(supply) {
    run = {stage:0, phase:'path', hearts:3, hints:0, guards:0, bonus:0, score:0,
      correct:0, answered:0, seen:[], mistakes:[], startCount:profile.answers}
    run[supply.item] += supply.item==='hints'?2:1
    prepareFork()
  }
  function prepareFork() {
    run.phase='path'
    run.fork=shuffleList(Object.keys(routes)).slice(0,2)
    if(run.stage===4) return takePath('mixed',false)
    save()
    render()
  }
  function takePath(topic,steep) {
    run.topic=topic
    run.steep=steep
    run.index=0
    run.size=run.stage===4?5:3
    if(run.stage===4)run.retries=shuffleList(run.mistakes).slice(0,2)
    deal()
  }
  function deal() {
    // At the summit, re-test missed material with newly shuffled choices.
    const redo = run.stage===4 && run.index%2===1 && run.retries.pop()
    if(redo){
      run.card=redo.card.slice()
      run.card[6]={...redo.card[6],options:shuffleList(redo.card[6].options)}
    }else{
      run.card=getChallengeCard(run.topic,new Set(run.seen))
    }
    run.seen.push(run.card[1])
    run.hidden=[]
    run.phase='question'
    save()
    render()
  }
  function answer(value) {
    if(run.phase!=='question')return
    const correct=value===run.card[2]
    run.choice=value
    run.phase='feedback'
    run.answered++
    if(correct){
      run.correct++
      profile.answers++
      const points=(run.steep?20:10)+run.bonus
      run.score+=points
      run.message='Correct · +'+points+' points'
    }else{
      run.mistakes.push({card:run.card,value})
      if(run.guards){
        run.guards--
        run.message='Charm used · no hearts lost'
      }else{
        const cost=run.steep?2:1
        const lost=Math.min(run.hearts,cost)
        run.hearts-=lost
        run.message=lost===2?'Missed · −2 hearts':'Missed · −1 heart'
      }
    }
    save()
    render()
  }
  function proceed() {
    if(run.phase!=='feedback')return
    if(!run.hearts)return finish(false)
    run.index++
    if(run.index<run.size)return deal()
    if(run.stage===4)return finish(true)
    run.phase='reward'
    run.offers=shuffleList(rewards.map((_,i)=>i).filter(i=>i!==0||run.hearts<5)).slice(0,2)
    save()
    render()
  }
  function finish(won) {
    run.phase='result'
    run.won=won
    if(won)profile.wins++
    profile.best=Math.max(profile.best,run.score)
    save()
    render()
  }
  function useHint() {
    if(!run.hints||run.phase!=='question'||run.hidden.length)return
    const options=run.card[6].options
    run.hidden=shuffleList(options.filter(x=>x!==run.card[2])).slice(0,options.length-2)
    run.hints--
    save()
    render()
  }
  function home() {
    landscape(body,0)
    el(body,'h2','Climb Mount Fuji')
    el(body,'p','Choose a trail at each station. Answer 17 questions to reach the summit. Each miss costs hearts. At zero, start again with any supplies you’ve unlocked.')
    el(body,'div','Best '+profile.best+' pts　·　'+profile.wins+' summits　·　'+profile.answers+' correct','q-record')
    el(body,'h3','Pick a starting supply')
    const tiles=el(body,'div','','q-supplies')
    for(const supply of supplies){
      const locked=profile.answers<supply.threshold
      const info=locked?'Unlock after '+supply.threshold+' correct answers across runs.':supply.detail
      const b=tile(tiles,supply.name,info,()=>start(supply))
      b.disabled=locked
    }
    el(body,'small','Runs save on this browser. You can close the window and return later.')
  }
  function fork() {
    landscape(body,run.stage)
    el(body,'h2',stations[run.stage])
    el(body,'p','Choose a trail for three questions. Finish the station to pick a reward.')
    const tiles=el(body,'div','','q-pair')
    run.fork.forEach((topic,i)=>{
      const steep=i===1
      const cost=steep?'−2 hearts':'−1 heart'
      const points=(steep?20:10)+run.bonus
      const b=tile(tiles,routes[topic],points+' points per correct answer\n'+cost+' per miss',()=>takePath(topic,steep))
      const label=document.createElement('small')
      label.textContent=steep?'Steep trail':'Gentle trail'
      b.prepend(label)
    })
  }
  function showQuestion() {
    const [,prompt,key,why,title,,meta]=run.card
    const answered=run.phase==='feedback'
    el(body,'small',stations[run.stage]+'　·　'+(run.index+1)+' / '+run.size+'　·　'+(run.stage===4?'Summit challenge':routes[run.topic]))
    el(body,'p',title,'q-instruction')
    el(body,'h3',prompt,'q-prompt')
    const options=el(body,'div','','q-pair')
    for(const option of meta.options){
      const b=button(options,option,()=>answer(option),'q-option')
      b.disabled=answered||run.hidden.includes(option)
      keyboard.push(b)
      b.dataset.key=String(keyboard.length)
      if(answered){
        if(option===key)b.classList.add('q-correct')
        else if(option===run.choice)b.classList.add('q-wrong')
      }
    }
    if(!answered){
      panel.focus({preventScroll:true})
      if(run.hints&&meta.options.length>2&&!run.hidden.length)button(body,'Use hint · narrow to two',useHint)
      return
    }
    const result=el(body,'div','',run.choice===key?'q-feedback':'q-feedback q-miss')
    result.setAttribute('role','status')
    el(result,'strong',run.message)
    el(result,'p','Answer　'+key)
    el(result,'div',why)
    const last=run.index+1===run.size
    const label=!run.hearts||last&&run.stage===4?'See results':last?'Choose reward':'Continue →'
    const next=button(body,label,proceed,'primary')
    next.focus({preventScroll:true})
    next.scrollIntoView({block:'nearest'})
  }
  function reward() {
    landscape(body,run.stage+1)
    el(body,'h2','Station cleared')
    el(body,'p',run.stage===3?'Pick a reward for the five-question summit challenge. Watch for earlier misses.':'Choose one reward for the rest of this climb.')
    const tiles=el(body,'div','','q-pair')
    for(const i of run.offers){
      const item=rewards[i]
      tile(tiles,item.name,item.detail,()=>{
        item.apply(run)
        run.stage++
        prepareFork()
      })
    }
  }
  function results() {
    landscape(body,run.won?5:run.stage)
    el(body,'h2',run.won?'Summit reached!':run.hearts?'Climb finished':'Out of hearts')
    el(body,'p',run.score+' points　·　'+run.correct+' / '+run.answered+' correct　·　Best '+profile.best)
    for(const item of supplies){
      if(run.startCount<item.threshold&&profile.answers>=item.threshold)el(body,'strong','Unlocked '+item.name+' for future climbs. ','q-record')
    }
    button(body,'New climb',reset,'primary')
    if(run.mistakes.length)el(body,'h3','Review missed questions')
    for(const {card,value} of run.mistakes){
      const detail=el(body,'details')
      el(detail,'summary',card[1])
      el(detail,'p','You chose '+value+'　·　Answer '+card[2]+'\n'+card[3])
    }
  }
  function reset(){
    run=null
    save()
    render()
  }
  function render() {
    keyboard=[]
    panel.replaceChildren()
    const head=el(panel,'div','','q-head')
    el(head,'strong','Study Quest')
    if(run&&run.phase!=='result')el(head,'small','Station '+(run.stage+1)+' / 5')
    button(head,'Close',()=>panel.close())
    body=el(panel,'div','','q-body')
    panel.scrollTop=0
    if(!run)return home()
    if(run.phase==='result')return results()
    const status=el(body,'div','','q-status')
    const hearts=el(status,'b','♥'.repeat(run.hearts)+'♡'.repeat(5-run.hearts))
    hearts.setAttribute('aria-label',run.hearts+' hearts left')
    el(status,'span',run.score+' pts')
    el(status,'span',run.hints+' hints')
    el(status,'span',run.guards+' guards')
    if(run.phase==='path')fork()
    else if(run.phase==='reward')reward()
    else showQuestion()
    const exit=el(body,'nav','','q-exit')
    button(exit,'End climb',()=>{
      exit.replaceChildren()
      button(exit,'Keep climbing',render)
      button(exit,'End this run',()=>finish(false))
    })
  }
  document.addEventListener('keydown',event=>{
    if(!panel.open||event.repeat||event.ctrlKey||event.metaKey||event.altKey||!run||run.phase!=='question')return
    if(/^[1-4]$/.test(event.key)){
      event.preventDefault()
      keyboard[Number(event.key)-1]?.click()
    }
  })
  launch.onclick=()=>{
    panel.showModal()
    render()
  }
})()
