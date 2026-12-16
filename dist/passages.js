// Keep each variable and its gloss together so the answer follows the passage.
function passageCard(lesson, listening) {
  const name = pick(['ゆき', 'けん', 'メアリー', 'さくら', 'りな', 'たけし'])
  const [day, dayEn] = pick([['月曜日','Monday'], ['水曜日','Wednesday'], ['土曜日','Saturday'], ['日曜日','Sunday']])
  const [place, placeEn] = pick([['きょうと','Kyoto'], ['おおさか','Osaka'], ['東京','Tokyo'], ['ひろしま','Hiroshima']])
  const [time, hour] = pick([['七',7], ['八',8], ['九',9], ['十',10], ['十一',11]])
  const [item, itemEn] = pick([['本','book'], ['かばん','bag'], ['とけい','watch'], ['じしょ','dictionary']])
  const [drink, drinkEn] = pick([['コーヒー','coffee'], ['おちゃ','tea'], ['水','water'], ['ジュース','juice']])
  const [subject, subjectEn] = pick([['日本語','Japanese'], ['えいご','English'], ['中国語','Chinese']])
  const [price, yen] = pick([['千','1,000'], ['二千','2,000'], ['三千','3,000'], ['四千','4,000']])

  function scenario() {
    switch (Number(lesson)) {
      case 1:
        return pick([
          [`はじめまして。わたしは${name}です。だいがくのいちねんせいです。せんこうは${subject}です。`,
            'What year is the speaker in, and what is their major?',
            `A first-year university student majoring in ${subject}.`,
            'いちねんせい means first-year student. せんこう introduces the major. The final two sentences keep the speaker as their implied topic.'],
          [`${name}さんは${subject}のせんせいです。わたしは${subject}のがくせいです。にねんせいです。`,
            'Who teaches which subject, and which year is the speaker in?',
            `${name} teaches ${subject}. The speaker is a second-year student.`,
            'の links the subject to the role. わたしは changes the topic to the speaker, so にねんせい describes the speaker.']
        ])
      case 2:
        return pick([
          [`この${item}は${price}円です。あの${item}は五千円です。あれは${name}さんのです。`,
            'How much is the item near the speaker, and whose is the one over there?',
            `The nearby ${itemEn} costs ¥${yen}. The distant one belongs to ${name}.`,
            'この goes before a nearby object. あの and あれ point to the distant one. A name plus の can stand alone when the thing owned is clear.'],
          [`これはわたしの${item}です。それは${name}さんのです。あれも${name}さんのです。`,
            'Which item belongs to the speaker? How many belong to the other person?',
            `The speaker owns the nearby ${itemEn}. The other two belong to ${name}.`,
            'これ is near the speaker. それ is near the listener. あれ is away from both. も adds a second object with the same owner.']
        ])
      case 3:
        return pick([
          [`${name}さんは${day}にとしょかんで${subject}を勉強します。うちではあまり勉強しません。`,
            'On which day, where and what does the person study? How often do they study at home?',
            `${subject} at the library on ${dayEn}. They rarely study at home.`,
            'に marks the day, で the setting for the activity and を the subject studied. あまり with ません expresses low frequency.'],
          [`毎日、朝${time}時に起きます。朝ごはんは食べません。${drink}を飲みます。`,
            'When does the speaker get up? What do they have in the morning?',
            `At ${hour} a.m. They skip breakfast and drink ${drinkEn}.`,
            '毎日 sets a routine. Read both verb endings carefully. 食べません is negative, while 飲みます is affirmative.']
        ])
      case 4:
        return pick([
          [`きのう、えきの前で${name}さんを一時間まちました。でも、${name}さんは来ませんでした。私は九時に帰りました。`,
            'Where and how long did the speaker wait? What happened?',
            `In front of the station for an hour. ${name} never came. The speaker went home at nine.`,
            'えきの前 means in front of the station. 一時間 is a duration. 九時に is a point in time. 来ませんでした is past negative.'],
          [`${name}さんの${item}はつくえの上にあります。つくえの下にはねこがいます。いぬは外にいます。`,
            'Locate the object, the cat and the dog.',
            `The ${itemEn} is on the desk, the cat is under it and the dog is outside.`,
            'Read each reference point before the position. 上 means on or above, 下 means below and 外 means outside. Use ある for objects and いる for animals.']
        ])
      case 5:
        return pick([
          [`せんしゅうの${day}に${place}に行きました。町はにぎやかでした。でも、ホテルはしずかでした。高くなかったです。`,
            'Where and when did the speaker go? Contrast the town with the hotel and describe the price.',
            `${placeEn} last ${dayEn}. The town was lively. The hotel was quiet and not expensive.`,
            'The two な-adjectives use でした. The last sentence keeps the hotel as its topic. 高くなかった negates past 高い.'],
          [`${name}さんはうみが大好きです。でも、きのうはさむかったです。うみでおよぎませんでした。はまべでしゃしんをとりました。`,
            'What does the person like? What did they do instead of swimming, and what was the weather like?',
            'They love the sea. They took photos on the beach. It was cold.',
            '大好き describes a general preference. さむかった gives yesterday’s weather. およぎませんでした rules out swimming. はまべ means beach.']
        ])
      case 6:
        return pick([
          [`このへやで${drink}を飲んでもいいです。でも、たべものを食べてはいけません。帰る時、まどをしめてください。`,
            'What is permitted, what is forbidden and what should you do when leaving?',
            `You may drink ${drinkEn}. You may not eat. Close the window when you leave.`,
            '飲んで + もいい grants permission. 食べて + はいけません prohibits eating. しめて + ください makes a request.'],
          [`${day}の朝、えきで${name}さんに会って、電車で${place}に行きます。車がありませんから、電車で行きます。`,
            'When and where will they meet? Where will they go and why take the train?',
            `At the station on ${dayEn} morning. They are going to ${placeEn} by train because they have no car.`,
            '会って links the meeting to the next action. えきで identifies a setting and 電車で identifies transport. から after a clause gives a reason.'],
          [`あした、朝${time}時に起きて、朝ごはんを食べて、大学に行きます。テストがありますから、こんばんは早くねます。`,
            'Put the morning activities in order. Why will the speaker go to bed early tonight?',
            `Get up at ${hour} a.m., eat breakfast and go to university. There is a test.`,
            'The two て-forms keep the events in sequence. 行きます gives the final action. から marks the test as the reason for an early night.']
        ])
      case 7:
        return pick([
          [`あには${place}に住んでいます。今、家で${subject}を勉強しています。いもうとはとしょかんに本をかりに行きました。`,
            'Where does the older brother live and what is he doing? Why did the younger sister go out?',
            `He lives in ${placeEn} and is studying ${subject} at home. She went to borrow a book at the library.`,
            '住んでいます describes a continuing state. 今 with 勉強しています describes an action in progress. かり is the stem before purpose に.'],
          [`${name}さんはかみが長くて、めがねをかけています。今、えきの前で友だちをまっています。友だちはかみがみじかいです。`,
            'How can you tell the two people apart? Who is waiting and where?',
            `${name} has long hair and wears glasses. Their friend has short hair. ${name} is waiting in front of the station.`,
            'は introduces the person and が identifies the feature. 長くて links descriptions. かけています describes worn glasses, while まっています is ongoing.'],
          [`父は${place}の会社で働いています。母は高校で${subject}をおしえています。二人はまいしゅう土曜日に映画を見に行きます。`,
            'Where does each parent work? What do they do together, and when?',
            `Dad works for a company in ${placeEn}. Mum teaches ${subject} at high school. Every Saturday they go to see a film.`,
            'で marks each workplace. まいしゅう makes it a weekly habit. 映画を見に行く combines the stem 見 with に to give the purpose of going.']
        ])
      case 8:
        return pick([
          [`${name}さんは「${day}はいそがしい」と言っていました。だから、パーティーに来ないと思います。でも、まだわかりません。`,
            'What did the person actually say? What is the speaker guessing?',
            `${name} said they were busy on ${dayEn}. The speaker thinks they will miss the party, but is unsure.`,
            'と言っていました reports someone’s words. 来ないと思います is the speaker’s own prediction. まだわかりません keeps that prediction uncertain.'],
          [`私は${subject}で歌うのが好きです。でも、上手じゃないと思います。ここでビデオをとらないでください。`,
            'What does the speaker enjoy, how do they judge their ability and what do they ask?',
            `They enjoy singing in ${subject}, think they are not good at it and ask people not to film here.`,
            '歌うの treats singing as a noun phrase. 上手じゃない is the plain negative before と思います. とらないでください asks the listener to refrain.'],
          [`今、きょうしつにだれもいません。${name}さんはとしょかんにいると思います。そこに${subject}のじしょがありますから。`,
            'Who is in the classroom? Where might the person be and what is the reason?',
            `Nobody is in the classroom. The speaker thinks ${name} is at the library because there is a ${subject} dictionary there.`,
            'だれも plus a negative gives nobody. いると思います signals an inference. そこ refers back to the library.']
        ])
      case 9:
        return pick([
          [`きのう${name}さんからかりた本は${place}についての本です。しゃしんはもう見ましたが、まだぜんぶ読んでいません。こんばん読みます。`,
            'What is the book about? Who lent it? What has the speaker finished looking at?',
            `The book is about ${placeEn}. ${name} lent it. The speaker has seen the photos and still has some reading left.`,
            'The clause before 本 identifies the book. から names the lender. について means about. もう with past means already. まだ with 読んでいません means reading is incomplete.'],
          [`せんしゅう${place}で買った${item}は高くなかったです。母はそれを見て、「いいですね」と言いました。母のたんじょうびはあしたです。`,
            'Where and when did the speaker buy the item? What did their mother say, and when is her birthday?',
            `They bought the ${itemEn} in ${placeEn} last week. Their mother said it was nice. Her birthday is tomorrow.`,
            'せんしゅう…買った describes the item. それ refers to that purchase. と marks the direct quotation. The passage leaves the intended recipient unstated.'],
          [`${name}さんはきのうあたまがいたかったから、じゅぎょうに来ませんでした。私はもうしゅくだいをしましたが、${name}さんはまだしていません。`,
            'Why did one person miss class? Whose homework is complete?',
            `${name} had a headache. Only the speaker has finished the homework.`,
            'いたかった is a past adjective. から marks the cause. The topic switches after が, so まだしていません describes the absent student.']
        ])
      case 10:
        return pick([
          [`ふゆやすみに${place}に行くつもりです。バスより電車のほうがはやいですが、電車のほうが高いです。お金があまりありませんから、バスで行きます。`,
            'What is the destination? Which option is faster? Which will the speaker choose, and why?',
            `${placeEn}. The train is faster and more expensive. The speaker will take the bus because money is tight.`,
            'つもり expresses intention. より sets the baseline, and のほうが marks the train as faster. The final から clause explains the budget decision.'],
          [`${name}さんのクラスでは、なつとふゆとあきの中であきがいちばん人気があります。でも、${name}さんはあきよりふゆのほうが好きです。ふゆはスキーができますから。`,
            'Which season wins in the class? Which does the individual prefer, and why?',
            `Autumn is most popular among the three seasons. ${name} prefers winter to autumn because they can ski.`,
            'の中で sets the comparison group. いちばん indicates the top choice. あきよりふゆのほうが puts winter ahead of autumn for one person. スキーができます means can ski.'],
          [`きょねんより${subject}が上手になりました。毎日一時間勉強しています。来年は${place}で${subject}をおしえるつもりです。`,
            'What has changed, what is the daily routine and what is the plan for next year?',
            `The speaker has improved at ${subject}. They study an hour daily and plan to teach ${subject} in ${placeEn} next year.`,
            'きょねんより compares with last year. 上手になりました is a change in ability. 一時間 measures duration. おしえるつもり marks an intention.']
        ])
      case 11:
        return pick([
          [`${place}に行ったことがあります。前はおてらを見たり、しゃしんをとったりしました。今度は友だちとおいしいりょうりを食べたいです。`,
            'Has the speaker visited before? Name two past activities and one wish for next time.',
            `Yes, they have visited ${placeEn}, seen temples and taken photos. Next time they want to enjoy good food with friends.`,
            '行ったことがあります signals experience. The たり pair provides examples from the earlier visit. 今度は and たい shift to a future wish.'],
          [`${name}さんは${subject}の歌を歌ったことがありません。でも、よく${subject}の映画を見たり、おんがくを聞いたりします。来月はカラオケに行きたいと言っていました。`,
            'What has this person never tried? What do they often do? What did they say they wanted to do?',
            `${name} has never sung a song in ${subject}. They often watch films in ${subject} and listen to music. They said they want to go to karaoke next month.`,
            'ことがありません negates experience. たり lists sample activities. たいと言っていました reports a desire in the person’s own words.'],
          [`せんしゅうの${day}に、友だちと買いものをしたり、きっさてんで${drink}を飲んだりしました。本やノートを買いました。らいしゅうはうちで休みたいです。`,
            'When did they go out, what did they drink and buy, and what do they want next week?',
            `Last ${dayEn}. They had ${drinkEn} and bought books and notebooks, among other things. Next week they want to rest at home.`,
            'したり and 飲んだり give example actions. や lists examples of purchases. らいしゅう shifts the time frame, and たい expresses a wish.']
        ])
      case 12:
        return pick([
          [`${name}さんはきのう勉強しすぎたんです。今朝、あたまがいたいと言っていました。今日は休んだほうがいいですが、午後三時までにしゅくだいを出さないといけません。`,
            'What did the person overdo? How do they feel? Separate the advice from the obligation and give the deadline.',
            `${name} studied too much and has a headache. Rest is advisable. They must submit homework by 3 p.m.`,
            'すぎた reports excess and んです adds an explanation. 休んだほうがいい gives advice. までに marks the deadline. 出さないといけません is an obligation.'],
          [`あしたは雨がふるでしょう。雨の日は道があぶないので、じてんしゃで行かないほうがいいです。朝${time}時のバスにのりましょう。`,
            'What is the forecast? Why avoid cycling and what departure is suggested?',
            `Rain is likely. Wet roads are dangerous, so the speaker suggests taking the ${hour} a.m. bus.`,
            'でしょう expresses a prediction. ので gives the reason. 行かないほうがいい advises against cycling. ましょう suggests a joint action.'],
          [`こんしゅうはかぜをひいたので、${place}に行けません。いしゃは「よくねてください」と言いました。あしたは大学を休むつもりです。らいしゅうは元気になるでしょう。`,
            'Which plan fell through and why? Distinguish the doctor’s request, tomorrow’s intention and next week’s prediction.',
            `The speaker cannot visit ${placeEn} because of a cold. The doctor recommends plenty of sleep. They plan to miss university tomorrow and expect to recover next week.`,
            '行けません means cannot go. The quotation gives the doctor’s words. つもり marks a plan under the speaker’s control. でしょう expresses an expectation.']
        ])
      default:
        throw new RangeError('Choose a Genki I lesson from 1 to 12.')
    }
  }

  const [text, question, key, explanation] = scenario()
  const prompt = listening ? question : text + '\n\n' + question
  const notes = listening ? explanation + '\n\nTranscript\n' + text : explanation
  return [Number(lesson), prompt, key, notes, listening ? 'Listen and answer' : 'Read and answer', listening ? text : null]
}

