// Tuple columns: particle-marked complement, meaning, dictionary form,
// stem, て-form, plain past, plain negative and kana reading of the dictionary form.
const verbs = [
  '本を read-a-book 読む 読み 読んで 読んだ 読まない よむ',
  '映画を watch-a-film 見る 見 見て 見た 見ない みる',
  'しゃしんを take-a-photo とる とり とって とった とらない とる',
  '手紙を write-a-letter 書く 書き 書いて 書いた 書かない かく',
  'おちゃを drink-tea 飲む 飲み 飲んで 飲んだ 飲まない のむ',
  'おんがくを listen-to-music 聞く 聞き 聞いて 聞いた 聞かない きく',
  'パンを eat-bread 食べる 食べ 食べて 食べた 食べない たべる',
  '日本語を study-Japanese 勉強する 勉強し 勉強して 勉強した 勉強しない べんきょうする',
  '友だちに meet-a-friend 会う 会い 会って 会った 会わない あう',
  '学校に go-to-school 行く 行き 行って 行った 行かない いく',
  'プールで swim-in-a-pool およぐ およぎ およいで およいだ およがない およぐ',
  '友だちと play-with-a-friend あそぶ あそび あそんで あそんだ あそばない あそぶ',
  'えきで wait-at-the-station まつ まち まって まった またない まつ',
  '先生と talk-with-the-teacher 話す 話し 話して 話した 話さない はなす',
  '本を buy-a-book 買う 買い 買って 買った 買わない かう',
  'へやを clean-the-room そうじする そうじし そうじして そうじした そうじしない そうじする',
  'えを draw-a-picture かく かき かいて かいた かかない かく',
  '歌を sing-a-song 歌う 歌い 歌って 歌った 歌わない うたう',
  '新聞を read-the-newspaper 読む 読み 読んで 読んだ 読まない よむ',
  'ひるごはんを make-lunch 作る 作り 作って 作った 作らない つくる',
  'テニスを play-tennis する し して した しない する',
  'こうえんを walk-through-the-park あるく あるき あるいて あるいた あるかない あるく'
]
const activities = verbs.map(row => row.split(' '))
const verbGroups = {
  sustained: ['読む','見る','書く','聞く','勉強する','およぐ','あそぶ','まつ','話す','そうじする','かく','する','あるく'],
  home: ['読む','見る','書く','飲む','聞く','食べる','勉強する','そうじする','かく'],
  offer: ['とる','書く','買う','そうじする','作る'],
  ongoing: ['読む','見る','とる','書く','飲む','聞く','食べる','勉強する','およぐ','あそぶ','まつ','話す','そうじする','かく','歌う','作る','する','あるく'],
  trip: ['見る','とる','勉強する','会う','あそぶ','買う','する'],
  excess: ['読む','見る','とる','飲む','食べる','勉強する','およぐ','あそぶ','話す','買う','歌う','あるく'],
  library: ['読む','書く','勉強する','かく'],
  skill: ['とる','書く','およぐ','かく','歌う','作る','する']
}
const verbBanks = Object.fromEntries(Object.entries(verbGroups).map(([name, members]) =>
  [name, activities.filter(row => members.includes(row[2]))]
))

