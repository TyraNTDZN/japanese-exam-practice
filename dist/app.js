const $=id=>document.getElementById(id)
const pick=list=>list[Math.floor(Math.random()*list.length)]
const words=[
'学生 がくせい student,先生 せんせい teacher,日本 にほん Japan,大学 だいがく university,友だち ともだち friend',
'本 ほん book,とけい とけい watch,車 くるま car,さかな さかな fish,にく にく meat',
'映画 えいが film,おんがく おんがく music,朝 あさ morning,水 みず water,学校 がっこう school',
'えき えき station,いぬ いぬ dog,ねこ ねこ cat,きのう きのう yesterday,こうえん こうえん park',
'うみ うみ sea,旅行 りょこう trip,天気 てんき weather,山 やま mountain,へや へや room',
'電車 でんしゃ train,まど まど window,しゅくだい しゅくだい homework,きょうかしょ きょうかしょ textbook,にもつ にもつ luggage',
'かぞく かぞく family,母 はは mother,父 ちち father,いもうと いもうと younger-sister,会社 かいしゃ company',
'雨 あめ rain,仕事 しごと work,りょうり りょうり cooking,新聞 しんぶん newspaper,今朝 けさ this-morning',
'手紙 てがみ letter,しけん しけん exam,くすり くすり medicine,きょねん きょねん last-year,かんじ かんじ kanji',
'ふゆ ふゆ winter,なつ なつ summer,町 まち town,せいかつ せいかつ life,しんかんせん しんかんせん bullet-train',
'外国 がいこく foreign-country,歌手 かしゅ singer,ゆめ ゆめ dream,しょうらい しょうらい future,まつり まつり festival',
'病院 びょういん hospital,あたま あたま head,ねつ ねつ fever,かぜ かぜ cold,あし あし foot']

const extras=[
 '一年生 いちねんせい first-year-student,せんこう せんこう major,名前 なまえ name,電話 でんわ telephone,えいご えいご English,日本語 にほんご Japanese-language,高校 こうこう high-school,りゅうがくせい りゅうがくせい international-student,今 いま now,半 はん half',
 '新聞 しんぶん newspaper,じしょ じしょ dictionary,かさ かさ umbrella,くつ くつ shoes,さいふ さいふ wallet,じてんしゃ じてんしゃ bicycle,やさい やさい vegetables,ぎんこう ぎんこう bank,としょかん としょかん library,ねだん ねだん price',
 '明日 あした tomorrow,今日 きょう today,毎日 まいにち every-day,しゅうまつ しゅうまつ weekend,夜 よる night,家 いえ house,あさごはん あさごはん breakfast,ひるごはん ひるごはん lunch,ばんごはん ばんごはん dinner,おちゃ おちゃ tea',
 '町 まち town,つくえ つくえ desk,しゃしん しゃしん photograph,時間 じかん time,せんしゅう せんしゅう last-week,月曜日 げつようび Monday,右 みぎ right,左 ひだり left,上 うえ above,下 した below',
 'たべもの たべもの food,のみもの のみもの drink,休み やすみ break,しゅくだい しゅくだい homework,きって きって stamp,日曜日 にちようび Sunday,おもしろい おもしろい interesting,やすい やすい inexpensive,高い たかい expensive,たのしい たのしい fun',
 'お金 おかね money,おふろ おふろ bath,かんじ かんじ kanji,こんしゅう こんしゅう this-week,らいしゅう らいしゅう next-week,来年 らいねん next-year,ともだち ともだち friend,道 みち road,手 て hand,次 つぎ next',
 'あに あに older-brother,あね あね older-sister,おとうと おとうと younger-brother,め め eye,口 くち mouth,かみ かみ hair,こども こども child,男の人 おとこのひと man,女の人 おんなのひと woman,車 くるま car',
 '明後日 あさって day-after-tomorrow,まいしゅう まいしゅう every-week,歌 うた song,天気 てんき weather,くうき くうき air,なつやすみ なつやすみ summer-break,今度 こんど next-time,所 ところ place,朝 あさ morning,上手 じょうず skillful',
 '色 いろ colour,おべんとう おべんとう boxed-lunch,きっぷ きっぷ ticket,病気 びょうき illness,ことば ことば word,作文 さくぶん composition,午後 ごご afternoon,午前 ごぜん morning,今月 こんげつ this-month,かぶき かぶき kabuki',
 'あき あき autumn,はる はる spring,くうこう くうこう airport,ふね ふね ship,ひこうき ひこうき airplane,雪 ゆき snow,かお かお face,東京 とうきょう Tokyo,ちかてつ ちかてつ subway,よやく よやく reservation',
 '作家 さっか author,仕事 しごと job,いしゃ いしゃ doctor,おかし おかし sweets,川 かわ river,おんせん おんせん hot-spring,外国人 がいこくじん foreigner,じゅぎょう じゅぎょう class,大学院 だいがくいん graduate-school,やきゅう やきゅう baseball',
 'からだ からだ body,は は tooth,みみ みみ ear,いみ いみ meaning,雪 ゆき snow,ふく ふく clothes,しんぱい しんぱい worry,ようじ ようじ errand,しあい しあい match,いたい いたい painful']