function essayCard(topic = pick(['particles', 'study'])) {
  if (topic === 'particles') {
    const [context, example, point] = pick([
      ['the start time of a class', 'じゅぎょうは九時からですよ。 / じゅぎょうは九時からですね。', 'A student who has checked the timetable can update a classmate with よ. Two students recalling the schedule together can use ね to check agreement.'],
      ['the weather on a walk', '外はさむいですよ。 / 外はさむいですね。', 'A person coming inside can warn someone about to leave with よ. Two people walking together can invite a shared reaction with ね.'],
      ['the price of lunch', 'このみせはやすいですよ。 / このみせはやすいですね。', 'Someone recommending a restaurant to a newcomer might use よ. Two people looking at the same menu can acknowledge the price together with ね.'],
      ['a crowded station', 'えきはこんでいますよ。 / えきはこんでいますね。', 'A friend already at the station can alert an arriving traveller with よ. People facing the same crowd can share an observation with ね.']
    ])
    const angle = pick(['Explain what changes if you omit the particle.', 'Discuss how rising or falling pitch might affect the exchange.', 'Give a plausible response to each utterance.'])
    const prompt = 'Compare sentence-final よ and ね in a conversation about ' + context + '. Use a matched pair of Japanese examples. Explain what each person knows. ' + angle
    const model = example + '\n' + point + '\nBoth speakers describe the same situation. The ending changes how they position the listener.'
    const angleNote = angle.includes('omit') ? 'Without the particle the statement can sound more like a simple report. Context and delivery still matter.' :
      angle.includes('pitch') ? 'A rising ね can make a check more audible, while a falling ね can express shared appreciation. The contour works together with context.' :
      'A listener could acknowledge new information with そうですか and express agreement with そうですね.'
    const notes = angleNote + '\n\nPractice checklist · one point each\n1. Explain how よ presents information.\n2. Explain how ね invites alignment or confirmation.\n3. Use a matched pair with plausible speaker roles.\n4. Address the final question and qualify your interpretation.'
    return [0, prompt, model, notes, '12 min • Sentence-final particles', null]
  }
  const [feature, prediction, measure] = pick([
    ['sentence-final ね', 'Friends may use ね more when drawing on shared experience.', 'Count utterances ending in ね per 100 completed utterances. Code よね separately.'],
    ['polite predicate endings', 'Unfamiliar peers may use polite endings more often on first meeting.', 'Count です and ます forms, including inflections, as a proportion of all eligible final predicates. Exclude direct quotations.'],
    ['sentence-final よ', 'Friends may use よ more often when offering direct reminders.', 'Count utterances ending in よ per 100 completed utterances. Decide in advance how to treat よね.'],
    ['plain-form questions', 'Friends may ask more questions with plain predicates.', 'Divide plain-predicate questions by all questions with an overt final predicate. Exclude fragments and check intonation in the recording.']
  ])
  const task = pick(['plan a day trip','choose a restaurant','organise a study session','decide which film to watch'])
  const prompt = 'Design a small study of ' + feature + ' among Japanese-speaking friends and unfamiliar peers who ' + task + '. Include a prediction, sampling, coding, comparison and a limitation.'
  const model = prediction + '\nRecruit eight consenting students of similar age. Record each student doing the task once with a friend and once with an unfamiliar peer. Use five-minute sessions, comparable prompts and balanced task order.\n' + measure + '\nCompare each speaker’s two rates, then summarise the direction and spread of the differences.'
  const notes = 'Use participant codes, remove names and secure the recordings. Ask a second coder to classify a sample and discuss disagreements. If a speaker has no eligible examples, report that rate as unavailable. A small peer group and the presence of a recorder limit generalisation.\n\nPractice checklist · one point each\n1. State a testable prediction.\n2. Specify who participates, consent and one control.\n3. Define the feature, denominator and reliability check.\n4. Explain the comparison and one limitation.'
  return [0, prompt, model, notes, '12 min • Sociolinguistics', null]
}
