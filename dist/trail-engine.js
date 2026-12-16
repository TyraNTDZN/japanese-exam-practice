// Lantern Trail. All run state is serializable, including shuffled piles, offers and unanswered prompts.
const Trail = (() => {
  const decks = {
    ember: {name:'Firefly', note:'Your first hit each turn deals 2 extra damage.'},
    bark: {name:'Cypress', note:'Start each turn with 2 block.'},
    well: {name:'Spring', note:'Recover 5 HP after each victory.'}
  }
  const relics = {...decks,
    bell:{name:'Festival bell',note:'Every third correct answer gives 1 extra energy.'},
    sun:{name:'Sun coin',note:'Earn 7 extra coins at every victory.'},
    ink:{name:'Ink stone',note:'Your first card each turn gives 3 block.'},
    fan:{name:'Paper fan',note:'Draw an extra card each turn.'},
    tea:{name:'Green tea',note:'Begin every encounter with 1 extra energy.'},
    root:{name:'Old cedar',note:'Gain 8 max HP and heal 8 now.'}
  }
  const spirits = {
    moth:{name:'Moon moth',hp:17,plan:[5,7,4,8]},
    crane:{name:'Paper crane',hp:20,plan:[4,8,0,9]},
    mask:{name:'Festival mask',hp:18,plan:[7,0,9,5]},
    dragon:{name:'River dragon',hp:42,plan:[7,9,0,12,8]}
  }
  const cards={
    spark:['Foxfire','火',1,{hit:6},{hit:9}],
    leaf:['Leaf veil','木',1,{guard:6},{guard:9}],
    wave:['Tide','水',2,{hit:9,guard:5},{hit:12,guard:7}],
    star:['Starlight','夜',0,{hit:3},{hit:5}],
    blaze:['Sunrise','日',2,{hit:15},{hit:20}],
    moon:['Moonwell','月',1,{hit:4,heal:2},{hit:6,heal:3}],
    snow:['Snowfall','雪',1,{hit:4,chill:4},{hit:6,chill:6}],
    wind:['Tailwind','天',0,{draw:2},{draw:2,guard:4}],
    pine:['Pine oath','木',1,{guard:3,power:2},{guard:5,power:3}],
    echo:['Echo','聞',1,{hit:2,echo:4},{hit:4,echo:5}],
    mist:['Morning mist','朝',0,{guard:4},{guard:7}],
    stone:['River stone','山',1,{hit:3,bash:1},{hit:6,bash:1}],
    dawn:['First light','日',1,{hit:5,bank:1},{hit:9,bank:1}],
    bloom:['Blossom','赤',2,{hit:8,heal:5},{hit:12,heal:7}],
    storm:['Thunder','雨',2,{hit:6,repeat:2},{hit:8,repeat:2}]
  }
  function spec(code){
    const up=code.endsWith('+')
    const key=code.replace('+','')
    const [label,glyph,cost,base,plus]=cards[key]
    const fx=up?plus:base
    const text=[]
    if(fx.hit)text.push(fx.hit+' damage'+(fx.repeat?' twice':''))
    if(fx.bash)text.push('Add current block to damage')
    if(fx.echo)text.push('+'+fx.echo+' per card already played this turn')
    if(fx.guard)text.push(fx.guard+' block')
    if(fx.heal)text.push('Heal '+fx.heal+' HP')
    if(fx.draw)text.push('Draw up to '+fx.draw+' cards')
    if(fx.power)text.push('+'+fx.power+' per hit this fight')
    if(fx.chill)text.push('Cut this attack by '+fx.chill)
    if(fx.bank)text.push('+1 energy next turn')
    const family=fx.guard&&fx.hit?'tide':fx.heal||fx.draw||fx.bank||fx.power?'jade':fx.guard||fx.chill?'sky':'fire'
    return {name:label+(up?' +':''),glyph,cost,fx,up,family,desc:text.join('. ')+'.'}
  }
  const prizes=Object.keys(cards).slice(3)
  const topics={exam:'JAPC11 mix',all:'All topics',course:'Lessons 6–12',grammar:'Grammar',particles:'Particles',words:'Word classes',kanji:'Kanji',kana:'Kana',sov:'Sentence order',forms:'Conjugations'}
  const labels={fight:'Spirit',elite:'Elder',camp:'Camp',shop:'Market',event:'Shrine',boss:'Guardian'}
  const has=(r,k)=>r.relics.includes(k)
  const reachable=(from,to)=>Math.abs(from.x-to.x)<=.51
  function map(short,focus){
    const route=short?[['fight','fight'],['fight','elite','fight'],['camp','shop'],['boss']]:
      [['fight','fight'],['fight','elite','fight'],['event','shop'],['elite','fight','fight'],['event','camp'],['fight','elite','fight'],['shop','camp'],['boss']]
    const pool=focus==='exam'?['course','sov','forms','words','particles','kanji','grammar']:
      focus==='all'?['grammar','particles','words','kanji','kana','course','sov','forms']:[focus]
    let bag=[]
    function topic(used){
      if(!bag.length)bag=shuffleList(pool)
      const idx=bag.findIndex(k=>!used.has(k))
      return bag.splice(idx<0?0:idx,1)[0]
    }
    return route.map((row,i)=>{
      const used=new Set()
      const creatures=shuffleList(['moth','mask','crane'])
      return shuffleList(row).map((kind,j)=>{
        const x=row.length===3?j*.4+.1:row.length===2?j*.5+.25:.5
        const enemy=kind==='boss'?'dragon':kind==='elite'||kind==='fight'?creatures[j]:null
        const study=kind==='boss'?focus:enemy?topic(used):null
        used.add(study)
        return {kind,x,enemy,study,id:i+'-'+j}
      })
    })
  }
  function create(mode,focus,charm) {
    const short=mode==='short'
    const max=short?34:mode==='night'?24:29
    return {mode,focus,max,hp:max,coins:12,deck:['spark','spark','spark','leaf','leaf','wave','star','spark'],
      relics:[charm],map:map(short,focus),step:0,path:[],phase:'map',correct:0,total:0,
      wins:0,history:[],misses:[],retries:[],recent:[],message:'',fight:null}
  }
  function available(r){
    const last=r.path.at(-1)
    return (r.map[r.step]||[]).filter(n=>!last||reachable(last,n))
  }
  function newRelic(r){
    return pick(Object.keys(relics).filter(k=>!has(r,k)))
  }
  function award(r,id){
    if(!id||has(r,id))return
    r.relics.push(id)
    if(id==='root'){r.max+=8;r.hp+=8}
  }
  function heal(r,n){r.hp=Math.min(r.hp+n,r.max)}
  function enter(r,id){
    if(r.phase!=='map')return
    const node=available(r).find(n=>n.id===id)
    if(!node)return
    r.path.push(node)
    r.message=''
    r.node=node
    r.shop=null
    if(!node.enemy){
      r.phase=node.kind
      if(node.kind==='shop')r.shop={cards:shuffleList(prizes).slice(0,3),relic:newRelic(r),tea:true,trim:true}
      if(node.kind==='event')r.gift=newRelic(r)
      return
    }
    const s=spirits[node.enemy]
    const elite=node.kind==='elite'
    const boss=node.kind==='boss'
    const short=r.mode==='short'
    const progressHp=boss?(short?0:23):r.step*(short?2:3)
    const elderHp=elite?(short?8:12):0
    const hp=s.hp+progressHp+elderHp+(r.mode==='night'?4:0)
    r.fight={hp,max:hp,turn:0,elite,boss,power:0,charge:0,bank:has(r,'tea')?1:0,
      pile:shuffleList(r.deck),bin:[],hand:[],shield:0,played:0}
    nextTurn(r)
  }
  function draw(f,n){
    const before=f.hand.length
    while(n-->0&&f.hand.length<7){
      // Each card can be played once per turn. Cards played this turn sit at the
      // end of the discard pile and become available when the turn counter resets.
      if(!f.pile.length){
        const eligible=Math.max(0,f.bin.length-f.played)
        f.pile=shuffleList(f.bin.splice(0,eligible))
      }
      if(!f.pile.length)break
      f.hand.push(f.pile.pop())
    }
    return f.hand.length-before
  }
  function question(r){
    const retry=r.retries.findIndex(x=>x.due<=r.total)
    if(retry!==-1){
      const q=r.retries.splice(retry,1)[0].q
      return {...q,options:shuffleList(q.options),retry:true}
    }
    const nodeTopic=r.node.study
    const topic=nodeTopic==='exam'?pick(['course','sov','forms','words','particles','kanji','grammar']):nodeTopic==='all'?'mixed':nodeTopic
    const [,prompt,key,why,title,,meta]=getChallengeCard(topic,new Set(r.recent))
    r.recent=[...r.recent.slice(-55),prompt]
    return {prompt,key,why,title,options:meta.options,topic}
  }
  function nextTurn(r){
    const f=r.fight
    f.turn++
    f.first=true
    f.played=0
    f.shield=has(r,'bark')?2:0
    f.bin.push(...f.hand.splice(0))
    draw(f,has(r,'fan')?5:4)
    const awakened=f.boss&&f.hp<=f.max/2
    const plan=awakened&&r.mode!=='short'?[8,0,12,9]:spirits[r.node.enemy].plan
    const attack=plan[(f.turn-1)%plan.length]
    const difficulty=r.mode==='night'?4:r.mode==='full'?(r.step>=3?3:2):0
    const longBattle=Math.max(f.turn-6,0)
    f.intent=attack?attack+f.charge+(f.elite?2:0)+difficulty+(awakened?2:0)+longBattle:0
    f.charging=!attack
    f.charge=0
    f.q=question(r)
    f.choice=null
    f.energy=0
    r.phase='question'
  }
  function answer(r,value){
    if(r.phase!=='question')return
    const f=r.fight,q=f.q
    if(!q.options.includes(value))return
    f.choice=value
    const ok=value===q.key
    r.total++
    if(ok)r.correct++
    else{
      r.misses.push({q,value})
      if(!q.retry)r.retries.push({q,due:r.total+2})
    }
    f.energy=(ok?3:1)+f.bank+(ok&&has(r,'bell')&&r.correct%3===0?1:0)
    f.initial=f.energy
    f.bank=0
    r.message=''
    r.phase='hand'
  }
  function preview(r,code){
    const f=r.fight,{fx}=spec(code)
    const block=(fx.guard||0)+(!f.played&&has(r,'ink')?3:0)
    const damage=fx.hit?(fx.hit+f.power+(fx.bash?f.shield:0)+(fx.echo||0)*f.played)*(fx.repeat||1)+(f.first&&has(r,'ember')?2:0):0
    return {damage,block}
  }
  function play(r,i){
    const f=r.fight
    if(r.phase!=='hand'||!f.hand[i])return
    const code=f.hand[i],{fx,cost,name}=spec(code)
    if(cost>f.energy)return
    const {damage,block}=preview(r,code)
    f.hand.splice(i,1)
    f.energy-=cost
    f.hp=Math.max(0,f.hp-damage)
    if(damage)f.first=false
    f.shield+=block
    f.intent=Math.max(0,f.intent-(fx.chill||0))
    f.power+=fx.power||0
    f.bank+=fx.bank||0
    const before=r.hp
    heal(r,fx.heal||0)
    const drawn=draw(f,fx.draw||0)
    f.bin.push(code)
    f.played++
    const report=[]
    if(damage)report.push(damage+' damage')
    if(block)report.push('+'+block+' block')
    if(r.hp>before)report.push('+'+(r.hp-before)+' HP')
    if(fx.bank)report.push('+1 energy next turn')
    if(fx.power)report.push('+'+fx.power+' per hit')
    if(fx.draw)report.push(drawn?'Drew '+drawn+(drawn===1?' card':' cards'):'No cards available to draw')
    if(fx.chill)report.push('Attack reduced')
    r.message=name+' · '+report.join(' · ')
    if(f.hp===0)victory(r)
  }
  function endTurn(r){
    if(r.phase!=='hand')return
    const f=r.fight
    const damage=Math.max(0,f.intent-f.shield)
    r.hp=Math.max(0,r.hp-damage)
    if(!r.hp)return finish(r,'lost')
    f.charge=f.charging?3:0
    r.message=f.charging?'The spirit gathered strength. Its next attack gains 3.':damage?'You took '+damage+' damage.':'You blocked the whole attack.'
    nextTurn(r)
  }
  function victory(r){
    r.wins++
    if(has(r,'well'))heal(r,5)
    if(r.fight.boss)return finish(r,'won')
    const coins=(r.fight.elite?22:12)+(has(r,'sun')?7:0)
    r.coins+=coins
    const gift=r.fight.elite?newRelic(r):null
    if(gift)award(r,gift)
    r.reward={coins,gift,cards:shuffleList(prizes).slice(0,3)}
    r.phase='reward'
  }
  function leave(r){
    if(!['reward','camp','event','shop'].includes(r.phase))return
    r.step++
    r.phase='map'
    r.fight=null
    r.message=''
  }
  function reward(r,i){
    if(r.phase!=='reward')return
    if(i!==-1){
      const code=r.reward.cards[i]
      if(!code)return
      r.deck.push(code)
    }else r.coins+=5
    leave(r)
  }
  function camp(r,i){
    if(r.phase!=='camp')return
    if(i===-1)heal(r,14)
    else if(r.deck[i]&&!spec(r.deck[i]).up)r.deck[i]+='+'
    else return
    leave(r)
  }
  function shrine(r,take){
    if(r.phase!=='event')return
    if(take){
      if(r.hp<=5||!r.gift)return
      r.hp-=5
      award(r,r.gift)
    }else {heal(r,6);r.coins+=6}
    leave(r)
  }
  function buy(r,type,i){
    if(r.phase!=='shop')return
    const cost={tea:10,relic:23,card:14,trim:9}[type]
    if(!cost||r.coins<cost)return
    const s=r.shop
    if(type==='card'&&s.cards[i]){
      r.deck.push(s.cards[i])
      s.cards[i]=null
    }else if(type==='relic'&&s.relic){award(r,s.relic);s.relic=null}
    else if(type==='tea'&&s.tea&&r.hp<r.max){heal(r,12);s.tea=false}
    else if(type==='trim'&&s.trim&&r.deck.length>5&&r.deck[i]){r.deck.splice(i,1);s.trim=false}
    else return
    r.coins-=cost
  }
  function finish(r,result){
    if(r.phase==='result')return
    r.phase='result'
    r.outcome=result
  }
  return {decks,relics,spirits,topics,labels,create,spec,available,reachable,enter,answer,play,preview,endTurn,reward,camp,shrine,buy,leave,finish}
})()