words.forEach((list,i)=>{words[i]=list+','+extras[i]})
const mode=$('mode'),lesson=$('lesson')
words.forEach((_,i)=>lesson.add(new Option('Lesson '+(i+1),i+1)))
const labs=['Word classes','Ideophones','SOV builder','True or false','Draw kanji','Exam mix']
labs.forEach(name=>mode.add(new Option(name,name)))

function readStorage(key,fallback){
 try{return restoreStudySpelling(JSON.parse(localStorage.getItem(key)))??fallback}
 catch{return fallback}
}
function persist(key,value){
 try{localStorage.setItem(key,JSON.stringify(value))}
 catch{
  for(const id of ['storage','courseSave']){
   $(id).textContent='Browser storage unavailable. Keep this tab open to retain your practice.'
  }
 }
}
const state=readStorage('kotoba',{})
state.misses??=[]
state.scores??={}
state.cards??={}
state.cards=Object.fromEntries(Object.values(state.cards).filter(row=>Array.isArray(row.item)).map(row=>[cardId(row.item),row]))
state.recent??=[]
state.topics??={}
const settings=readStorage('kotobaSettings',{})
const settingsFields=['scriptChoice','kanaSet','kanaTask','essayTopic','help','lesson']
for(const id of settingsFields){
 if(settings[id]!==undefined && [...$(id).options].some(o=>o.value===settings[id]))$(id).value=settings[id]
}
function save(){persist('kotoba',state)}
function configure(){
 for(const id of settingsFields)settings[id]=$(id).value
 settings.mode=mode.selectedIndex
 persist('kotobaSettings',settings)
}
let current,stats,graded=false
// Keep work in this tab when switching modes or lesson filters. Skipping and
// grading deliberately end an attempt, including a queued copy in another mode.
const drafts=new Map()
let activeDrill
function pauseDrill(){
 if(!current||graded)return
 const value=$('response').value
 const drawing=current[6]?.draw ? strokes : []
 const comparing=!$('solution').hidden
 if(value||drawing.length||comparing)drafts.set(activeDrill,{card:current,value,drawing,comparing})
}
function resumeDrill(m){
 const draft=drafts.get(activeDrill)
 drafts.delete(activeDrill)
 if(!draft)return
 const id=cardId(draft.card)
 if(m===8&&!state.misses.some(item=>cardId(item)===id))return
 if(m===15&&!due().some(item=>cardId(item)===id))return
 return draft
}
const today={right:0,total:0}
const modeNames=[...mode.options].map(o=>o.textContent)
modeNames[10]='Hiragana & katakana'
modeNames[4]='Kanji readings'
modeNames[15]='Due reviews'
modeNames[8]='Review misses'
modeNames[18]='SOV builder'
modeNames.forEach((name,i)=>{mode.options[i].textContent=i===10?'Kana':name})
function addButton(bar,label,action){
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=action
 $(bar).append(button)
 return button
}
const groups=[
 ['Practice',[21,10,8,15,0]],
 ['Grammar',[12,16,17,18,11,1,2,19]],
 ['Reading & writing',[4,20,5,3,6,13,14,7,9]]]