// A–F follow the six verb forms below. For other frames, field five names the cloze.
const rules = `1|Ask # what time it is.|#、今何時ですか。|何時 asks for the hour. Add 半 after the hour for half past.|何時
1|Introduce yourself as a student of @.|私は@の学生です。|の links the field to 学生. は marks the topic and です ends a polite statement.|の
1|Ask whether # is a teacher.|#は先生ですか。|Add か to a polite statement to ask a question.|か
1|Tell # it is half past seven.|#、七時半です。|Put 半 after the hour for half past. 七時半 is しちじはん.|半
1|Ask # what their major is.|#、せんこうは何ですか。|With a noun question, replace the unknown value with 何 and end with ですか.|何
2|# is also a student.|#も学生です。|も replaces は when a second person shares a property.|も
2|Ask where the % is.|%はどこですか。|ここ, そこ and あそこ indicate places near the speaker, listener and neither respectively.|どこ
2|That % is expensive, isn’t it?|その%は高いですね。|ね seeks alignment. よ often signals information for the listener.|ね
2|This % here is mine.|この%は私のです。|この needs a noun. 私の stands for mine. Use その near the listener and あの away from both.|この
2|That % near you isn’t mine.|その%は私のじゃありません。|その goes with a noun near the listener. 私の stands for mine. Use じゃありません for a polite negative.|その
2|Ask whose % this is.|これはだれの%ですか。|これ stands alone. だれの asks about possession.|だれの
2|Ask the price of this % near you, the speaker.|この%はいくらですか。|いくら asks for an amount of money. この goes directly before the item.|いくら
2|That % over there away from both of us is expensive.|あの%は高いです。|Use あの before a noun far from both speakers. あれ can stand alone.|あの
3|Say you head to school tomorrow. Use the direction marker pronounced e.|明日、学校へ行きます。|The particle へ is pronounced え and expresses direction. に can also mark the destination.|へ
3|Say you sometimes do this • ~|時々*Bます。|Frequency words like 時々 usually come before the activity. Use ぜんぜん with a negative for never.
3|Say politely what you do every day • ~|毎日*Bます。|Use the verb stem before ます. 毎日 needs no time particle.
3|Invite a friend politely • ~|いっしょに*Bませんか。|Stem + ませんか makes a gentle invitation.
3|Say you don’t usually do this • ~|あまり*Bません。|あまり pairs with a negative verb for infrequent actions.
3|Say you go to school at eight in the morning.|朝八時に学校に行きます。|に after a specific clock time marks when. The second に marks where you go.|八時に
3|Say you do this at the library • ~|としょかんで*Bます。|で marks the place where an action takes place. Use に with the location of something that exists.||library
4|# was a student.|#は学生でした。|Noun predicates use でした in polite past. For negative past use じゃなかったです.|でした
4|Say you did this for an hour • ~|一時間*Bました。|A duration normally takes no に. 一時に means at one o’clock.||sustained
4|Report yesterday’s activity politely • ~|きのう*Bました。|Stem + ました marks polite past. Use ませんでした for negative past.
4|# is in the library.|#はとしょかんにいます。|に marks location of existence. Use います for people and animals, あります for objects.|います
4|There is a % on the desk.|つくえの上に%があります。|Reference point + の + 上 locates the item. が introduces it.|あります
4|Say there is a cat under the desk.|つくえの下にねこがいます。|Place + の + 下 means underneath. Use いる for the cat, which is alive.|下
4|Say that # and you went to the park together.|私は#といっしょにこうえんに行きました。|A person followed by と is your companion. 行きました puts the trip in the past.|と
5|Ask what kind of % someone likes.|どんな%が好きですか。|どんな comes before the noun whose qualities you are asking about.|どんな
5|This % was expensive. Use 高い.|この%は高かったです。|Replace final い with かった for past. Negative past is 高くなかったです.|高かった
5|# likes @.|#は@が好きです。|好き takes が for the liked thing. Before a noun use 好きな.|が
5|Say #’s room wasn’t quiet, using the conversational polite negative.|#のへやはしずかじゃなかったです。|な-adjectives use noun endings. しずかでした is affirmative past.|じゃなかった
5|Suggest doing this together • ~|いっしょに*Bましょう。|Stem + ましょう means let’s.
5|Say yesterday was not cold. Use さむい and end with です.|きのうはさむくなかったです。|For an い-adjective, form the negative with くない, then change the final い to かった.|さむくなかった
5|Say you bought a quiet clock.|しずかなとけいを買いました。|Before a noun, しずか takes な. At the end of a polite sentence it takes です instead.|な
6|Say you did this after returning home • ~|家に帰って、*Bました。|帰る is godan. Its て-form ends in って even though it ends in る.||home
6|Ask for permission • ~|*Cもいいですか。|Attach もいいですか to the て-form. む・ぶ・ぬ become んで, う・つ・る in godan verbs become って.
6|Prohibit this politely • ~|*Cはいけません。|て-form + はいけません expresses a rule. 行く has irregular 行って.
6|Make a polite request • ~|*Cください。|て-form + ください requests action. く usually gives いて, ぐ gives いで and す gives して.
6|Offer to do this • ~|*Bましょうか。|Stem + ましょうか offers help or proposes a joint action.||offer
6|First do this, then sleep • ~|*C、ねます。|Link actions with て. The final verb carries the tense.||home
6|Explain that you’ll go home because you’re tired. Use the direct reason marker.|つかれましたから、帰ります。|Give the reason first. から joins the cause to the decision that follows.|から
7|Say # is wearing glasses. Use かける.|#はめがねをかけています。|かける describes putting glasses on. The resulting state, wearing them, uses かけています.|かけて
7|Say # lives in Tokyo. Use 住む.|#は東京に住んでいます。|住む becomes 住んで. The continuing state calls for います.|住んで
7|Say what # is doing right now • ~|#は今*Cいます。|ている describes an ongoing action. With a change like けっこんする it describes a resulting state.||ongoing
7|# has long hair.|#はかみが長いです。|Use は for the person, then が with the feature being described. 長い means long.|長い
7|Say you will go to Tokyo to do this • ~|東京に*Bに行きます。|The first に follows the destination. The second follows the stem of the activity you are going there to do.||trip
7|This % is cheap and good.|この%はやすくていいです。|Join い-adjectives with くて. Use で for nouns and な-adjectives.|やすくて
7|Describe # as kind and quiet.|#はしんせつでしずかです。|Join な-adjectives with で. An い-adjective changes to くて before another description.|で
7|Say # is married. Use けっこんする.|#はけっこんしています。|Here ている describes the current result of a change, being married.|けっこんして
7|Say three students came.|学生が三人来ました。|Put the counter before the verb. 三人 is さんにん, while 一人 and 二人 are ひとり and ふたり.|三人
8|Ask if # would like to eat something. Use an indefinite expression with 何.|#、何か食べませんか。|何か means something. Contrast 何も with a negative verb for nothing.|何か
8|Say nobody came to #’s house. Use だれ as your base.|#の家にだれも来ませんでした。|だれも with a negative means nobody. 何も works similarly for things.|だれも
8|Ask a friend casually if they will do this tomorrow • ~|明日*A？|Raise the pitch at the end of the plain form to signal a casual question.
8|Ask someone to refrain • ~|*Eでください。|Use the plain negative plus でください. For godan verbs switch to the a-row before ない, with う becoming わ.
8|Say you think # will do this tomorrow • ~|明日#が*Aと思います。|Use a plain clause before と思います. Present affirmative nouns and な-adjectives need だ.
8|Say you enjoy this activity • ~|*Aのが好きです。|の turns the verb clause into a noun phrase. が marks what you like.
8|Report that # said they would not do this • ~|#は*Eと言っていました。|Place the plain negative before quotation と. 言っていました reports what you heard.
8|Say you think # is a student.|#は学生だと思います。|Use plain だ after an affirmative nonpast noun before と思います. Do not insert です.|だ
8|Say # is good at this activity • ~|#は*Aのが上手です。|The dictionary form followed by の turns the action into a noun phrase. が marks the skill.||skill
8|Say you did not eat anything.|何も食べませんでした。|Pair 何も with a negative verb for nothing. Compare 何か, meaning something.|何も
9|Tell a friend casually what you did not do yesterday • ~|きのう*F。|Replace the last い of the plain negative with かった.
9|Say you haven’t done this yet • ~|まだ*Cいません。|まだ + negative ている means still incomplete. もう + past asks or states whether it is done.
9|Tell a friend casually what you did yesterday • ~|きのう*D。|Plain past uses the て-form sound changes with た or だ.
9|The % that # bought yesterday was expensive. Use 買う.|#がきのう買った%は高かったです。|The plain clause precedes the noun it modifies. が marks the subject inside it.|買った
9|Explain that you did this because you had time • ~|時間があったから、*Bました。|Give the reason before から. あった is the plain past of ある.
9|Ask # if they have already done this • ~|#、もう*Bましたか。|Use もう with a past verb to ask about completion. A negative reply can use まだ and the negative ている form.
9|Say you think # did this yesterday • ~|きのう#が*Dと思います。|The action happened in the past, so the quoted thought takes a plain past verb before と思います.
9|Say that yesterday’s test was not difficult, casually. Use むずかしい.|きのうのしけんはむずかしくなかった。|Drop い and add くなかった for the plain past negative of an い-adjective.|むずかしくなかった
10|Ask # whether they will go anywhere over winter break.|#、ふゆやすみにどこかに行きますか。|どこか gives an unspecified place. The following に marks that destination.|どこかに
10|Say you did not go anywhere yesterday.|きのう、どこにも行きませんでした。|どこにも pairs with a negative verb. に marks the destination and も extends the negative to every possible place.|どこにも
10|At a shop, say you want the red one. Replace the noun with “one”.|赤いのがほしいです。|の replaces an understood noun. Keep な after a な-adjective.|の
10|Say this % became cheaper.|この%はやすくなりました。|Drop い and add く before なる to express a change.|やすく
10|Explain your plan for tomorrow • ~|明日*Aつもりです。|Use dictionary form before つもり for an intention. Use the plain negative to say you plan to abstain.
10|This % is cheaper than that one over there.|この%のほうがあの%よりやすいです。|のほうが highlights the chosen item. より marks the comparison baseline.|より
10|# became good at @.|#は@が上手になりました。|Use に before なる with nouns and な-adjectives. For い-adjectives use くなる.|に
10|Say # is the tallest in the family.|かぞくの中で#がいちばんせが高いです。|Group + の中で sets the range. いちばん marks the highest degree.|いちばん
10|Say you plan to avoid doing this tomorrow • ~|明日*Eつもりです。|A plain negative immediately before つもり expresses an intention to avoid an action.
10|Ask which is cheaper, the train or the bus. Use どっち.|電車とバスとどっちのほうがやすいですか。|List two options with と. どっちのほうが asks which of the two has the property.|のほうが
10|Say you travel by train.|電車で旅行します。|で marks the means of travel. Compare 電車にのる, where the train is what you board.|で
11|From what you see, # wants to do this • ~|#は*Bたがっています。|たい describes your own desire. たがっている reports outward signs of another person’s desire.
11|Express your desire • ~|*Bたいです。|Add たい to the stem. It behaves like an い-adjective, so たくない means don’t want to.
11|Say you have done this before • ~|*Dことがあります。|Plain past + ことがある describes experience at an unspecified time.
11|Give examples of what you did last Sunday • ~ and sleep|せんしゅうの日曜日は*Dり、ねたりしました。|Add り to each plain past form. The last する carries tense.
11|Give examples of things you bought • % and pencils|%やえんぴつを買いました。|や gives a partial list. と lists the complete set.|や
11|Say you have never done this, using a polite negative ending in ません • ~|*Dことがありません。|The action still takes the plain past form. Negate あります to say you have no such experience.
11|Say you did not want to do this • ~|*Bたくなかったです。|Attach たい to the verb stem. Change たい to たくなかった as for a past negative い-adjective.
12|Advise against this • ~|*Eほうがいいです。|Use the plain negative directly before ほうがいい. Positive advice takes the past form.
12|Tell # you have a sore throat.|#、のどがいたいです。|Mark the affected part with が before いたい. For fever use ねつがあります.|いたい
12|Say you have to do this today • ~|今日*Eといけません。|Plain negative + といけません expresses obligation, literally if I don’t, it won’t do.
12|Advise someone to do this • ~|*Dほうがいいです。|Positive advice uses plain past. Negative advice uses ない before ほうがいい.
12|Explain what’s going on • ~ (past)|*Dんです。|Plain past + んです adds explanatory context. Present affirmative nouns and な-adjectives take なんです.
12|Predict what # will probably do tomorrow • ~|#は明日*Aでしょう。|Dictionary form + でしょう expresses probability. Omit だ after nouns and な-adjectives.
12|Say you did too much of this • ~|*Bすぎました。|Add すぎる to a verb stem to express excess. For い-adjectives remove the final い.||excess
12|Decline because you’re busy. Address # and use the softer reason marker.|#、いそがしいので、行けません。|ので gives the reason before the consequence. After a present affirmative noun or な-adjective use なので.|ので
12|Say it is excessively hot. Use the polite present.|あつすぎます。|Drop the final い before すぎる. With a な-adjective, attach すぎる directly to its base.|すぎます
12|Explain that # is a student. Use the explanatory ending.|#は学生なんです。|Present affirmative nouns and な-adjectives take なんです. Verbs and い-adjectives take んです.|なん
12|Say you stayed home because it rained. Use ふる and a plain reason with ので.|雨がふったので、家にいました。|Use the plain past when the cause is in the past. ふる changes to ふった before ので.|ふった`.split('\n').map(row => row.split('|'))

