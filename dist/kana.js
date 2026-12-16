/* Each record pairs the scripts, the chart spelling and acceptable typed variants. */
const kanaLab = (() => {
  const scriptNames = {hira: 'Hiragana', kata: 'Katakana'}
  const other = script => script === 'hira' ? 'kata' : 'hira'
  const value = id => document.getElementById(id).value
  const pickOne = list => list[Math.floor(Math.random() * list.length)]
  const randomOrder = list => {
    const shuffled = [...list]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      const temporary = shuffled[i]
      shuffled[i] = shuffled[j]
      shuffled[j] = temporary
    }
    return shuffled
  }
  function convert(text, offset) {
    return Array.from(text, ch => ch === 'ー' ? ch : String.fromCodePoint(ch.codePointAt(0) + offset)).join('')
  }
  const sounds = []
  function addRow(group, letters, spellings, family) {
    const list = spellings.split(' ')
    letters.forEach((hira, i) => {
      const [romaji, ...aliases] = list[i].split('/')
      sounds.push({group, family, hira, kata:convert(hira,96), romaji, aliases})
    })
  }
  const basic = [
    ['あいうえお','a i u e o','Vowels'],
    ['かきくけこ','ka ki ku ke ko','K'],
    ['さしすせそ','sa shi/si su se so','S'],
    ['たちつてと','ta chi/ti tsu/tu te to','T'],
    ['なにぬねの','na ni nu ne no','N'],
    ['はひふへほ','ha hi fu/hu he ho','H'],
    ['まみむめも','ma mi mu me mo','M'],
    ['やゆよ','ya yu yo','Y'],
    ['らりるれろ','ra ri ru re ro','R'],
    ['わを','wa wo/o','W'],
    ['ん','n/nn','Final N']
  ]
  const voiced = [
    ['がぎぐげご','ga gi gu ge go','G'],
    ['ざじずぜぞ','za ji/zi zu ze zo','Z'],
    ['だぢづでど','da ji/di/dji zu/du/dzu de do','D'],
    ['ばびぶべぼ','ba bi bu be bo','B'],
    ['ぱぴぷぺぽ','pa pi pu pe po','P']
  ]
  for (const [letters, spellings, family] of basic) addRow('basic', [...letters], spellings, family)
  for (const [letters, spellings, family] of voiced) addRow('voiced', [...letters], spellings, family)
  for (const prefix of ['き ky','し sh/sy','ち ch/ty/cy','に ny','ひ hy','み my','り ry','ぎ gy','じ j/jy/zy','び by','ぴ py']) {
    const [base, initials] = prefix.split(' ')
    const spellings = [...'auo'].map(v => initials.split('/').map(c => c+v).join('/')).join(' ')
    addRow('combo', [...'ゃゅょ'].map(c => base+c), spellings, initials.split('/')[0].toUpperCase())
  }
  // Word cards keep the natural spelling, including the katakana long-vowel bar.
  const wordData = {
    hira: [
      ['がっこう','gakkou/gakkō','school','The small っ delays the k. The final う lengthens the o.'],
      ['きって','kitte','postage stamp','Hold one beat before て, giving a double t.'],
      ['ざっし','zasshi/zassi','magazine','The small っ doubles the first consonant of shi.'],
      ['ちょっと','chotto/tyotto/cyotto','a little','Small ょ combines with ち. Small っ holds a beat before と.'],
      ['きょう','kyou/kyō','today','Small ょ joins き to make kyo. The final う adds a beat.'],
      ['きのう','kinou/kinō','yesterday','The final う lengthens the o in の.'],
      ['りょこう','ryokou/ryokō','travel','りょ is one beat, followed by こ and the long-vowel beat う.'],
      ['しゃしん','shashin/syasin/shasin/syashin','photograph','Read しゃ together as sha. The ん adds one beat.'],
      ['じてんしゃ','jitensha/zitensya/jitensya/zitensha','bicycle','Read じ・て・ん・しゃ as four beats.'],
      ['しゅくだい','shukudai/syukudai','homework','しゅ is one beat. The final だい has two beats.'],
      ['せんせい','sensei','teacher','The last two kana are せ and い. Together they usually sound like a long e.'],
      ['びょういん','byouin/byōin','hospital','びょう is long. Compare びよういん, a beauty salon, with full-size よ.'],
      ['おばあさん','obaasan/obāsan','grandmother','The extra あ matters. おばさん means aunt.'],
      ['おじいさん','ojiisan/ojīsan/oziisan','grandfather','The extra い matters. おじさん means uncle.'],
      ['すし','sushi/susi','sushi','す is su and し is shi. Keep both syllables in the spelling.'],
      ['だいがく','daigaku','university','Voicing marks turn た and か into だ and が.'],
      ['おちゃ','ocha/otya/ocya','tea','The small ゃ combines with ち into one beat, cha.'],
      ['にほんご','nihongo','Japanese language','ん is one beat. The final ご uses a voiced k sound.'],
      ['でんしゃ','densha/densya','train','Read で・ん・しゃ. The small ゃ belongs with し.'],
      ['ゆうびんきょく','yuubinkyoku/yūbinkyoku','post office','The first ゆ is long. Keep きょ together in the final part.']
    ],
    kata: [
      ['コーヒー','koohii/kōhī','coffee','Each ー extends the preceding vowel by one beat.'],
      ['ケーキ','keeki/kēki','cake','The bar extends ケ to two beats.'],
      ['スーパー','suupaa/sūpā','supermarket','The first bar extends u and the second extends a.'],
      ['タクシー','takushii/takushī/takusii','taxi','The final bar lengthens the vowel in シ.'],
      ['アイスクリーム','aisukuriimu/aisukurīmu','ice cream','The long vowel is the i in リー.'],
      ['テレビ','terebi','television','The two marks on ヒ turn hi into bi.'],
      ['パソコン','pasokon','computer','The small circle on ハ makes pa. The final ン adds a beat.'],
      ['パン','pan','bread','The circle marks pa. Read ン as its own beat.'],
      ['レストラン','resutoran','restaurant','There are five beats including the final ン.'],
      ['ホテル','hoteru','hotel','Read the Japanese spelling ホ・テ・ル.'],
      ['バッグ','baggu','bag','Small ッ before グ doubles g. Compare バッグ (bag) with バック (back).'],
      ['ベッド','beddo','bed','Pause for the small ッ before the voiced ド.'],
      ['チケット','chiketto/tiketto','ticket','The small ッ gives a double t before ト.'],
      ['サッカー','sakkaa/sakkā','football','Hold one beat for ッ and extend the final a with ー.'],
      ['シャツ','shatsu/syatu/shatu/syatsu','shirt','The small ャ forms sha. The full-size ツ is pronounced tsu.'],
      ['ジュース','juusu/jūsu/zyuusu/jyuusu','juice','ジ and small ュ combine into ju. The bar lengthens u.'],
      ['チョコレート','chokoreeto/chokorēto/tyokoreeto','chocolate','チョ is one beat. レー takes two.'],
      ['カメラ','kamera','camera','Each of the three characters gets one beat.'],
      ['スウェーデン','suweeden/suwēden','Sweden','Small ェ with ウ makes we. The bar extends its e sound.'],
      ['コンピューター','konpyuutaa/konpyūtā','computer','ピュ takes one beat and the next bar lengthens u.']
    ]
  }
  const words = {}
  for (const script of ['hira','kata']) {
    words[script] = wordData[script].map(([text, readings, meaning, help]) => {
      const [romaji, ...aliases] = readings.split('/')
      // Japanese keyboards use a hyphen for each katakana long-vowel bar.
      if (text.includes('ー')) {
        for (const spelling of [romaji, ...aliases]) {
          const keyboard = spelling.replace(/([aeiou])\1/g, '$1-')
          if (keyboard!==spelling) aliases.push(keyboard)
        }
      }
      return {group:'words', [script]:text, [other(script)]:convert(text,script==='hira'?96:-96), romaji, aliases, meaning, help}
    })
  }
  const comparisons = {
    hira:[
      ['ぬめ','ぬ curls into a small loop at the end. め finishes without that loop.'],
      ['わねれ','ね ends with a loop, わ makes a rounded curve and れ has a rising tail.'],
      ['さき','Count the short horizontal lines. さ has one and き has two.'],
      ['はほ','ほ adds a second horizontal bar on the right.'],
      ['るろ','Look at the bottom. る finishes with a loop and ろ stays open.'],
      ['たな','た has a こ-like right side. な has a loop below a short mark.'],
      ['ちさ','ち starts with a stroke slanting left through the bar. さ slants right.'],
      ['あお','お has a separate short mark at the upper right.']
    ],
    kata:[
      ['シツ','シ stacks its short marks down the left. ツ places them across the top.'],
      ['ソン','ソ sweeps down from the top right. ン sweeps up from the lower left.'],
      ['クケ','ク has a bent top stroke. ケ has a bar that extends to the right.'],
      ['ヌス','ヌ crosses the diagonal inside its outline. ス branches lower down.'],
      ['フワウ','フ has no extra short strokes, ワ has one on the left and ウ adds a top mark.'],
      ['チテ','チ has a short sloping top stroke. テ starts with a flat line.'],
      ['マム','マ opens on the left. ム has a strong base along the bottom.'],
      ['ナメ','ナ has a horizontal stroke. メ crosses two diagonals.']
    ]
  }
  const pools = {}
  for (const script of ['hira','kata']) {
    const similar = comparisons[script].flatMap(([group,help]) =>
      [...group].map(ch=>({...sounds.find(s=>s[script]===ch), help, peers:group})))
    pools[script] = {
      basic:sounds.filter(s=>s.group==='basic'),
      voiced:sounds.filter(s=>s.group==='voiced'),
      combo:sounds.filter(s=>s.group==='combo'),
      words:words[script], similar, all:[...sounds,...words[script]]
    }
  }
  const groupTitles = {basic:'Basic kana',voiced:'Voiced & p sounds',combo:'Contractions',words:'Word practice',similar:'Lookalikes'}
  function note(entry) {
    if(entry.help) return entry.help
    if(entry.group==='combo') return 'The small '+entry.hira[1]+' combines with '+entry.hira[0]+' to make one beat. Full-size や, ゆ or よ would add a separate beat.'
    const special = {
      'を':'Often written wo in a chart. The object particle is pronounced o.',
      'ん':'The nasal ん has its own beat. It can occur in the middle or at the end of a word.',
      'は':'Read ha in the chart. As a topic particle, it sounds like wa.',
      'へ':'Read he in the chart. As a direction particle, it sounds like e.',
      'つ':'Full-size つ sounds like tsu. Small っ signals a hold before the next consonant.',
      'じ':'This is し with voicing marks. ぢ usually has the same sound.',
      'ぢ':'This is ち with voicing marks. It usually sounds like じ.',
      'づ':'This is つ with voicing marks. It usually sounds like ず.',
      'ず':'This is す with voicing marks. づ usually has the same sound.'
    }
    if(special[entry.hira]) return special[entry.hira]
    if(entry.group==='voiced') {
      const base = entry.hira.normalize('NFD')[0]
      return entry.family==='P' ? 'Add a small circle to '+base+' to give it a p sound.' : 'The two short marks on '+base+' indicate voicing.'
    }
    if(entry.family==='Vowels') return 'This vowel gets one beat. Read it on its own without adding a consonant.'
    return 'Find the '+entry.family+' row and the '+entry.romaji.slice(-1)+' vowel column. Say the result in one beat.'
  }
  function explanation(entry) {
    const model = entry.meaning ? entry.romaji+' • '+entry.meaning : entry.hira+'　'+entry.kata+'　'+entry.romaji
    return model+'\n'+note(entry)
  }
  function readingCue(entry) {
    const row = {お:'vowel',を:'W',じ:'Z',ぢ:'D',ず:'Z',づ:'D'}[entry.hira]
    return entry.romaji+(row?' ('+row+' row)':'')
  }
  function makeOptions(entry, pool, keyFor) {
    const key = keyFor(entry)
    const close = pool.filter(s=>entry.peers ? entry.peers===s.peers : entry.family===s.family)
    const candidates = [...randomOrder(close),...randomOrder(pool)]
    const unique = new Set([key])
    for(const otherEntry of candidates) {
      // Keep alternate readings from competing with the answer in either direction.
      if (entry.aliases.includes(otherEntry.romaji) || otherEntry.aliases.includes(entry.romaji)) continue
      unique.add(keyFor(otherEntry))
      if(unique.size===4)break
    }
    return randomOrder(unique)
  }
  function practice(chosen = value('scriptChoice'), set = value('kanaSet'), task = value('kanaTask')) {
    const script = chosen==='both' ? pickOne(['hira','kata']) : chosen
    const name = scriptNames[script]
    const pool = pools[script][set]
    const entry = pickOne(pool)
    const text = entry[script]
    let key = entry.romaji
    let prompt = text
    let why = explanation(entry)
    const meta = {kana:true,aliases:[],script,task}
    let title = name+' • Type the reading in rōmaji'
    if (task==='draw') {
      title = 'Draw in '+name.toLowerCase()
      meta.draw = true
      key = text
      prompt = readingCue(entry)
      if (entry.meaning) {
        const eligible = [...text].map((c,i)=>i).filter(i=>!('ーッっャュョゃゅょェ'.includes(text[i])))
        const i = pickOne(eligible)
        key = text[i]
        prompt = text.slice(0,i)+'□'+text.slice(i+1)+'　'+entry.romaji
        title = 'Draw the missing '+name.toLowerCase()+' character'
        why = text+' • '+why
      }
    } else if (task==='reverse') {
      prompt = readingCue(entry)
      key = text
      title = 'Choose the '+name.toLowerCase()+' spelling'
      meta.options = makeOptions(entry,pools[script][set==='similar'?'similar':entry.group],s=>s[script])
    } else if (task==='switch') {
      const to = other(script)
      title = 'Transcribe in '+scriptNames[to].toLowerCase()
      if (text.includes('ー')) title += ' • Keep each ー in place'
      key = entry[to]
      if (key.includes('ー')) meta.aliases.push(key.replaceAll('ー','-'))
      if(entry.meaning)why += '\nThis is a script conversion exercise. Keep the same sounds, letter sizes and ー bars. The usual spelling here is '+text+'.'
    } else {
      meta.aliases = entry.aliases
      if(task==='choice'){
        title = name+' • Choose the reading'
        meta.options = makeOptions(entry,pools[script][set==='similar'?'similar':entry.group],s=>s.romaji)
      } else if(entry.meaning) {
        title = name+' • Type rōmaji. '+(text.includes('ー')?'Double the long vowel or use a hyphen for ー.':'Keep the vowel spelling, as in ou or aa.')
      }
    }
    return [script==='hira'?1:2,prompt,key,why,title,null,meta]
  }
  function chart() {
    const target = document.getElementById('chart')
    const set = value('kanaSet')
    const chosen = value('scriptChoice')
    const signature = chosen+'-'+set
    if(target.dataset.rendered===signature)return
    target.dataset.rendered=signature
    target.replaceChildren()
    const detail = document.createElement('p')
    detail.setAttribute('aria-live','polite')
    detail.textContent='Tap, focus or hover over a tile for a reading tip.'
    detail.style.cssText='position:sticky;top:0;background:#f0f7ef;color:#194139;padding:10px;border-radius:10px;font-size:14px;z-index:1;white-space:pre-line'
    target.append(detail)
    function gridFor(group,script) {
      const heading = document.createElement('h3')
      const headingPrefix = script==='both'?'':scriptNames[script]+' · '
      heading.textContent = headingPrefix+groupTitles[group]
      target.append(heading)
      const grid = document.createElement('div')
      const columns = group==='combo'?3:group==='words'?1:group==='similar'?4:5
      grid.style.cssText='display:grid;grid-template-columns:repeat('+columns+',minmax(0,1fr));gap:4px'
      const entries = pools[script==='both'?'hira':script][group]
      for(const entry of entries) {
        const button = document.createElement('button')
        button.type='button'
        button.style.cssText='padding:7px 0;min-height:44px;font-size:18px;line-height:1.35;overflow-wrap:anywhere;border-radius:9px'
        if(group==='basic') {
          const fixed = {ゆ:3,よ:5,を:5,ん:1}[entry.hira]
          if(fixed)button.style.gridColumnStart=fixed
        }
        const label = script==='both'?entry.hira+' '+entry.kata:entry[script]
        const symbol = document.createElement('span')
        symbol.lang='ja'
        symbol.textContent=label
        const caption = document.createElement('small')
        caption.style.display='block'
        caption.textContent=entry.romaji+(entry.meaning?' · '+entry.meaning:'')
        button.append(symbol,caption)
        const show=()=>{detail.textContent=label+' · '+entry.romaji+'\n'+note(entry)}
        button.onfocus=button.onmouseenter=button.onclick=show
        grid.append(button)
      }
      target.append(grid)
    }
    for(const group of set==='all'?Object.keys(groupTitles):[set]){
      if(chosen==='both' && ['words','similar'].includes(group)) {
        gridFor(group,'hira')
        gridFor(group,'kata')
      } else gridFor(group,chosen)
    }
  }
  return {practice,chart,words,sounds}
})()
function kanaPractice(){return kanaLab.practice()}
function renderKanaChart(){kanaLab.chart()}