const symbols=['◈','文','◇','読','本','語','聞','書','↺','本','あ','◐','を','話','書','時','名','々','⇄','○','手','学']
for(const [title,indices] of groups){
 const heading=document.createElement('small')
 heading.textContent=title
 $('rail').append(heading)
 for(const i of indices){
  const button=addButton('rail',modeNames[i],()=>switchTo(i))
  button.dataset.symbol=symbols[i]
  button.dataset.index=i
  
 }
}
function switchTo(index){
 if($('drills').hidden) location.hash='drills'
 mode.selectedIndex=index
 configure()
 pauseDrill()
 next()
 window.scrollTo(0,0)
}
document.querySelectorAll('[data-close]').forEach(button=>button.onclick=()=>button.closest('dialog').close())
$('quickMiss').onclick=()=>switchTo(8)
$('quickDue').onclick=()=>switchTo(15)
$('chartBtn').onclick=()=>{
 renderKanaChart()
 $('kanaReference').showModal()
}
$('progressBtn').onclick=()=>{
 $('breakdown').replaceChildren()
 const topics=Object.entries(state.topics).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])
 if(!topics.length)$('breakdown').textContent='Check your first answer to see topic scores here.'
 for(const [idx,[right,total]] of topics){
  const row=addButton('breakdown',modeNames[idx],()=>{
   $('dashboard').close()
   switchTo(+idx)
  })
  const value=document.createElement('span')
  value.textContent=right+' / '+total+' · '+Math.round(right*100/total)+'%'
  row.append(value)
 }
 $('dashboard').showModal()
}
const starts={
392:[[44,64,90,110,136,154,174,194,218,238,262,280,303],[304,308,312,316,320,326,332,337,342,348,354,360,365]],
158:[[21,30,37,46,55,64,74,83,92,101,110,116,124],[126,133,138,140,142,144,146,148,150,152,154,156,158]]}
const tips=[
'Introduce yourself twice, then ask a question. は frames the topic. Use の to connect a school or field to a student.',
'Point to items at three distances. Use これ alone and この before a noun. Ask the price with いくらですか.',
'Circle the verbs. Mark destinations with に or へ, activities with で and objects with を. Change each ending to a negative.',
'Describe where each thing is. Choose いる for a person or animal and ある for an object. Retell the scene in the past.',
'Sort descriptions into い and な groups. Change the tense before adding です for an い-adjective. Remember いい → よかった.',
'Underline each て-form. Read the next phrase to decide whether it requests, permits or prohibits. Change permission to prohibition.',
'Decide whether ている shows an action underway or a continuing state. Compare 食べています with けっこんしています.',
'Find the clause before と. Convert polite endings to plain forms. Keep だ with affirmative nonpast nouns and な-adjectives.',
'Put brackets around the words describing a noun. Read the noun first, then recover what happened to it. Try a past negative.',
'Identify the preferred item and the baseline marked by より. Reverse the comparison and choose the opposite adjective.',
'Separate desires, past experiences and example activities. Use the stem for たい and plain past for ことがある and たり.',
'Identify a problem and give advice. Use たほうがいい for an action to take and ないほうがいい for one to avoid.']
const book=$('book'),part=$('part'),unit=$('unit'),pageNo=$('pageNo')
tips.forEach((_,i)=>unit.add(new Option('Lesson '+(i+1),i)))
function range(){
 const row=starts[book.value][part.selectedIndex]
 return row?[row[unit.selectedIndex],row[unit.selectedIndex+1]-1]:[1,+book.value]
}
function showPage(n){
 const size=+book.value
 n=Math.min(size,Math.max(1,Math.round(n)||1))
 pageNo.value=n
 pageNo.max=size
 $('total').textContent='/ '+size
 const [first,last]=range()
 if(n<first||n>last)part.selectedIndex=2
 const whole=part.selectedIndex===2
 unit.disabled=whole
 $('drill').disabled=whole
 $('coach').textContent=whole?'Use the PDF page number. Textbook grammar index starts at 366, vocabulary at 368 and conjugations at 390. Workbook kana starts at 16.':part.selectedIndex===1?'Cover the readings. Read each word aloud, write it from memory and check each stroke. For passages, find the final verb and tense before filling in who did what.':tips[unit.selectedIndex]+(size===158?' Attempt the exercise on paper, then switch to the matching textbook lesson to check the rule.':' Read aloud, cover the model and replace one detail before trying the workbook.')
 $('zoom').hidden=true
 $('sheet').style.display='none'
 $('coach').textContent+=' Book page images are omitted from this portable edition. Use your own copy for the page reference.'
 persist('kotobaPage',[size,part.selectedIndex,unit.selectedIndex,n])
 $('prev').disabled=n===1
 $('forward').disabled=n===size
 $('sheet').alt=(size===392?'Textbook':'Workbook')+' page '+n
}
for(const el of [book,part,unit])el.onchange=()=>showPage(range()[0])
$('prev').onclick=()=>showPage(+pageNo.value-1)
$('forward').onclick=()=>showPage(+pageNo.value+1)
pageNo.onchange=()=>showPage(pageNo.value)
$('randomPage').onclick=()=>{
 const [a,b]=range()
 showPage(a+((+pageNo.value-a+1+Math.floor(Math.random()*(b-a)))%(b-a+1)))
}
$('drill').onclick=()=>{
 lesson.value=unit.selectedIndex+1
 mode.selectedIndex=part.selectedIndex===1?(unit.selectedIndex<2?10:4):0
 if(mode.selectedIndex===10)$('scriptChoice').value=unit.selectedIndex?'kata':'hira'
 $('library').close()
 switchTo(mode.selectedIndex)
}
$('bookBtn').onclick=()=>{
 const [size,index,u,n]=readStorage('kotobaPage',[392,0,5,154])
 $('library').showModal()
 book.value=size
 part.selectedIndex=index
 unit.selectedIndex=u
 showPage(n)
}

