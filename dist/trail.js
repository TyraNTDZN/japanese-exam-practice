// The engine owns combat and routes. This dialog owns controls and local progress.
(() => {
  const panel = document.getElementById('lantern')
  const launch = document.getElementById('trailPlay')
  const storageKey = 'japc11.trail.1'
  const profile = readStorage(storageKey,{run:null,plays:0,wins:0})
  const lengths = {short:'Crossing · 4 stops', full:'Pilgrimage · 8 stops', night:'Nightfall · hard'}
  const signs = {fight:'火',elite:'強',camp:'休',shop:'市',event:'神',boss:'天'}
  let run = profile.run
  let view = ''
  let page, quickKeys = []
  let length = profile.mode || 'short'
  let focus = profile.focus || 'exam'
  let charm = profile.charm || 'ember'

  function add(parent,tag,cls='',text=''){
    const node = document.createElement(tag)
    node.className = cls
    node.textContent = text
    parent.append(node)
    return node
  }
  const div = (p,c='',t='') => add(p,'div',c,t)
  const tip = (p,t) => add(p,'small','lt-tip',t)
  const note = (p,t) => add(p,'p','lt-dim',t)
  const heading = (p,t) => add(p,'h2','',t)
  function button(p,label,action,cls=''){
    const b = add(p,'button',cls,label)
    b.type = 'button'
    b.onclick = () => {if(b.isConnected && !b.disabled) action()}
    return b
  }
  function sprite(p,kind,cls=''){
    const img = add(p,'img',cls)
    img.src = 'lantern/'+kind+'.svg'
    img.alt = ''
    img.draggable = false
  }
  function select(p,title,items,selected,change){
    const l=add(p,'label','',title), s=add(l,'select')
    for(const [key,name] of Object.entries(items))s.add(new Option(name,key,false,key===selected))
    s.onchange=()=>change(s.value)
  }
  function choose(p,title,description,action,cls='lt-pick'){
    const b=button(p,'',action,cls)
    add(b,'strong','',title)
    add(b,'span','',description)
    return b
  }
  function setLaunch(){
    const active=run && run.phase!=='result'
    launch.textContent=active?'Resume Lantern Trail':'Play Lantern Trail'
    const label=document.getElementById('trailLabel')
    if(label)label.textContent=active?'Saved journey · Stop '+(run.step+1)+' of '+run.map.length:'Deck-building roguelike'
  }
  function save(){
    profile.run=run
    persist(storageKey,profile)
    setLaunch()
  }
  function action(fn,...args){
    const before=run.phase
    fn(run,...args)
    if(run.phase==='result' && before!=='result'){
      profile.plays++
      if(run.outcome==='won')profile.wins++
    }
    view=''
    save()
    render(before===run.phase)
  }
  function subview(key){view=key;render()}
  function home(){
    const hero=div(page,'lt-home')
    sprite(hero,'fox','lt-herofox')
    const copy=div(hero,'lt-copy')
    add(copy,'h1','','Lantern Trail')
    add(copy,'p','','Guide the lantern fox through a spirit forest. Answer Japanese questions to power your hand of cards.')
    const setup=div(page,'lt-setup')
    const prefs=div(setup,'lt-prefs')
    const journeys={...lengths}
    if(!profile.wins)delete journeys.night
    if(!journeys[length])length='short'
    select(prefs,'Journey',journeys,length,x=>length=x)
    select(prefs,'Study focus',Trail.topics,focus,x=>focus=x)
    tip(setup,'Choose a starting charm')
    const charms=div(setup,'lt-choices')
    for(const [key,info] of Object.entries(Trail.decks)){
      const b=choose(charms,info.name,info.note,()=>{
        charm=key
        for(const candidate of charms.children)candidate.setAttribute('aria-pressed',String(candidate===b))
      })
      b.setAttribute('aria-pressed',String(key===charm))
    }
    const nav=add(setup,'nav','lt-line')
    button(nav,'Start journey',()=>{
      Object.assign(profile,{mode:length,focus,charm})
      run=Trail.create(length,focus,charm)
      save()
      render()
    },'lt-gold')
    note(nav,profile.wins?profile.wins+' wins · Nightfall available':'Reach the river gate to unlock Nightfall.')
  }
  function chart(p){
    const box=div(p,'lt-chart')
    box.style.setProperty('--rows',run.map.length)
    box.setAttribute('aria-hidden','true')
    const ns='http://www.w3.org/2000/svg', svg=document.createElementNS(ns,'svg')
    svg.setAttribute('viewBox','0 0 100 100')
    svg.setAttribute('preserveAspectRatio','none')
    box.append(svg)
    const x=n=>10+n.x*80, y=i=>100-(i+.5)*100/run.map.length
    const next=Trail.available(run)
    for(const [i,row] of run.map.entries())for(const node of row){
      const past=run.path[i]?.id===node.id, active=!run.path[i] && next.some(n=>n.id===node.id)
      for(const prev of run.map[i-1]||[]){
        if(!Trail.reachable(prev,node))continue
        const line=document.createElementNS(ns,'path')
        line.setAttribute('d','M'+x(prev)+' '+y(i-1)+' L'+x(node)+' '+y(i))
        line.setAttribute('vector-effect','non-scaling-stroke')
        if(run.path[i-1]?.id===prev.id && (past||active))line.setAttribute('class',past?'walked':'reachable')
        svg.append(line)
      }
      const dot=div(box,'lt-dot '+(past?'walked':active?'reachable':''),signs[node.kind])
      dot.style.left=x(node)+'%'
      dot.style.top=y(i)+'%'
      if(active)add(dot,'b','',String(next.findIndex(n=>n.id===node.id)+1))
    }
  }
  function map(){
    const wrap=div(page,'lt-mapview'), info=div(wrap,'lt-info')
    tip(info,'Stop '+(run.step+1)+' of '+run.map.length+' · '+Trail.topics[run.focus])
    heading(info,run.step===0?'Pick a trail':run.step===run.map.length-1?'The river gate':'Choose your next stop')
    if(run.step===0)note(info,'Win a spirit encounter to draft a new card. The lines show where each path leads.')
    const list=div(info,'lt-nodes')
    for(const [i,n] of Trail.available(run).entries()){
      const b=button(list,'',()=>action(Trail.enter,n.id),'lt-node '+n.kind)
      add(b,'b','lt-number',String(i+1))
      const names={fight:'Card draft',elite:'Tougher fight + charm',boss:'Final encounter',shop:'Buy cards, heal or thin your deck',event:'Trade HP for a charm or collect a blessing',camp:'Heal or upgrade a card'}
      const text=div(b)
      add(text,'strong','',n.enemy?(n.kind==='elite'?'Elder · ':'')+Trail.spirits[n.enemy].name:Trail.labels[n.kind])
      add(text,'span','',(n.enemy?Trail.topics[n.study]+' · ':'')+names[n.kind])
      if(n.enemy)sprite(b,n.enemy)
      else div(b,'lt-symbol',signs[n.kind])
      quickKeys.push(b)
    }
    const right=div(wrap,'lt-mapbox')
    chart(right)
    div(right,'lt-legend','火 Spirit　強 Elder　休 Camp　市 Market　神 Shrine　天 Guardian')
  }
  function scene(){
    const f=run.fight, stage=div(page,'lt-stage')
    function side(cls,creature,spriteClass,name,hp,max){
      const who=div(stage,cls)
      sprite(who,creature,spriteClass)
      const health=div(who,'lt-health')
      add(health,'strong','',name)
      add(health,'span','',hp+' / '+max+' HP')
      const bar=add(health,'i')
      bar.style.setProperty('--hp',(100*hp/max)+'%')
    }
    side('lt-left','fox','lt-traveller','Lantern fox',run.hp,run.max)
    side('lt-right',run.node.enemy,'lt-enemy',(f.elite?'Elder ':'')+Trail.spirits[run.node.enemy].name,f.hp,f.max)
    const label=div(stage,'lt-intent')
    add(label,'b','',f.charging?'Charging · +3 next attack':'Incoming · '+f.intent+' damage')
    add(label,'span','',f.shield+' block'+(f.power?' · +'+f.power+' per hit':''))
    return stage
  }
  function card(p,code,fn,footer){
    const c=Trail.spec(code)
    const b=fn?button(p,'',fn):div(p)
    b.className='lt-card '+c.family
    const top=div(b,'lt-cardtop')
    const cost=add(top,'b','lt-cost',String(c.cost))
    cost.setAttribute('aria-label',c.cost+' energy')
    div(top,'lt-disc',c.glyph).setAttribute('aria-hidden','true')
    const body=div(b,'lt-ink')
    add(body,'strong','',c.name)
    add(body,'span','',c.desc)
    if(footer)add(body,'em','',footer)
    return b
  }
  function cardsByName(){
    return Array.from(new Set(run.deck)).map(code=>({code,index:run.deck.indexOf(code),count:run.deck.filter(x=>x===code).length}))
  }
  function infoBox(p,name,body){
    const box=div(p,'lt-relic')
    add(box,'strong','',name)
    add(box,'span','',body)
  }
  function charmBox(p,code,prefix=''){
    const c=Trail.relics[code]
    infoBox(p,prefix+c.name,c.note)
  }
  function deck(){
    heading(page,'Your deck')
    const row=div(page,'lt-cards')
    for(const {code,count} of cardsByName())card(row,code,null,count+' in deck')
    add(page,'h3','','Charms')
    for(const key of run.relics)charmBox(page,key)
  }
  function question(){
    const f=run.fight,q=f.q
    scene()
    const area=div(page,'lt-quiz')
    const labels=add(area,'nav','lt-line')
    tip(labels,(q.retry?'Review · ':'')+'Turn '+f.turn+' · '+q.title)
    add(labels,'span','lt-dim','Correct +3 energy · Miss +1')
    add(area,'h2','lt-prompt',q.prompt)
    const choices=div(area,'lt-answers'+(q.options.some(o=>o.length>16)?' lt-long':''))
    for(const [i,o] of q.options.entries()){
      const b=button(choices,'',()=>action(Trail.answer,o))
      add(b,'kbd','',String(i+1))
      add(b,'span','',o)
      quickKeys.push(b)
    }
    if(run.message)note(area,run.message)
    const box=add(area,'details','lt-check')
    add(box,'summary','','Preview hand · '+f.hand.length+' cards')
    const row=div(box,'lt-cards')
    f.hand.forEach(c=>card(row,c))
  }
  function hand(){
    const f=run.fight,q=f.q
    const stage=scene()
    if(f.played)stage.classList.add('lt-played')
    if(!f.played){
      const right=f.choice===q.key
      const feedback=add(page,'details','lt-correct'+(right?'':' lt-missed'))
      add(feedback,'summary','',(right?'Correct':'Review')+' · '+q.key+' · '+f.initial+' energy')
      add(feedback,'p','',(right?'':'You chose '+f.choice+'. ')+q.why)
      feedback.open=!right
    }else{
      const latest=div(page,'lt-last',run.message)
      latest.setAttribute('role','status')
    }
    const nav=add(page,'nav','lt-line lt-turn'), energy=div(nav,'lt-power')
    add(energy,'strong','',f.energy+' energy')
    const usable=f.hand.some(k=>Trail.spec(k).cost<=f.energy)
    add(energy,'span','',usable?'Play a card below':'No playable cards')
    const damage=Math.max(0,f.intent-f.shield)
    const end=button(nav,'End turn · '+(damage?'−'+damage+' HP':'Safe'),()=>action(Trail.endTurn),usable?'':'lt-gold')
    if(!usable)end.focus({preventScroll:true})
    const hand=div(page,'lt-cards lt-hand')
    for(const [i,code] of f.hand.entries()){
      const prediction=Trail.preview(run,code)
      const numbers=[prediction.damage && prediction.damage+' dmg',prediction.block && prediction.block+' block'].filter(Boolean).join(' · ')
      const c=card(hand,code,()=>action(Trail.play,i),numbers?'Now '+numbers:'')
      c.disabled=Trail.spec(code).cost>f.energy
      quickKeys.push(c)
    }
    const piles=div(page,'lt-piles')
    add(piles,'span','',f.pile.length+' to draw · '+f.bin.length+' discarded')
  }
  function reward(){
    const offer=run.reward
    heading(page,Trail.spirits[run.node.enemy].name+' cleared')
    note(page,'You earned '+offer.coins+' coins. Draft one card, or skip for another 5 coins.')
    if(offer.gift)charmBox(page,offer.gift,'New charm · ')
    const row=div(page,'lt-cards lt-prize')
    offer.cards.forEach((code,i)=>card(row,code,()=>action(Trail.reward,i),'Take card'))
    button(page,'Skip for 5 coins',()=>action(Trail.reward,-1))
  }
  function camp(){
    heading(page,'Campfire')
    note(page,'Recover up to 14 HP or upgrade one card for this journey.')
    const recovery=Math.min(14,run.max-run.hp)
    button(page,'Rest · Heal '+recovery+' HP',()=>action(Trail.camp,-1),'lt-gold').disabled=!recovery
    const upgrades=cardsByName().filter(({code})=>!Trail.spec(code).up)
    if(!upgrades.length&&!recovery)button(page,'Continue journey',()=>action(Trail.leave))
    if(upgrades.length)add(page,'h3','','Available upgrades')
    const list=div(page,'lt-cards')
    for(const {code,index} of upgrades)card(list,code+'+',()=>action(Trail.camp,index),'Upgrade '+Trail.spec(code).name)
  }
  function event(){
    heading(page,'Shrine of wishes')
    const list=div(page,'lt-choices')
    if(run.gift){
      const c=Trail.relics[run.gift]
      choose(list,'Give 5 HP · '+c.name,c.note,()=>action(Trail.shrine,true)).disabled=run.hp<=5
    }
    choose(list,'Take the blessing','Heal up to 6 HP and gain 6 coins.',()=>action(Trail.shrine,false))
  }
  function shop(){
    const stock=run.shop, nav=add(page,'nav','lt-line')
    heading(nav,'Night market')
    button(nav,'Leave market',()=>action(Trail.leave),'lt-gold')
    note(page,'You have '+run.coins+' coins.')
    const row=div(page,'lt-cards lt-prize')
    stock.cards.forEach((code,i)=>{
      if(code)card(row,code,()=>action(Trail.buy,'card',i),'Buy · 14 coins').disabled=run.coins<14
    })
    if(stock.tea)button(page,'Tea · Heal up to 12 HP for 10 coins',()=>action(Trail.buy,'tea'),'lt-wide').disabled=run.coins<10||run.hp===run.max
    if(stock.relic){
      const c=Trail.relics[stock.relic]
      choose(page,c.name+' · 23 coins',c.note,()=>action(Trail.buy,'relic'),'lt-wide lt-pick').disabled=run.coins<23
    }
    if(stock.trim&&run.deck.length>5){
      const remove=add(page,'details','lt-check')
      add(remove,'summary','','Remove one card · 9 coins')
      const options=add(remove,'nav','lt-line')
      for(const {index,code} of cardsByName())button(options,Trail.spec(code).name,()=>action(Trail.buy,'trim',index)).disabled=run.coins<9
    }
  }
  function help(){
    heading(page,'How to play')
    const steps=[
      ['Choose a path','The numbered stops are connected to your last stop. Elder spirits have more health and award an extra charm.'],
      ['Answer to gain energy','Each turn starts with a Japanese question. A correct answer earns 3 energy. A miss earns 1 and puts the question in your review queue.'],
      ['Play your hand','Each card shows its energy cost in the corner. Use attacks to reduce the spirit’s HP and block to absorb its next attack. You can play several cards per turn.'],
      ['End the turn','The spirit makes its displayed move. Unused energy and block expire. Draw a new hand. Your discard pile is shuffled when the draw pile runs out.'],
      ['Build your deck','Draft cards after encounters. Visit a camp to heal or upgrade. Spend coins at the market. Defeat the river dragon to win.']
    ]
    for(const [name,body] of steps)infoBox(page,name,body)
    note(page,'Use 1–7 for the available route, answer or card. Tab moves between controls. Escape closes the game and your run saves in this browser.')
  }
  function result(){
    const label=run.outcome==='won'?'River gate reached':run.outcome==='lost'?'The fox returns home':'Journey ended'
    const hero=div(page,'lt-home lt-result')
    sprite(hero,'fox','lt-herofox')
    const caption=div(hero,'lt-copy')
    tip(caption,lengths[run.mode])
    heading(caption,label)
    add(caption,'p','',run.wins+' spirits cleared · '+run.correct+' / '+run.total+' answers correct')
    if(run.outcome==='won'&&profile.wins===1)add(caption,'p','','Nightfall unlocked.')
    const nav=add(page,'nav','lt-line')
    button(nav,'New journey',()=>{
      run=null
      save()
      render()
    },'lt-gold')
    if(run.misses.length){
      add(page,'h3','','Review missed answers')
      for(const {q,value} of run.misses){
        const d=add(page,'details','lt-check')
        add(d,'summary','',q.prompt)
        add(d,'p','','Your choice · '+value+'\nAnswer · '+q.key+'\n'+q.why)
      }
    }
  }
  function abandon(){
    heading(page,'Finish this journey early?')
    note(page,'You can pause at any time with Save & close. Ending now takes you to the journey report.')
    const nav=add(page,'nav','lt-line')
    button(nav,'Keep playing',()=>subview(''),'lt-gold')
    button(nav,'End journey',()=>action(Trail.finish,'retired'))
  }
  const screens={map,question,hand,reward,camp,shop,event,result}
  function render(keepScroll=false){
    const scrolled=panel.scrollTop
    quickKeys=[]
    panel.replaceChildren()
    const head=div(panel,'lt-head')
    add(head,'strong','','Lantern Trail')
    const bar=add(head,'nav','lt-actions')
    const active=run&&run.phase!=='result'
    if(view)button(bar,'Back to '+(active?'journey':'game'),()=>subview(''),'lt-gold')
    else{
      if(run)button(bar,'Deck · '+run.deck.length,()=>subview('deck'))
      button(bar,'How to play',()=>subview('help'))
    }
    button(bar,active?'Save & close':'Close',()=>panel.close())
    page=div(panel,'lt-body')
    if(active){
      const stat=div(page,'lt-status')
      add(stat,'strong','','♥ '+run.hp+' / '+run.max+' HP')
      add(stat,'span','',run.coins+' coins')
      add(stat,'span','','Stop '+(run.step+1)+' / '+run.map.length)
    }
    if(view==='help')help()
    else if(view==='deck')deck()
    else if(view==='abandon')abandon()
    else if(run)screens[run.phase]()
    else home()
    if(active&&!view){
      const nav=add(page,'nav','lt-actions lt-foot')
      button(nav,'End journey early',()=>subview('abandon'))
    }
    if(!quickKeys.length||!quickKeys.every(b=>b.disabled))panel.focus({preventScroll:true})
    panel.scrollTop=keepScroll?scrolled:0
  }
  panel.tabIndex=-1
  panel.setAttribute('aria-label','Lantern Trail')
  panel.addEventListener('keydown',e=>{
    if(!panel.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.isComposing)return
    if(e.target.matches('input,textarea,select,summary'))return
    const index=Number(e.key)-1
    if(/^[1-7]$/.test(e.key)&&quickKeys[index]&&!quickKeys[index].disabled){
      e.preventDefault()
      quickKeys[index].click()
    }
  })
  window.openLanternTrail=()=>{
    view=''
    if(!panel.open)panel.showModal()
    render()
  }
  launch.addEventListener('click',window.openLanternTrail)
  setLaunch()
})()
