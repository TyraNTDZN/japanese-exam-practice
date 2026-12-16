const earlyLessons = [
  {
    id: 1,
    title: 'First meetings',
    goal: 'Introduce yourself, ask about a classmate and tell the time.',
    steps: [
      {
        title: 'Read hiragana in beats',
        teach: 'Start with the vowels あ い う え お (a, i, u, e, o). Add a consonant to get a row such as か き く け こ (ka, ki, ku, ke, ko). In these examples each kana takes one beat, including ん.',
        example: 'かお',
        translation: 'Face (ka-o, two beats).',
        checks: [
          { prompt: 'Read いけ (pond).', answer: 'ike', wrong: ['ika', 'aki'], why: 'い gives i and け gives ke. Keep the written order.' },
          { prompt: 'Which spelling has the three beats ki, n, ko (safe)?', answer: 'きんこ', wrong: ['きこ', 'けんこ'], why: 'き is ki, ん carries its own beat and こ is ko. Skipping ん loses a sound.' }
        ]
      },
      {
        title: 'Introduce yourself',
        teach: 'Use A は B です to identify A as B. The topic particle は is pronounced wa. Once the topic is clear, you can leave it out.',
        example: '私は学生です。',
        translation: 'I am a student.',
        checks: [
          { prompt: 'Tell someone your name is Yuki. Choose the polite statement.', answer: 'ゆきです。', wrong: ['ゆきですか。', 'ゆきは。'], why: 'です completes the introduction. か would turn it into a question.' },
          { prompt: 'Read the middle particle in 田中さんは先生です。', answer: 'wa', wrong: ['ha', 'ka'], why: 'Here は marks Tanaka as the topic. The same character is normally read ha inside a word.' }
        ]
      },
      {
        title: 'Connect nouns with の',
        teach: 'Put the describing noun before の and the main noun after it. The first noun can tell you a field of study or an affiliation. Start with the final noun when translating.',
        example: '山田さんは大学の先生です。',
        translation: 'Yamada is a university teacher.',
        checks: [
          { prompt: 'How do you say “a student of Japanese”?', answer: '日本語の学生', wrong: ['学生の日本語', '日本語は学生'], why: 'The person is a student, so 学生 goes last. 日本語 tells you what they study.' },
          { prompt: 'What does えいごの先生 mean?', answer: 'A teacher of English', wrong: ['A teacher’s English', 'A student of English'], why: '先生 is the main noun. えいごの specifies the subject taught.' }
        ]
      },
      {
        title: 'Ask about a person',
        teach: 'Add か after です to turn a statement into a yes-or-no question. For an open question, put the question word where the answer would go. 何 before ですか is read なん.',
        example: '田中さんは一年生ですか。',
        translation: 'Is Tanaka a first-year student?',
        checks: [
          { prompt: 'Ask “What is your major?” せんこう means major.', answer: 'せんこうは何ですか。', wrong: ['せんこうは日本語ですか。', 'せんこうは日本語です。'], why: '何 leaves the field open. 日本語ですか asks the listener to confirm one particular field.' },
          { prompt: 'A classmate confirms that Tanaka is a teacher with はい、先生です。 Which question fits?', answer: '先生ですか。', wrong: ['何年生ですか。', 'お名前は何ですか。'], why: 'はい confirms a yes-or-no question. The other questions ask for a school year or a name.' }
        ]
      },
      {
        title: 'Ask and tell the time',
        teach: 'Put 時 (じ) after the hour and 半 (はん) after 時 for half past. The hours four, seven and nine are よじ, しちじ and くじ. 何時 (なんじ) asks for the time.',
        example: '今、九時半です。',
        translation: 'It is 9:30 now.',
        checks: [
          { prompt: 'Ask for the current time.', answer: '今、何時ですか。', wrong: ['今、なんさいですか。', '今、何年生ですか。'], why: '何時 asks for the hour. なんさい asks about age and 何年生 asks about school year.' },
          { prompt: 'Your watch shows 7:30. Read the time aloud.', answer: 'しちじはん', wrong: ['しちじ', 'よじはん'], why: '七時 is しちじ. Add はん after the hour for thirty minutes past.' }
        ]
      }
    ]
  },
  {
    id: 2,
    title: 'At the shops',
    goal: 'Point out an item, confirm ownership and ask its price.',
    steps: [
      {
        title: 'Decode katakana',
        teach: 'Katakana and hiragana can represent the same sounds. Loanwords often use katakana. The bar ー lengthens the previous vowel by one beat, while a small ッ adds a pause before the next consonant.',
        example: 'ケーキ',
        translation: 'Cake (kēki, three beats).',
        checks: [
          { prompt: 'Choose the katakana for ねこ.', answer: 'ネコ', wrong: ['ヌコ', 'ネカ'], why: 'ね maps to ネ and こ maps to コ. Changing script preserves the sounds.' },
          { prompt: 'Which word has a doubled p sound, as in kappu (cup)?', answer: 'カップ', wrong: ['カープ', 'カプ'], why: 'Small ッ creates a beat of closure before プ. The bar in カープ lengthens the a instead.' }
        ]
      },
      {
        title: 'Point to a thing',
        teach: 'Use これ near you, それ near the listener and あれ far from both of you. They stand alone. Before a noun use この, その or あの. Ask “which?” with どれ alone or どの before a noun.',
        example: 'この本は私のです。',
        translation: 'This book is mine.',
        checks: [
          { prompt: 'Point to the watch beside your listener. Complete ＿＿とけいです。', answer: 'その', wrong: ['それ', 'あの'], why: 'とけい follows, so choose a form ending in の. The そ series points near your listener.' },
          { prompt: 'You both see an object far across the room. Ask “What is that?”', answer: 'あれは何ですか。', wrong: ['これは何ですか。', 'あのは何ですか。'], why: 'The object is far from both of you and no noun follows. あれ works alone.' }
        ]
      },
      {
        title: 'Find a place',
        teach: 'For a location use ここ near you, そこ near the listener or あそこ farther away. To locate something, name it as the topic and ask どこですか. どれ asks which item to choose.',
        example: 'としょかんはあそこです。',
        translation: 'The library is over there.',
        checks: [
          { prompt: 'Ask where the restroom is. トイレは＿＿ですか。', answer: 'どこ', wrong: ['どれ', 'だれ'], why: 'The missing piece is a place. どこ asks where, while だれ asks who.' },
          { prompt: 'You are standing at the destination. Say “It’s right here.”', answer: 'ここです。', wrong: ['そこです。', 'あそこです。'], why: 'The place is at your own position, so use the こ series for a nearby location.' }
        ]
      },
      {
        title: 'Check the owner',
        teach: 'Put だれの before a noun to ask whose it is. When both people know the item, the owner plus の can stand alone. Negate a noun statement politely with じゃありません or じゃないです.',
        example: 'このとけいはあにのです。',
        translation: 'This watch is my older brother’s.',
        checks: [
          { prompt: 'Ask “Whose bag is this?” これは＿＿かばんですか。', answer: 'だれの', wrong: ['どこの', 'だれ'], why: 'だれ asks who. Adding の before かばん makes the question about ownership.' },
          { prompt: 'A friend asks if the pen is yours. Politely deny ownership.', answer: '私のじゃありません。', wrong: ['私のです。', '私じゃありません。'], why: '私の means mine. Keep の and replace です with a polite negative to deny ownership.' }
        ]
      },
      {
        title: 'Prices and additions',
        teach: 'For a price say the item followed by はいくらですか. Amounts in yen end in 円 (えん). To add a second item with the same price, put も in place of its topic particle は.',
        example: 'このペンは百円です。あのペンも百円です。',
        translation: 'This pen costs 100 yen. That pen does too.',
        checks: [
          { prompt: 'Ask the price of a notebook in your hand. このノートは＿＿ですか。', answer: 'いくら', wrong: ['何時', 'だれ'], why: 'いくら asks for a monetary amount. The answer can be a number followed by 円です.' },
          { prompt: 'Yuki is a student. Say Ken is also a student.', answer: 'けんさんも学生です。', wrong: ['けんさんの学生です。', 'けんさんは学生じゃありません。'], why: 'も attaches to the second person who shares the same role. けんさんの学生 would mean “Ken’s student”.' }
        ]
      },
      {
        title: 'Invite agreement or share news',
        teach: 'Sentence-final ね can invite agreement or check a shared impression. よ often draws attention to information the listener may need. Choose the ending by thinking about what each person already knows.',
        example: 'いいとけいですね。',
        translation: 'That’s a nice watch, isn’t it?',
        checks: [
          { prompt: 'You both see the price and want agreement. 高いです＿＿。', answer: 'ね', wrong: ['よ', 'の'], why: 'ね invites the other person to share your reaction to an expensive price.' },
          { prompt: 'A visitor has missed the sign. Point out the exit as new information. 出口はあそこです＿＿。', answer: 'よ', wrong: ['ね', 'か'], why: 'よ draws attention to the location. か would ask the visitor a question.' }
        ]
      }
    ]
  },
  {
    id: 3,
    title: 'Everyday plans',
    goal: 'Describe a routine and invite someone to join an activity.',
    steps: [
      {
        title: 'Build the polite verb',
        teach: 'For a ru-verb such as 食べる, drop る to get the stem. For a u-verb, move the last sound to the i-row, as in 書く → 書き. Add ます for polite nonpast or ません for its negative. Learn する → します and 来る → 来ます (きます) separately.',
        example: '毎日、本を読みます。',
        translation: 'I read a book every day.',
        checks: [
          { prompt: 'Make 見る (to watch, ru-verb) polite and negative.', answer: '見ません', wrong: ['見ます', '見るません'], why: 'Remove る from 見る before attaching ません. 見ます is affirmative.' },
          { prompt: 'Choose the polite nonpast of 話す (to speak).', answer: '話します', wrong: ['話すます', '話ます'], why: 'The u-verb ending す changes to し in the stem, giving 話し + ます.' }
        ]
      },
      {
        title: 'Place the action and object',
        teach: 'A common neutral order is subject, object, verb. Use が for the subject or は to make someone the topic, and を for the direct object. Put で after the place where an action happens. Japanese often leaves an obvious subject out.',
        example: 'ゆきさんが家で映画を見ます。',
        translation: 'Yuki watches a film at home.',
        checks: [
          { prompt: 'Say “I drink tea at the café.” きっさてん＿＿おちゃを飲みます。', answer: 'で', wrong: ['を', 'の'], why: 'The café is where drinking happens. おちゃ already carries the object marker を.' },
          { prompt: 'Build “Ken reads the newspaper” in neutral subject–object–verb order.', answer: 'けんさんが新聞を読みます。', wrong: ['新聞がけんさんを読みます。', 'けんさんが読みます新聞を。'], why: 'The reader takes が, the newspaper takes を and 読みます closes the neutral sentence.' }
        ]
      },
      {
        title: 'Time and destination',
        teach: 'A specific clock time usually takes に. A destination before 行きます or 来ます can take に or へ, pronounced e. Relative time words such as 今日 and 明日 usually stand alone.',
        example: '朝七時に学校に行きます。',
        translation: 'I go to school at seven in the morning.',
        checks: [
          { prompt: 'Complete “I go to Kyoto tomorrow.” 明日、きょうと＿＿行きます。', answer: 'へ', wrong: ['で', 'の'], why: 'へ marks the direction of travel. きょうとに行きます is also possible. 明日 needs no time marker here.' },
          { prompt: 'Say “I get up at six.” 六時＿＿起きます。', answer: 'に', wrong: ['を', 'へ'], why: '六時 is a precise time. に tells you when the action takes place.' }
        ]
      },
      {
        title: 'How often?',
        teach: 'Place よく (often) or 時々 (sometimes) before the activity. For the basic patterns “rarely” and “never”, use あまり and ぜんぜん with negative endings. 毎日 means every day and usually takes no に.',
        example: '時々、おんがくを聞きます。',
        translation: 'I sometimes listen to music.',
        checks: [
          { prompt: 'Which sentence means “I rarely eat meat”?', answer: 'あまりにくを食べません。', wrong: ['よくにくを食べます。', 'ぜんぜんにくを食べません。'], why: 'あまり with ません means infrequently. ぜんぜん with ません rules out the activity altogether.' },
          { prompt: 'Complete “I never watch TV.” ＿＿テレビを見ません。', answer: 'ぜんぜん', wrong: ['時々', 'あまり'], why: 'ぜんぜん plus the negative 見ません gives never. あまり with a negative would mean rarely.' }
        ]
      },
      {
        title: 'Make an invitation',
        teach: 'Attach ませんか to the verb stem to invite someone politely. いっしょに means together and makes the invitation clear. Without か, ません makes a negative statement.',
        example: 'いっしょにひるごはんを食べませんか。',
        translation: 'Would you like to have lunch together?',
        checks: [
          { prompt: 'Invite a classmate to study with you. いっしょに勉強＿＿。', answer: 'しませんか', wrong: ['しません', 'します'], why: '勉強する uses し as its stem. The negative question offers the listener a choice.' },
          { prompt: 'What is the speaker doing here? 土曜日にいっしょに映画を見ませんか。', answer: 'Invite someone to watch a film on Saturday', wrong: ['Decline a film invitation', 'Report a regular Saturday activity'], why: 'いっしょに and the ending ませんか together signal a suggestion directed at the listener.' }
        ]
      }
    ]
  },
  {
    id: 4,
    title: 'Places and past events',
    goal: 'Locate people and objects, then recount where you went and for how long.',
    steps: [
      {
        title: 'Say what is there',
        teach: 'Use います for people and animals, and あります for objects and plants. To introduce something, put に after the place and が after what exists. To locate a known person or thing, make it the topic with は.',
        example: 'こうえんにいぬがいます。',
        translation: 'There is a dog in the park.',
        checks: [
          { prompt: 'A book is on the desk. つくえの上に本が＿＿。', answer: 'あります', wrong: ['います', '行きます'], why: 'A book is an object. Use あります to say it is present.' },
          { prompt: 'Say “The teacher is in the classroom.” 先生はきょうしつ＿＿います。', answer: 'に', wrong: ['で', 'を'], why: 'に marks where the teacher is. You would use で to describe where the teacher performs an activity.' }
        ]
      },
      {
        title: 'Give a relative position',
        teach: 'Start with a reference point, add の and finish with the position. 上 means on or above, 下 means under, 前 means in front and となり means next door or next to. Attach に after the whole location for existence.',
        example: 'ぎんこうはえきのとなりにあります。',
        translation: 'The bank is next to the station.',
        checks: [
          { prompt: 'Put the cat under the chair. ねこはいすの＿＿にいます。', answer: '下', wrong: ['上', '前'], why: 'いす is the reference point. 下 gives the space beneath it.' },
          { prompt: 'Which phrase means “in front of the school”?', answer: '学校の前', wrong: ['学校の中', '学校の右'], why: '前 identifies the front. 中 is inside and 右 is to the right.' }
        ]
      },
      {
        title: 'Report a past action',
        teach: 'Replace ます with ました for a completed action. The polite past negative ends in ませんでした. A word like きのう supplies the time but the verb still needs the past ending.',
        example: 'きのう、手紙を書きました。',
        translation: 'I wrote a letter yesterday.',
        checks: [
          { prompt: 'Complete “I didn’t drink coffee yesterday.” きのう、コーヒーを＿＿。', answer: '飲みませんでした', wrong: ['飲みません', '飲みました'], why: 'Keep the stem 飲み and add ませんでした to express both past and negative.' },
          { prompt: 'What happened? せんしゅう、きょうとに行きました。', answer: 'The speaker went to Kyoto last week', wrong: ['The speaker will go next week', 'The speaker stayed away from Kyoto last week'], why: 'せんしゅう means last week and 行きました is the affirmative past of 行きます.' }
        ]
      },
      {
        title: 'Describe a past identity',
        teach: 'A noun uses でした for polite past. For “was not”, use じゃなかったです or じゃありませんでした. These endings attach directly to the noun.',
        example: '父は先生でした。',
        translation: 'My father was a teacher.',
        checks: [
          { prompt: 'Say “Last year I was a student.” きょねん、学生＿＿。', answer: 'でした', wrong: ['ました', 'じゃなかったです'], why: '学生 is a noun. でした makes an affirmative statement about the past.' },
          { prompt: 'Which sentence says “Yesterday wasn’t Sunday”?', answer: 'きのうは日曜日じゃなかったです。', wrong: ['きのうは日曜日でした。', 'きのうは日曜日じゃありません。'], why: 'じゃなかったです makes the day both negative and past. じゃありません is nonpast.' }
        ]
      },
      {
        title: 'Companions and duration',
        teach: 'Mark a companion with と and optionally add いっしょに. A duration such as 二時間 (two hours) usually needs no particle. 二時に places an event at two o’clock.',
        example: '友だちと一時間勉強しました。',
        translation: 'I studied with a friend for an hour.',
        checks: [
          { prompt: 'Say “I went to the park with my older sister.” あね＿＿こうえんに行きました。', answer: 'と', wrong: ['へ', 'で'], why: 'あね is the person accompanying you. と marks that role. The destination already takes に.' },
          { prompt: 'You waited for three hours. Complete ＿＿まちました。', answer: '三時間', wrong: ['三時に', '三時半に'], why: '時間 measures elapsed hours. 三時に means at three and 三時半に means at half past three.' }
        ]
      }
    ]
  },
  {
    id: 5,
    title: 'Descriptions and preferences',
    goal: 'Describe a trip, ask what someone likes and suggest an activity.',
    steps: [
      {
        title: 'Recognise adjective classes',
        teach: 'Before a noun, keep the final い of an い-adjective. For a な-adjective, add な before the noun and drop it before です. Learn the class with the word because きれい ends in い but takes な.',
        example: 'きれいなうみと白いすな',
        translation: 'A beautiful sea and white sand.',
        checks: [
          { prompt: 'Choose “a quiet room”.', answer: 'しずかなへや', wrong: ['しずかへや', 'しずかいへや'], why: 'しずか belongs to the な class, so it needs な directly before へや.' },
          { prompt: 'Choose “an interesting book”.', answer: 'おもしろい本', wrong: ['おもしろな本', 'おもしろいな本'], why: 'おもしろい is an い-adjective. Its dictionary form can modify 本 directly.' }
        ]
      },
      {
        title: 'Change an い-adjective',
        teach: 'Drop the final い and add かった for past, くない for negative or くなかった for past negative. Add です to be polite. The irregular いい uses よ as its base, giving よかった and よくない.',
        example: 'きのうはあつくなかったです。',
        translation: 'It was not hot yesterday.',
        checks: [
          { prompt: 'The ticket was expensive. きっぷは＿＿です。 Use 高い.', answer: '高かった', wrong: ['高いでした', '高くなかった'], why: 'For an affirmative past, replace い with かった. The adjective carries the tense before です.' },
          { prompt: 'Choose “It wasn’t good.”', answer: 'よくなかったです。', wrong: ['よくないです。', 'よかったです。'], why: 'Start from よ and add くなかった for past negative. よくない is nonpast and よかった is affirmative.' },
          { prompt: 'Say yesterday was not cold. きのうは＿＿です。', answer: 'さむくなかった', wrong: ['さむかった', 'さむくない'], why: 'さむい loses its final い. The rest of the ending gives both a negative meaning and past tense.' }
        ]
      },
      {
        title: 'Change a な-adjective',
        teach: 'At the end of a sentence a な-adjective follows the same tense pattern as a noun. Use でした for “was” and じゃなかったです for the conversational polite “was not”. Keep な for the position before a noun.',
        example: 'ホテルはべんりでした。',
        translation: 'The hotel was convenient.',
        checks: [
          { prompt: 'Choose the conversational polite “The town wasn’t quiet.”', answer: '町はしずかじゃなかったです。', wrong: ['町はしずかでした。', '町はしずかくなかったです。'], why: 'しずか takes the noun-style negative past. くなかった attaches to an い-adjective stem.' },
          { prompt: 'Say “The park was pretty.” こうえんは＿＿。', answer: 'きれいでした', wrong: ['きれかったです', 'きれいなでした'], why: 'きれい stays intact. Use でした directly to mark past tense.' }
        ]
      },
      {
        title: 'Express preferences',
        teach: 'Put the person before は and the liked or disliked thing before が. 好き and きらい are な-adjectives. Ask about a kind of thing with どんな followed by a noun.',
        example: '私は日本のおんがくが好きです。',
        translation: 'I like Japanese music.',
        checks: [
          { prompt: 'Ask “What kind of films do you like?” ＿＿映画が好きですか。', answer: 'どんな', wrong: ['どこ', 'だれの'], why: 'どんな asks for a description or category. だれの would ask whose films.' },
          { prompt: 'Say “Ken dislikes fish.” けんさんはさかな＿＿きらいです。', answer: 'が', wrong: ['を', 'に'], why: 'さかな is the thing disliked. The basic きらい pattern marks it with が, just like 好き.' },
          { prompt: 'Choose “a song I like”.', answer: '好きな歌', wrong: ['好きい歌', '好きの歌'], why: 'Before 歌 the adjective 好き needs な. The person who likes the song is clear from context.' }
        ]
      },
      {
        title: 'Make a shared plan',
        teach: 'Attach ましょう to a verb stem to say “let’s”. Add か to suggest a possibility or offer help. A ませんか invitation leaves the decision more explicitly open to the listener.',
        example: 'いっしょにうみに行きましょう。',
        translation: 'Let’s go to the sea together.',
        checks: [
          { prompt: 'Suggest “Let’s take a photo.” しゃしんを＿＿。', answer: 'とりましょう', wrong: ['とりました', 'とりません'], why: 'Use the stem とり plus ましょう for a shared action. ました would report an event in the past.' },
          { prompt: 'You agree to an invitation to have lunch. Which reply means “Yes, let’s eat”?', answer: 'はい、食べましょう。', wrong: ['はい、食べました。', 'はい、食べません。'], why: 'ましょう confirms a joint plan. 食べる loses its final る before this ending.' }
        ]
      }
    ]
  }
]