$('linkLesson').onclick=()=>{
 book.value=392
 part.selectedIndex=current[6]?.kana||[4,20].includes(current[6]?.topic)?1:0
 unit.selectedIndex=+current[0]-1
 showPage(range()[0])
 $('library').showModal()
}
function drawing(pool){
 const {lesson:l,word:[word,kana,en]}=pick(kanjiFor(pool))
 const targets=kanjiSyllabus.find(row=>row.lesson===l).characters
 const matches=[...word].filter(c=>c!=='々'&&targets.includes(c))
 const char=pick(matches.length?matches:[...word].filter(c=>c!=='々'&&/\p{Script=Han}/u.test(c)))
 return [l,word.replace(char,'□')+'　'+kana+' · '+en.replaceAll('-',' '),char,word+'（'+kana+'） • '+en.replaceAll('-',' ')+'\nCompare the relative size, spacing and direction of the components with the model.','Draw the missing character',null,{draw:true}]
}

function lab(m,pool){
 if(m===1||m===2)return make(pick(rules.filter(x=>pool.includes(+x[0]))),m===1)
 return ({11:inflect,12:particles,16:()=>classification(false),17:()=>classification(true),18:build,19:truth,20:()=>drawing(pool)})[m]()
}
function generate(pool,m){
 if([1,2,11,12,16,17,18,19,20].includes(m))return lab(m,pool)
 if(m===10)return kanaPractice()
 if(m===15)return pick(due())
 if(m===8)return pick(state.misses)
 if(m===7)return essayCard($('essayTopic').value||undefined)
 if(m===13||m===14){
 const [l,q,a,w]=lab(2,pool)
 const context=pick(['a classmate','a language partner','a visiting student'])
 return [l,q+'\n'+(m===13?'Role-play with '+context+'. Add a greeting and a response.':'Write three connected sentences for '+context+'. Add a time and a reason if you can.'),a,w+'\nCheck the central sentence above, then check consistent register and whether your added details fit the situation.',m===13?'Speak aloud • model line':'Writing • model sentence']
 }
 const l=pick(m===4?pool.filter(n=>n>=3):pool)
 if(m===4||m===5){
 const [jp,kana,en]=m===4?pick(kanjiFor([l])).word:pick(words[l-1].split(',')).split(' ')
 const meaning=en.replaceAll('-',' ')
 const alternatives={'きのう':['さくじつ'],'日本':['にっぽん'],'今日':['こんにち'],'家':['うち'],'明日':['あす','みょうにち'],'明後日':['みょうごにち'],'今朝':['こんちょう']}
 return [l,jp,m===4?kana:meaning,jp+'（'+kana+'） means '+meaning+'. Read the whole word aloud, then cover it and write it once.',m===4?'Write the reading in hiragana':'Give the meaning',null,{aliases:m===4?alternatives[jp]||[]:[]}]
 }
 return passageCard(l,m===6)
}
function due(){
 const now=Date.now()
 return Object.values(state.cards).filter(x=>x.time<=now).map(x=>x.item)
}
// Schedule only the next change, even if the user spends several minutes on
// another question. Keep any answer already on screen intact.
let dueTimer
function refreshDue(){
 clearTimeout(dueTimer)
 const now=Date.now()
 let count=0,soonest=Infinity
 for(const {time} of Object.values(state.cards)){
  if(time<=now)count++
  else if(time<soonest)soonest=time
 }
 $('quickDue').textContent=count+' due'
 if(Number.isFinite(soonest))dueTimer=setTimeout(checkDueTime,Math.min(soonest-now+20,2147483647))
 return count
}
function checkDueTime(){
 const ready=refreshDue()
 if(ready&&mode.selectedIndex===15&&!current)next()
}
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden)checkDueTime()
})
function cardId(item){
 const [,q,,,task,audio,meta]=item
 return JSON.stringify(meta?.kana?[q,audio,task,meta.script,meta.task]:[q,audio,task])
}
function updateScores(){
 const percent=stats[1]?Math.round(100*stats[0]/stats[1]):0
 $('score').textContent=stats[1]?stats.join(' / ')+' correct · '+percent+'%':'No attempts yet'
 $('meter').value=percent
 $('quickMiss').textContent=state.misses.length+' missed'
 $('sessionLine').textContent=today.total?today.right+' of '+today.total+' correct this session':mode.selectedIndex===21?'Grammar & sentence patterns':mode.selectedIndex===10?'Reading, recall & handwriting':'Genki I · Japanese practice'
}
function selectCard(pool,m){
 const mix=m===21?[1,2,11,12,16,17,18,19]:[1,2,3,4,5]
 let topic=m
 if(m===0||m===21){
   if(!state.round?.[m]?.length){
    state.round??={}
    state.round[m]=shuffleList(mix)
    if(state.round[m].at(-1)===state.lastTopic)state.round[m].reverse()
   }
   topic=state.round[m].pop()
   if(topic===4&&!pool.some(n=>n>=3))topic=5
   state.lastTopic=topic
 }
 let best=-1,card
 for(let tries=0;tries<50;tries++){
  const candidate=generate(pool,topic)
  const age=state.recent.indexOf(cardId(candidate))
  if(age===-1){card=candidate;break}
  if(age>best){best=age;card=candidate}
  if(tries>=12&&best>=6)break
 }
 if([8,15].includes(m)&&card[6]?.options?.length){
  // Answer position is a poor memory cue, so vary it on later reviews.
  card=[...card]
  card[6]={...card[6],options:shuffleList(card[6].options)}
 }
 if(![8,15].includes(m)){
  card[6]??={}
  card[6].topic=topic
 }
 const id=cardId(card)
 state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,100)
 save()
 return card
}
function showReference(pool){
 $('tag').textContent='Grammar reference'
 for(const row of rules.filter(r=>pool.includes(+r[0]))){
  const [l,q,a,w]=make(row)
  const d=document.createElement('details')
  const summary=document.createElement('summary')
  summary.textContent='L'+l+' · '+q
  const p=document.createElement('p')
  p.textContent=a+'\n'+w
  d.append(summary,p)
  $('guide').append(d)
 }
}
function next(){
 window.speechSynthesis?.cancel()
 const m=mode.selectedIndex
 const scoped=[0,1,2,3,4,5,6,9,13,14,20,21].includes(m)
 const pool=words.map((_,i)=>i+1).filter(i=>+lesson.value===-1||(+lesson.value===0?i>=6:i===+lesson.value))
 $('lessonLabel').hidden=!scoped
 $('scopeLabel').textContent=m===21?'Pattern lessons':'Lessons'
 $('essayLabel').hidden=m!==7
 $('kanaFilters').hidden=m!==10
 $('levelLabel').hidden=m===9
 $('pageTitle').textContent=m===10?'Kana practice':modeNames[m]
 document.querySelectorAll('#rail button').forEach(b=>b.setAttribute('aria-current',String(+b.dataset.index===m)))
 const suffix=m===10?[$('scriptChoice').value,$('kanaSet').value,$('kanaTask').value].join('-'):scoped?lesson.value:0
 const scoreKey=m+'-'+suffix
 activeDrill=m===7?scoreKey+'-'+$('essayTopic').value:scoreKey
 stats=state.scores[scoreKey]??=[0,0]
 const dueCount=refreshDue()
 const kanaOnly=[4,20].includes(m)&&!pool.some(n=>n>=3)
 const empty=kanaOnly||m===8&&!state.misses.length||m===15&&!dueCount
 $('card').hidden=empty||m===9
 updateScores()
 $('guide').hidden=!$('card').hidden
 $('guide').replaceChildren()
 $('linkLesson').hidden=true
 $('shuffle').hidden=empty
 $('shuffle').textContent=m===9?'New examples':'Skip ↻'
 $('score').parentElement.hidden=m===9
 current=null
 if(empty){
  if(kanaOnly){
   $('tag').textContent='Reading and writing'
   $('guide').textContent='Lessons 1 and 2 cover kana. Kanji begin in Lesson 3.'
   addButton('guide','Practise kana',()=>{ $('scriptChoice').value=pool[0]===1?'hira':'kata';switchTo(10) })
   addButton('guide','Start Lesson 3 kanji',()=>{ lesson.value='3';switchTo(m) })
   return
  }
  $('tag').textContent='Review complete'
  $('guide').textContent=m===8?'Your missed list is clear. ':'Nothing is due yet. '
  addButton('guide','Exam mix',()=>switchTo(21))
  return
 }
 if(m===9)return showReference(pool)
 const draft=resumeDrill(m)
 current=draft?.card??selectCard(pool,m)
 const [l,q,a,w,t,audio,meta={}]=current
 graded=false
 $('tag').textContent=meta.kana?(meta.script==='hira'?'Hiragana':'Katakana'):l?'Genki I · Lesson '+l:t.startsWith('12 min')?'JAPC11 · Essay':modeNames[meta.topic]||'Grammar review'
 $('linkLesson').hidden=!l||$('help').selectedIndex===1
 $('task').textContent=t
 $('promptText').textContent=q
 $('promptText').className=meta.kana&&q.length<=5||[4,5].includes(meta.topic)?'large':q.length>90?'passage':''
 $('answer').textContent=a
 $('why').textContent=w
 $('response').value=draft?.value??''
 $('solution').hidden=true
 $('listen').hidden=!audio
 $('answer').lang=[3,5,6,7,16,19].includes(meta.topic)||meta.kana&&['choice','type'].includes(meta.task)?'en':'ja'
 interact()
 if(draft?.drawing.length){
  strokes=draft.drawing
  paint()
 }
 if(draft?.comparing)check(true)
}
$('listen').onclick=()=>{
 const item=current
 const fallback=()=>{if(current===item)$('promptText').textContent='Audio unavailable. Read instead.\n'+item[5]+'\n'+item[1]}
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return fallback()
 speechSynthesis.cancel()
 const speech=new SpeechSynthesisUtterance(item[5])
 speech.lang='ja-JP'
 speech.rate=.85
 speech.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fallback()}
 speechSynthesis.speak(speech)
}
function grade(ok){
 if(!current||graded)return
 graded=true
 const id=cardId(current)
 const streak=ok?(state.cards[id]?.streak||0)+1:0
 state.cards[id]={item:current,streak,time:Date.now()+[5,60,1440,4320,10080,20160][Math.min(5,streak)]*60000}
 for(const [key,draft] of drafts){
  if(cardId(draft.card)===id)drafts.delete(key)
 }
 const topic=current[6]?.topic??mode.selectedIndex
 const topicStats=state.topics[topic]??=[0,0]
 stats[1]++
 topicStats[1]++
 today.total++
 if(ok){stats[0]++;topicStats[0]++;today.right++}
 state.misses=state.misses.filter(x=>cardId(x)!==id)
 if(!ok)state.misses.push(current)
 save()
 refreshDue()
 updateScores()
}
function advance(){
 next()
 if(window.scrollY>100){
  if(window.innerWidth<=850&&current)$('tag').parentElement.scrollIntoView({block:'start'})
  else window.scrollTo(0,0)
 }
 if(current)$('promptText').focus({preventScroll:true})
}
$('good').onclick=()=>{if(!graded)grade(true);advance()}
$('miss').onclick=()=>{grade(false);advance()}
function normalize(s){
 return String(s).normalize('NFKC').toLowerCase().replace(/[。？！?!、,.\s]/g,'')
}
function check(self=false){
 if(!$('solution').hidden||!current)return
 const [, ,key,,title,,meta={}]=current
 const typed=normalize($('response').value)
 if(!self&&!typed){
  $('inspect').textContent='Enter an answer first, or choose Show answer to mark your work on paper.'
  $('response').focus()
  return
 }
 if(!self&&meta.chunks&&!meta.chunks.every(chunk=>typed.includes(normalize(chunk[0])))){
  $('inspect').textContent='Use all the phrases before checking the sentence.'
  return
 }
 const exact=[key,...(meta.aliases||[])].some(s=>normalize(s)===typed)
 const auto=!self && typed && !meta.draw && (meta.kana||meta.options?.length||meta.chunks||/Kana •|Conjugation •|Choose を|reading in hiragana|Fill the blank/.test(title))
 if(auto){
  if($('help').selectedIndex===1)window.RecallJournal?.record(current,exact)
  grade(exact)
 }
 $('feedback').textContent=auto?(exact?'Correct ✓':'Review this one · saved to misses'):typed&&exact?'Matches the model · rate your answer below':'Compare your answer, then rate it below.'
 if(!auto&&typed&&!exact&&!meta.draw)$('feedback').textContent='Check your wording against the example. Other phrasings may work.'
 $('solution').classList.toggle('retry',!!auto&&!exact)
 $('modelLabel').textContent=auto?'Answer':'Model answer'
 $('good').textContent=auto?'Next →':'Got it →'
 $('miss').hidden=!!auto
 $('solution').hidden=false
 $('tools').hidden=true
 $('inspect').replaceChildren()
 $('action').hidden=true
 $('response').readOnly=true
 for(const btn of $('choices').children){
  btn.disabled=true
  if(!meta.options?.length)continue
  if(btn.textContent===key)btn.classList.add('right')
  else if(normalize(btn.textContent)===typed)btn.classList.add('wrong')
 }
 $('solution').scrollIntoView({block:'nearest'})
}
$('paper').onclick=()=>check(true)
$('reveal').onclick=()=>check()
$('response').onkeydown=e=>{
 // Some IMEs finish composition before dispatching the Enter keydown.
 if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229&&!e.repeat&&!e.shiftKey&&$('response').rows<=2){
  e.preventDefault()
  if($('solution').hidden)check()
  else if(graded)advance()
 }
}
const pad=$('pad'),ctx=pad.getContext('2d',{willReadFrequently:true})
let strokes=[],guideOn=false,activePointer=null
function drawGlyph(context, text){
 const size = [...text].length > 1 ? 134 : 250
 context.font = size + 'px "Hiragino Sans","Yu Gothic","Noto Sans CJK JP",sans-serif'
 context.textAlign = 'center'
 context.textBaseline = 'middle'
 const box = context.measureText(text)
 const offset = (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2
 context.fillText(text, 160, 160 + offset)
}
function paint(clean=false){
 ctx.clearRect(0,0,320,320)
 if(guideOn&&!clean){ctx.fillStyle='#d2e3df';drawGlyph(ctx,current[2])}
 ctx.strokeStyle='#14483f'
 ctx.lineWidth=current[2].length>1?7:10
 ctx.lineCap=ctx.lineJoin='round'
 for(const stroke of strokes){
  ctx.beginPath()
  if(!stroke.length)continue
  ctx.moveTo(...stroke[0])
  for(const point of stroke)ctx.lineTo(...point)
  ctx.stroke()
 }
}
function pen(e){
 const r=pad.getBoundingClientRect()
 strokes.at(-1).push([(e.clientX-r.left)*320/r.width,(e.clientY-r.top)*320/r.height])
 $('result').textContent=''
 paint()
}
pad.onpointerdown=e=>{
 if(activePointer!==null||!current)return
 activePointer=e.pointerId
 pad.setPointerCapture(e.pointerId)
 strokes.push([])
 pen(e)
}
pad.onpointermove=e=>{if(e.pointerId===activePointer&&strokes.length)pen(e)}
pad.onlostpointercapture=e=>{if(e.pointerId===activePointer)activePointer=null}
$('undo').onclick=()=>{strokes.pop();paint();$('result').textContent=''}
$('clearPad').onclick=()=>{strokes=[];paint();$('result').textContent=''}
$('trace').onclick=()=>{guideOn=!guideOn;$('trace').textContent=guideOn?'Hide guide':'Trace guide';paint()}
// Compare ink in a common 64 × 64 square, allowing for size and position.
function pixels(context){
 const data = context.getImageData(0, 0, 320, 320).data
 const ink = []
 let left=320, right=0, top=320, bottom=0
 for(let i=3; i<data.length; i+=4){
  if(data[i]<=100) continue
  const p = i >> 2
  const x = p % 320
  const y = Math.floor(p/320)
  ink.push(p)
  left = Math.min(left,x)
  right = Math.max(right,x)
  top = Math.min(top,y)
  bottom = Math.max(bottom,y)
 }
 const extent = Math.max(right-left, bottom-top)
 if(extent<25) return []
 const scale = 52/extent
 const points = new Set()
 for(const p of ink){
  const x = Math.round(32 + (p%320 - (left+right)/2)*scale)
  const y = Math.round(32 + (Math.floor(p/320) - (top+bottom)/2)*scale)
  points.add(64*y + x)
 }
 return [...points]
}
function coverage(a,b){
 const mask=new Set(b)
 const steps=[]
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i*i+j*j<=16)steps.push(i*64+j)
 return a.filter(p=>steps.some(d=>mask.has(p+d))).length/a.length
}
$('compare').onclick=()=>{
 paint(true)
 const actual=pixels(ctx)
 ctx.clearRect(0,0,320,320)
 ctx.fillStyle='black'
 drawGlyph(ctx,current[2])
 const target=pixels(ctx)
 paint()
 if(!actual.length||!target.length){$('result').textContent='Draw a character first and check that Japanese fonts are available.';return}
 const match=coverage(actual,target),complete=coverage(target,actual)
 guideOn=true
 $('trace').hidden=false
 $('trace').textContent='Hide guide'
 paint()
 const score=Math.round(100*Math.min(match,complete))
 $('result').textContent='Shape estimate '+score+'% · '+(score>=80?'Close match. Check details with the guide.':complete<match?'Check for missing lines or narrow spacing.':'Check for extra lines or misplaced strokes.')+' Stroke order is self-checked.'
}