const alternativeGaps = {
  'どこかに':['どこかへ','どこか','どこかに','どこかへ'], 'どこにも':['どこへも','どこにも','どこへも'],
  'だれの':['だれの'], 'だれも':['だれも'], 'じゃなかった':['ではなかった'],
  '八時に':['8時に'], '三人':['3人'], 'のほうが':['のほうが','が'],
  'いちばん':['1ばん'], '何時':['何じ']
}
const gapReadings = {
  何か:'なにか', 何時:'なんじ', 半:'はん', 何:'なん', 八時に:'はちじに', 下:'した', 高かった:'たかかった',
  さむくなかった:'さむくなかった', 住んで:'すんで', 長い:'ながい', やすくて:'やすくて',
  けっこんして:'けっこんして', 三人:'さんにん', 何も:'なにも', 買った:'かった',
  むずかしくなかった:'むずかしくなかった', やすく:'やすく', いちばん:'いちばん', いたい:'いたい', ふった:'ふった'
}
function verbReading(answer, verb, reading) {
  if (verb === '来る') {
    if (answer === '来る') return 'くる'
    return answer.replace('来', answer.startsWith('来な') ? 'こ' : 'き')
  }
  const base = verb.endsWith('する') ? verb.slice(0,-2) : verb.slice(0,-1)
  const kanaBase = verb.endsWith('する') ? reading.slice(0,-2) : reading.slice(0,-1)
  return base ? answer.replace(base, kanaBase) : answer
}
function make(rule, grammar = false) {
  const [lesson, instruction, frame, explanation, fixed, bank] = rule
  const [object, activity, verb, stem, te, past, negative, reading] = pick(verbBanks[bank] || activities)
  const forms = { A:verb, B:stem, C:te, D:past, E:negative, F:negative.slice(0,-1)+'かった' }
  const values = {
    '#':pick(['田中さん','山田さん','メアリーさん','ロバートさん','スーさん','なかむらさん']),
    '%':pick(['本','とけい','かばん','ノート','じしょ','ペン']),
    '@':pick(['日本語','えいご','中国語','フランス語']),
    '*':object,
    '~':activity.replaceAll('-',' ')
  }
  const fill = template => template
    .replace(/[#%@*~]/g, token => values[token])
    .replace(/(毎日|きのう|明日|今日)(?=本を|日本語を)/g, '$1、')
  const prompt = fill(instruction)
  const target = fixed || frame.match(/[A-F]/)[0]
  const answer = fixed || forms[target]
  const sentence = fill(frame.replace(target,answer))
  if (!grammar) return [lesson,prompt,sentence,explanation,'Write in Japanese']
  // A dictionary-form gap needs a different cue so the student must convert it.
  const cue = target === 'A' ? stem + 'ます' : verb
  const question = fill(frame.replace(target,' ＿＿ ')) + (fixed ? '' : '　（'+cue+'）')
  const kana = fixed ? gapReadings[answer] : verbReading(answer,verb,reading)
  const aliases = new Set([sentence,...(alternativeGaps[answer] || [])])
  if (kana && kana !== answer) aliases.add(kana)
  const why = sentence+'\n'+explanation+(fixed ? '' : '\n'+cue+' → '+answer)
  return [lesson,prompt+'\n'+question,answer,why,'Fill the blank',null,{aliases:[...aliases]}]
}


// Each conjugation supplies competing forms of the same word for true/false.
const inflectionVerbs = activities.concat([
  ['時間が','have-time','ある','あり','あって','あった','ない','ある'],
  ['家に','be-at-home','いる','い','いて','いた','いない','いる'],
  ['家に','come-to-the-house','来る','来','来て','来た','来ない','くる'],
  ['家に','return-home','帰る','帰り','帰って','帰った','帰らない','かえる'],
  ['まどを','open-the-window','あける','あけ','あけて','あけた','あけない','あける'],
  ['朝','get-up-in-the-morning','起きる','起き','起きて','起きた','起きない','おきる'],
  ['としょかんで本を','borrow-a-book-at-the-library','かりる','かり','かりて','かりた','かりない','かりる'],
  ['ホテルに','stay-at-a-hotel','とまる','とまり','とまって','とまった','とまらない','とまる']
])
const adjectiveForms = [
  ['高い','たかい','expensive'],['新しい','あたらしい','new'],['さむい','さむい','cold'],
  ['いい','いい','good'],['たのしい','たのしい','fun'],['むずかしい','むずかしい','difficult'],
  ['おもしろい','おもしろい','interesting'],['いそがしい','いそがしい','busy'],
  ['しずか','しずか','quiet','な'],['きれい','きれい','pretty','な'],['元気','げんき','well','な'],
  ['べんり','べんり','convenient','な'],['好き','すき','liked','な'],['学生','がくせい','student','noun']
]
function inflectionCard(word, meaning, forms, explanation, reading) {
  const [label, answer] = pick(forms)
  const why = meaning+'\n'+explanation+'\n'+forms.map(([form,value]) => form+' → '+value).join('\n')
  const kanaAnswer = reading(answer)
  const aliases = kanaAnswer === answer ? [] : [kanaAnswer]
  const distractors = forms.map(row => row[1]).filter(x => x !== answer)
  return [0,word+' → '+label,answer,why,'Conjugation • type the form',null,{aliases,distractors}]
}
function inflect() {
  if (Math.random() < 0.3) {
    const [word,kana,meaning,kind] = pick(adjectiveForms)
    const base = word === 'いい' ? 'よ' : kind ? word : word.slice(0,-1)
    const kanaBase = word === 'いい' ? 'よ' : kind ? kana : kana.slice(0,-1)
    const forms = kind ? [
      ['plain past',base+'だった'],['plain negative with じゃ',base+'じゃない'],
      ['plain past negative with じゃ',base+'じゃなかった'],['polite past',base+'でした'],['linking form',base+'で']
    ] : [
      ['plain past',base+'かった'],['plain negative',base+'くない'],
      ['plain past negative',base+'くなかった'],['linking form',base+'くて']
    ]
    const rule = kind ? 'Nouns and な-adjectives share these predicate endings. Use で to join descriptions.'
      : word === 'いい' ? 'いい is irregular. Switch to よ before these endings.'
      : 'Drop the last い. Use かった for past and くない for negative. The past of くない is くなかった.'
    return inflectionCard(word, kana+' • '+meaning, forms, rule, value => value.replace(base,kanaBase))
  }
  const [object,activity,verb,stem,te,past,negative,kana] = pick(inflectionVerbs)
  const forms = [
    ['polite nonpast',stem+'ます'],['polite negative',stem+'ません'],['polite past',stem+'ました'],
    ['polite past negative',stem+'ませんでした'],['て-form',te],['plain past',past],
    ['plain negative',negative],['plain past negative',negative.slice(0,-1)+'かった']
  ]
  const teEndings = {う:'って',つ:'って',る:'って',む:'んで',ぶ:'んで',ぬ:'んで',く:'いて',ぐ:'いで',す:'して'}
  let rule = 'Godan • '+verb.at(-1)+' → '+teEndings[verb.at(-1)]+' in the て-form. Shift to the i-row for the polite stem and the a-row for ない.'
  if (verb.endsWith('う')) rule += ' Final う changes to わ before ない.'
  if (verb === 'ある') rule = 'ある uses あって and あった, but its plain negative is the special form ない. The corresponding negative past is なかった.'
  if (verb === '行く') rule = '行く is godan with exceptional 行って and 行った.'
  if (verb.endsWith('する')) rule = 'する is irregular. It uses し before ます, て, た and ない.'
  if (verb === '来る') rule = '来る is irregular. Compare くる, きます, きて, きた and こない.'
  else if (verb === stem+'る') rule = 'Ichidan • drop the last る before ます, て, た and ない.'
  return inflectionCard(verb,object+verb+' • '+activity.replaceAll('-',' '),forms,rule,value => verbReading(value,verb,kana))
}

const lexicon=[
['Noun','Names a person, place or thing. It can take a particle directly.','ねこ ねこ cat ねこがねる,えき えき station えきに行く,本 ほん book 本を読む,時間 じかん time 時間がある,友だち ともだち friend 友だちが来る,おんがく おんがく music おんがくを聞く'],
['Verb','Carries the action or state and inflects for tense and polarity.','はしる はしる run はやくはしる,見る みる watch 映画を見る,書く かく write 手紙を書く,食べた たべた ate パンを食べた,飲まない のまない do-not-drink 水を飲まない,来る くる come 先生が来る'],
['い-adjective','Directly modifies a noun. Replace final い with かった for past.','高い たかい expensive 高いとけい,あつい あつい hot あつい日,新しい あたらしい new 新しい車,やすい やすい inexpensive やすいみせ,おもしろい おもしろい interesting おもしろい映画,いそがしい いそがしい busy いそがしい人'],
['な-adjective','Use な before a noun. Even きれい belongs here.','しずか しずか quiet しずかな町,きれい きれい pretty きれいなはな,べんり べんり convenient べんりなみせ,元気 げんき healthy 元気なこども,しんせつ しんせつ kind しんせつな先生,有名 ゆうめい famous 有名な歌手'],
['Adverb','Modifies the action or degree. Look for how often or how intensely.','よく よく often よくおよぐ,とても とても very とても高い,時々 ときどき sometimes 時々あるく,いつも いつも always いつも早く起きる,ぜんぜん ぜんぜん not-at-all ぜんぜん分からない,たぶん たぶん probably たぶん雨でしょう'],
['Particle','Follows a phrase to show its role or adds a nuance to the sentence.','を お object 本を読む,で で location 家で食べる,よ よ emphasis 行きますよ,に に destination 学校に行く,が が subject とりがとぶ,も も also 私も行く,は わ topic 私は学生です'],
['Conjunction','Connects clauses or sentences and signals their relationship.','でも でも but でも、行きます。,だから だから therefore だから、休みます。,そして そして and-then そして、帰ります。,しかし しかし however しかし、時間がない。'],
['Demonstrative determiner','Points to a referent and requires a following noun.','この この this この本,その その that そのとけい,あの あの that-over-there あの山'],
['Interjection','Stands independently as a greeting, reaction or reply. It does not inflect.','はい はい yes はい、そうです。,いいえ いいえ no いいえ、ちがいます。,あっ あっ oh あっ、電車だ！'],
['Ideophone','A vivid depiction of sound, movement, texture or feeling. Many function as adverbs. Choose the most specific label.','どきどき どきどき heart-pounding むねがどきどきする,わくわく わくわく excited わくわくする,ざあざあ ざあざあ pouring 雨がざあざあふる,にこにこ にこにこ smiling にこにこわらう,ぺらぺら ぺらぺら fluently 日本語をぺらぺら話す,ぐっすり ぐっすり soundly ぐっすりねむる,ふわふわ ふわふわ fluffy ふわふわのパン,きらきら きらきら sparkling ほしがきらきらひかる,しとしと しとしと gently-drizzling 雨がしとしとふる,いらいら いらいら irritated いらいらする,ごろごろ ごろごろ rumbling かみなりがごろごろなる,すらすら すらすら smoothly すらすら読む,わんわん わんわん barking いぬがわんわんほえる,ぴかぴか ぴかぴか shiny ぴかぴかのくつ,ぺこぺこ ぺこぺこ famished おなかがぺこぺこだ,びしょびしょ びしょびしょ soaked ふくがびしょびしょだ,うとうと うとうと dozing うとうとする,ばらばら ばらばら scattered 紙がばらばらになる,ぞくぞく ぞくぞく shivering さむくてぞくぞくする,ぐるぐる ぐるぐる round-and-round ぐるぐるまわる']]
const entries=lexicon.flatMap(([label,why,list])=>list.split(',').map(row=>[label,why,...row.split(' ')]))
function shuffleList(list){
 const result=[...list]
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[result[i],result[j]]=[result[j],result[i]]
 }
 return result
}
function choices(key,list){
 return shuffleList([key,...shuffleList([...new Set(list)].filter(v=>v!==key)).slice(0,3)])
}
function quiz(q,key,why,title,options,meta={}){
 return [0,q,key,why,title,null,{options,...meta}]
}
function classification(sound) {
  const bank = sound ? entries.filter(entry => entry[0] === 'Ideophone') : entries
  const [label,why,word,kana,meaning,context] = pick(bank)
  const gloss = meaning.replaceAll('-', ' ')
  const detail = word+'（'+kana+'） • '+gloss+'\n'+context+'\n'+why
  if (sound) {
    return quiz(context.replace(word,'＿＿')+'\n'+gloss,word,detail,
      'Choose the vivid expression',choices(word,bank.map(x => x[2])))
  }
  // An ideophone can be used adverbially. Keep those answers from competing.
  const classes = lexicon.map(x => x[0]).filter(c => label !== 'Ideophone' || c !== 'Adverb')
  return quiz(context.replace(word,'【'+word+'】'),label,detail,
    'Most specific class of the marked word',choices(label,classes),{hint:kana+' • '+gloss})
}
const people = [
  '母 はは mother','父 ちち father','いもうと いもうと younger-sister','先生 せんせい teacher',
  '学生 がくせい student','友だち ともだち friend','あに あに older-brother',
  'あね あね older-sister','おとうと おとうと younger-brother','こども こども child'
]
const pairs = [
  '本 ほん book 読み よみ read','新聞 しんぶん newspaper 読み よみ read',
  'おちゃ おちゃ tea 飲み のみ drink','水 みず water 飲み のみ drink',
  'しゃしん しゃしん photo とり とり take','パン ぱん bread 食べ たべ eat',
  'さかな さかな fish 食べ たべ eat','手紙 てがみ letter 書き かき write',
  '映画 えいが film 見 み watch','おんがく おんがく music 聞き きき listen-to',
  '日本語 にほんご Japanese 勉強し べんきょうし study','ひるごはん ひるごはん lunch 作り つくり make',
  'しゅくだい しゅくだい homework し し do','電話 でんわ phone-call かけ かけ make',
  'きっぷ きっぷ ticket 買い かい buy','え え picture かき かき draw'
]
function build() {
  const [subject,subjectKana,who] = pick(people).split(' ')
  const [object,objectKana,what,stem,stemKana,action] = pick(pairs).split(' ')
  const [ending,time] = pick([['ます','nonpast'],['ました','past'],['ません','negative nonpast'],['ませんでした','past negative']])
  const chunks = [
    [subject+'が',subjectKana+'が',who.replaceAll('-',' '),'Subject • が identifies who acts.'],
    [object+'を',objectKana+'を',what.replaceAll('-',' '),'Object • を marks the target of the action.'],
    [stem+ending,stemKana+ending,action.replaceAll('-',' ')+' • '+time,'Verb • '+ending+' expresses polite '+time+'.']
  ]
  const key = chunks.map(chunk => chunk[0]).join('')
  const prompt = [who,action,what].join(' / ').replaceAll('-',' ')+' · '+time
  const why = chunks.map(chunk => chunk[0]+'　'+chunk[3]).join('\n')
    +'\nKeep particles attached to their nouns. In this neutral S–O–V drill, the predicate comes last. In conversation a known subject can be left out.'
  return quiz(prompt,key,why,'Build subject → object → verb',[],{chunks})
}
function particles() {
  const [person] = pick(people).split(' ')
  const [object,,,stem] = pick(pairs).split(' ')
  const place = pick(['学校','こうえん','えき','大学','としょかん'])
  const hour = pick(['七','八','九','十','十一'])
  const activity = pick(['友だちに会います','しゃしんをとります','友だちと話します','本を読みます'])
  const frames = [
    [person+'が'+object+'＿'+stem+'ます。','を','Mark the direct object.','を comes after the noun affected by a transitive verb.'],
    [place+'＿'+activity+'。','で','Mark where the activity takes place.','Use で for the place of an action. Contrast に with existence.'],
    [place+'＿'+person+'がいます。','に','Mark where the person is.','Use に with いる for the location of a person or animal.'],
    [person+'＿本です。','の','The book belongs to this person.','の links an owner to a noun.'],
    [person+'＿いっしょにあるきます。','と','Indicate who walks with you.','と marks a companion before いっしょに.'],
    [person+'＿行きます。','も','This person is going too.','も expresses inclusion and replaces は or が in this position.'],
    ['だれ＿'+object+'を'+stem+'ましたか。','が','Ask who did it.','Use が to identify the unknown subject in a who-question.'],
    [person+'＿本をかしました。','に','Mark the person who received the book.','かす uses に for the recipient and を for the item being lent.'],
    ['朝'+hour+'時に起きて、映画を見＿行きます。','に','Mark the purpose of going.','Put に between the activity stem 見 and the movement verb 行く.'],
    [person+'＿元気です。','は','Introduce a topic, “as for this person”.','は marks the topic. It is pronounced わ here.'],
    [place+'＿家まであるきます。','から','Mark the starting point.','から marks where the route begins. まで marks its end.'],
    ['家から'+place+'＿あるきます。','まで','Mark the limit, “all the way to”.','まで focuses on how far the walk extends.'],
    [person+'は元気です＿。','か','Make a neutral polite question.','か turns a polite statement into a question.'],
    [place+'＿行きます。','へ','Mark the direction using the particle pronounced e.','へ points toward the destination. に is also grammatical for reaching a destination, with a different pronunciation.'],
    [hour+'時＿起きます。','に','Give an exact time for getting up.','に marks a point in time. Relative time words like 今日 usually stand alone.'],
    ['電車＿'+place+'に行きます。','で','Mark how you travel.','で marks a means of transport. に marks the destination here.'],
    ['パン＿さかなを買いました。','や','Name two examples from a longer shopping list.','や gives a partial list. と would make a complete list.'],
    ['本＿ノートを買いました。','と','List exactly two purchases.','と links the nouns in a complete list. や would leave open other purchases.'],
    ['日本語のほうがえいご＿むずかしいです。','より','Mark English as the baseline for this comparison.','より follows what you compare against. のほうが marks the item higher on the scale.'],
    [person+'は「はい」＿言いました。','と','Mark the quotation.','と follows quoted speech before 言う. The same particle introduces the thought before 思う.'],
    ['雨がふっています＿、行きません。','から','Give a direct reason for deciding against going.','から links the explanation before it to the result after it.'],
    ['いい天気です＿。','ね','Invite agreement about the weather.','ね seeks shared agreement. よ presents information to the listener.'],
    [person+'は明日来ます＿。','よ','Tell someone new information with emphasis.','よ draws attention to information the listener may not know. ね asks for alignment.']
  ]
  const [sentence,answer,cue,why] = pick(frames)
  const keys = frames.map(row => row[1])
  return quiz(sentence+'\n'+cue,answer,sentence.replace('＿',answer)+'\n'+why,
    'Choose the particle',choices(answer,keys))
}
function truth() {
  const base = pick([() => classification(false), () => classification(true), particles, inflect])()
  const [,prompt,answer,why,title,,data] = base
  const wrong = data.distractors || data.options.filter(value => value !== answer)
  const candidate = Math.random() < 0.5 ? answer : pick(wrong)
  return quiz(title+'\n'+prompt+'\n→ '+candidate,candidate === answer ? 'True' : 'False',
    'Correct answer • '+answer+'\n'+why,'Is the proposed answer correct?',['True','False'])
}