function interact(){
 const [l,q,key,why,title,,data={}]=current
 const guided=$('help').selectedIndex===0
 const choice=!!data.options?.length
 for(const id of ['choices','tools','inspect','result'])$(id).replaceChildren()
 $('action').hidden=false
 $('tools').hidden=!guided
 $('ink').hidden=!data.draw
 $('response').hidden=!!data.draw||choice
 $('response').readOnly=!!data.chunks
 $('response').rows=title.startsWith('12 min')?10:[13,14,3,6].includes(data.topic)?4:2
 $('response').lang=data.task==='switch'||[1,2,4,11,13,14].includes(data.topic)?'ja':'en'
 $('reveal').hidden=choice||!!data.draw
 $('reveal').textContent='Check answer'
 $('paper').textContent=data.draw?'Show model':'Show answer'
 if(data.draw){
  guideOn=false
  $('trace').hidden=!guided
  $('trace').textContent='Trace guide'
  activePointer=null
  $('clearPad').click()
 }
 function tip(label,content){
  const show=()=>{$('inspect').textContent=content}
  const b=addButton('tools',label,show)
  b.onmouseenter=b.onfocus=show
 }
 if(data.hint)tip('Reading',data.hint)
 if(data.kana&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
  const sound=['choice','type','switch'].includes(data.task)?q:key
  addButton('tools','▶ Hear',()=>{
   speechSynthesis.cancel()
   const voice=new SpeechSynthesisUtterance(sound)
   voice.lang='ja-JP'
   voice.rate=.75
   const item=current
   voice.onerror=e=>{
    if(current===item&&!['interrupted','canceled'].includes(e.error))$('inspect').textContent='Japanese audio unavailable on this device.'
   }
   speechSynthesis.speak(voice)
  })
 }
 if(l&&!data.kana)tip('Lesson tip',tips[l-1])
 if(!data.draw)tip('Explain',why)
 tip('Model',key)
 addButton('tools','Hide hints',()=>{$('inspect').textContent=''})
 for(const option of data.options||[]){
  addButton('choices',option,()=>{
   $('response').value=option
   check()
  })
 }
 if(data.chunks){
  const order=shuffleList(data.chunks)
  if(order.map(c=>c[0]).join('')===key)order.reverse()
  const selected=[]
  const selectedButtons=new Map()
  for(const chunk of order){
   const b=addButton('choices',chunk[0],()=>{
    if(selected.includes(chunk))selected.splice(selected.indexOf(chunk),1)
    else selected.push(chunk)
    b.classList.toggle('active',selected.includes(chunk))
    b.setAttribute('aria-pressed',String(selected.includes(chunk)))
    $('response').value=selected.map(c=>c[0]).join('')
    b.onfocus()
   })
   selectedButtons.set(chunk[0],b)
   b.setAttribute('aria-pressed','false')
   b.onfocus=b.onmouseenter=()=>{if($('help').selectedIndex===0)$('inspect').textContent=chunk.slice(1).join(' · ')}
  }
  let remaining=$('response').value
  while(remaining){
   const label=[...selectedButtons.keys()].find(text=>remaining.startsWith(text))
   if(!label)break
   selectedButtons.get(label).click()
   remaining=remaining.slice(label.length)
  }
  $('inspect').replaceChildren()
  $('response').placeholder='Tap phrases in order. Tap again to remove.'
 }else $('response').placeholder='Type here or write on paper…'
}
mode.selectedIndex=modeNames[settings.mode]?settings.mode:21
mode.onchange=()=>switchTo(mode.selectedIndex)
for(const id of settingsFields){
 $(id).onchange=()=>{
  configure()
  if(id==='help'&&current){
   if(!$('solution').hidden)return
   const guided=$('help').selectedIndex===0
   $('tools').hidden=!guided
   $('linkLesson').hidden=!current[0]||!guided
   $('trace').hidden=!guided
   $('inspect').replaceChildren()
   if(!guided&&guideOn)$('trace').click()
   return
  }
  pauseDrill()
  next()
 }
}
$('shuffle').onclick=next
next()
