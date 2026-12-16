const examLessons = [
  {
    id: 13,
    title: 'Word classes',
    goal: 'Classify a word by how it behaves in a sentence and explain what it contributes.',
    steps: [
      {
        title: 'Nouns and verbs',
        teach: 'A noun names something and can take particles such as が or を. A verb expresses an action or state and changes form for tense or negation. Some nouns combine with する to form a verb, so look at the whole expression.',
        example: 'いもうとはおんがくが好きです。毎日、歌をれんしゅうします。',
        translation: 'My younger sister likes music. She practises singing every day.',
        checks: [
          {
            prompt: 'In えきで【友だち】に会いました, what class is the marked word?',
            answer: 'Noun',
            wrong: ['Verb', 'Particle'],
            why: '友だち names the friend. The separate particle に marks the person you met, and 会いました carries the past tense.'
          },
          {
            prompt: 'Which expression means “did not study” in polite Japanese?',
            answer: '勉強しませんでした',
            wrong: ['勉強じゃなかったです', '勉強しました'],
            why: '勉強する means “to study”. Its polite negative past ends in しませんでした. The form じゃなかったです gives the negative past of a noun predicate.'
          }
        ]
      },
      {
        title: 'Two adjective patterns',
        teach: 'An い-adjective goes directly before a noun. A な-adjective needs な there, but drops it before です. Check the past form when a word like きれい ends in the sound i.',
        example: '古い家です。でも、中はきれいでした。',
        translation: 'It is an old house. But the inside was clean.',
        checks: [
          {
            prompt: 'Complete “a quiet library”. しずか＿としょかん',
            answer: 'な',
            wrong: ['い', 'の'],
            why: 'しずか is a な-adjective. Use しずかなとしょかん before a noun and としょかんはしずかです as a statement.'
          },
          {
            prompt: 'Which pair correctly describes a town that was beautiful and a meal that was expensive?',
            answer: 'きれいでした / 高かったです',
            wrong: ['きれかったです / 高いでした', 'きれいなでした / 高かったです'],
            why: 'きれい takes the past ending でした. 高い changes its final い to かった before です.'
          }
        ]
      },
      {
        title: 'What does the word modify?',
        teach: 'この, その and あの point to a following noun. An adverb gives information such as frequency or degree about an action or description. A particle attaches to a phrase to show its role.',
        example: 'あのみせでよくパンを買います。',
        translation: 'I often buy bread at that shop over there.',
        checks: [
          {
            prompt: 'Which word in この映画はとても長いです tells you the degree of 長い?',
            answer: 'とても',
            wrong: ['この', 'は'],
            why: 'とても means “very” and modifies 長い. この selects the film and は marks it as the topic.'
          },
          {
            prompt: 'Classify 【その】 in 【その】かばんはだれのですか。',
            answer: 'Demonstrative determiner',
            wrong: ['Adverb', 'Particle'],
            why: 'その points to the following noun かばん. If the noun is already clear, それ can stand on its own.'
          },
          {
            prompt: 'In バス【で】帰りました, which role does the marked word have?',
            answer: 'Particle marking how someone travelled',
            wrong: ['Verb describing movement', 'Adverb giving frequency'],
            why: 'で follows バス and marks the means of travel. 帰りました expresses the action of returning.'
          }
        ]
      },
      {
        title: 'Connecting and responding',
        teach: 'A conjunction links ideas. でも introduces a contrast, while だから introduces a result. An interjection such as あっ can stand alone as a reaction.',
        example: 'あっ、もう八時です。だから、いそぎましょう。',
        translation: 'Oh, it is already eight. So let’s hurry.',
        checks: [
          {
            prompt: 'Which connector expresses “but” here? 行きたいです。＿、時間がありません。',
            answer: 'でも',
            wrong: ['そして', 'だから'],
            why: 'Wanting to go conflicts with having no time. でも marks that contrast, while そして adds information or continues a sequence.'
          },
          {
            prompt: 'A friend asks if you are ready. What class is 【はい】 in 【はい】、だいじょうぶです。',
            answer: 'Interjection',
            wrong: ['Conjunction', 'Adjective'],
            why: 'はい can be the entire reply. だいじょうぶです supplies the description that follows the response.'
          }
        ]
      },
      {
        title: 'Ideophones in context',
        teach: 'An ideophone evokes a sound, movement, texture or feeling. Japanese uses sound imitations such as わんわん and vivid descriptions such as ふわふわ. Many ideophones work adverbially, so distinguish the kind of expression from its job in a sentence.',
        example: 'いぬがわんわんないています。けはふわふわです。',
        translation: 'The dog is barking. Its fur is fluffy.',
        checks: [
          {
            prompt: 'The stars sparkle. Which expression fits ほしが＿ひかっています。',
            answer: 'きらきら',
            wrong: ['ざあざあ', 'ぐっすり'],
            why: 'きらきら depicts a flickering shine. ざあざあ suggests heavy rain and ぐっすり describes deep sleep.'
          },
          {
            prompt: 'Before a test, しけんの前にむねがどきどきしました describes what?',
            answer: 'A pounding heart',
            wrong: ['A person smiling', 'A person dozing off'],
            why: 'どきどき evokes a heartbeat. Combine it with する to express feeling nervous or excited, then change する to しました for polite past.'
          },
          {
            prompt: 'How does にこにこ work in こどもがにこにこわらっています。',
            answer: 'An ideophone describing how the child smiles',
            wrong: ['An adjective naming the child’s age', 'A conjunction linking two actions'],
            why: 'にこにこ gives a vivid picture of a smile. It modifies わらっています, so its function here is adverbial.'
          }
        ]
      }
    ]
  },
  {
    id: 14,
    title: 'Particles and word order',
    goal: 'Build a neutral Japanese sentence and explain the role of each phrase, including any omitted subject.',
    steps: [
      {
        title: 'Find the predicate first',
        teach: 'Read the final predicate to find the action and tense. With a transitive verb, が can mark who acts and を marks the direct object. Practise subject–object–verb order first, keeping the particles attached when a phrase moves.',
        example: '父が新聞を読みました。',
        translation: 'My father read the newspaper.',
        checks: [
          {
            prompt: 'Which sentence says “The teacher wrote a letter” in neutral subject–object–verb order?',
            answer: '先生が手紙を書きました。',
            wrong: ['手紙が先生を書きました。', '先生を手紙が書きました。'],
            why: '先生が identifies the writer, 手紙を marks what was written and 書きました gives the action in the past.'
          },
          {
            prompt: 'In その本をだれが買いましたか, which phrase asks for the subject?',
            answer: 'だれが',
            wrong: ['その本を', '買いましたか'],
            why: 'The object comes first here. が marks the unknown buyer, so the question asks who bought that book.'
          }
        ]
      },
      {
        title: 'Topics and omitted subjects',
        teach: 'は sets up what the speaker is talking about. が can identify the subject when the question is who acted. If the people already know who acted, Japanese often leaves that person unspoken.',
        example: 'もうひるごはんを食べましたか。はい、食べました。',
        translation: 'Have you had lunch yet? Yes, I have.',
        checks: [
          {
            prompt: 'A asks B, “きのう、何をしましたか。” B replies, “映画を見ました。” In this exchange, who watched a film?',
            answer: 'B, the person replying',
            wrong: ['A, the person asking', 'A friend named in the reply'],
            why: 'The question asks about B’s day. The reply can omit 私は because the conversation supplies that information.'
          },
          {
            prompt: 'Answer だれが来ましたか by identifying the visitor for the first time. 田中さん＿来ました。',
            answer: 'が',
            wrong: ['を', 'で'],
            why: 'The question asks for the unknown subject. Replace だれ with the visitor’s name and retain が.'
          },
          {
            prompt: 'In 私はめが大きいです, which phrase sets the topic?',
            answer: '私は',
            wrong: ['めが', '大きいです'],
            why: '私は means “as for me”. めが identifies the feature described by 大きい. This pattern expresses “I have big eyes”.'
          }
        ]
      },
      {
        title: 'Location, destination and means',
        teach: 'Use に for where someone or something exists with いる or ある. A place followed by で gives the setting of an action. With a travel verb, で can mark transport and に or へ can mark the destination.',
        example: 'バスで学校へ行って、としょかんで勉強しました。',
        translation: 'I went to school by bus and studied at the library.',
        checks: [
          {
            prompt: 'A cat is in the garden. にわ＿ねこがいます。',
            answer: 'に',
            wrong: ['で', 'を'],
            why: 'います tells you where the cat is. The location of existence takes に.'
          },
          {
            prompt: 'Choose the pair for “I study at home and go to university by train.” 家＿勉強して、電車＿大学に行きます。',
            answer: 'で / で',
            wrong: ['に / で', 'で / を'],
            why: 'The first で gives the setting for studying. The second で tells you how the speaker travels.'
          }
        ]
      },
      {
        title: 'Time and limits',
        teach: 'Put に after a specific clock time. Relative expressions such as 今日 and 明日 usually stand alone. から gives a starting point and まで gives an endpoint in time or space.',
        example: '明日、九時から十二時まで働きます。',
        translation: 'Tomorrow I will work from nine until twelve.',
        checks: [
          {
            prompt: 'Complete the ordinary time expression for “I get up at seven.” 七時＿起きます。',
            answer: 'に',
            wrong: ['を', 'の'],
            why: '七時 gives the clock time of the event. In 明日七時に起きます, に goes with 七時.'
          },
          {
            prompt: 'Which sentence describes walking from the park all the way to school?',
            answer: 'こうえんから学校まであるきます。',
            wrong: ['学校からこうえんまであるきます。', 'こうえんと学校であるきます。'],
            why: 'The place before から is the departure point. The place before まで marks the limit of the walk.'
          }
        ]
      },
      {
        title: 'Linking nouns',
        teach: 'Put the owner before の and the item after it. Between nouns, と lists the full set in context and や gives examples. Use も to include another person or item, often in the slot occupied by は or が.',
        example: 'あにのかばんに本やノートがあります。',
        translation: 'My older brother’s bag contains things like books and notebooks.',
        checks: [
          {
            prompt: 'You bought just two things, apples and bread. Which connector makes a complete list? りんご＿パンを買いました。',
            answer: 'と',
            wrong: ['や', 'の'],
            why: 'と lists the two purchases as a set. や would present them as examples of what you bought.'
          },
          {
            prompt: 'Your sister is going. Say “I’m going too.” 私＿行きます。',
            answer: 'も',
            wrong: ['の', 'を'],
            why: 'も adds you to the people who are going. It takes the place of は here.'
          },
          {
            prompt: 'Which phrase means “the student’s dictionary”?',
            answer: '学生のじしょ',
            wrong: ['じしょの学生', '学生とじしょ'],
            why: 'The noun after の is the main item. 学生 tells you who owns the dictionary.'
          }
        ]
      },
      {
        title: 'Read past the particle',
        teach: 'The same particle can do different jobs. A person followed by と can be a companion, while と before 言う or 思う marks what was said or thought. After a clause, から can introduce the reason for what follows.',
        example: '友だちと帰りました。友だちは「また明日」と言いました。',
        translation: 'I went home with my friend. My friend said, “See you tomorrow.”',
        checks: [
          {
            prompt: 'What does と mark in あの映画はおもしろいと思います。',
            answer: 'The content of a thought',
            wrong: ['A companion', 'A complete list of nouns'],
            why: '思います means “I think”. The plain clause before と tells you what the speaker thinks.'
          },
          {
            prompt: 'In 雨がふっていますから、出かけません, what does から mark?',
            answer: 'The reason for staying in',
            wrong: ['The time the rain began', 'The place of departure'],
            why: 'から follows the clause “it is raining”. The rain explains why the speaker will stay in.'
          }
        ]
      }
    ]
  },
  {
    id: 15,
    title: 'Essay workshop',
    goal: 'Outline a particle analysis and a small study with a testable prediction, a fair comparison and a limitation.',
    steps: [
      {
        title: 'What does the listener know?',
        teach: 'For the particle essay, start with who knows what. Add よ to draw attention to information, for instance when giving a reminder. Use ね to invite agreement, check a belief or share a reaction. The relationship and tone help determine the effect.',
        example: 'いい天気ですね。そうですね。',
        translation: 'Lovely weather, isn’t it? Yes, it is.',
        checks: [
          {
            prompt: 'You have just read a cancellation notice. Your friend is about to leave for class. Which ending most directly alerts them? 今日はじゅぎょうがありません＿。',
            answer: 'よ',
            wrong: ['か', 'を'],
            why: 'You have information your friend may need. よ presents it as an update. か would turn the statement into a question.'
          },
          {
            prompt: 'Two friends look at the same flowers. What is the likely purpose of きれいですね。',
            answer: 'Inviting a shared reaction',
            wrong: ['Asking where the flowers are', 'Quoting the other person’s words'],
            why: 'Both can see the flowers. ね invites the listener to share the judgement that they are beautiful.'
          }
        ]
      },
      {
        title: 'Build a matched pair',
        teach: 'Keep the speaker’s factual claim and politeness level constant and change only the ending. Give a short setting for each version, then explain the listener’s likely response. A rising ね can make a check more audible, while a falling ね can convey agreement.',
        example: 'このみせは六時にしまりますよ。／このみせは六時にしまりますね。',
        translation: 'This shop closes at six, just so you know. / This shop closes at six, right?',
        checks: [
          {
            prompt: 'Which pair isolates the effect of replacing よ with ね?',
            answer: '明日は休みですよ。／明日は休みですね。',
            wrong: ['明日は休みですよ。／今日は休みですね。', '明日は休みですよ。／明日は休みだったね。'],
            why: 'The pair beginning with 明日は休みです in both versions keeps the same day, tense and polite form. Changing those as well would give you other reasons for the difference in meaning.'
          },
          {
            prompt: 'A student uncertain about a schedule says テストは金曜日ですね with rising pitch. Which claim is best supported?',
            answer: 'The student may be checking the date.',
            wrong: ['ね always demands an answer.', 'Rising pitch changes the tense.'],
            why: 'The student’s uncertainty and the rising pitch support a confirmation reading. Explain how those clues work together.'
          }
        ]
      },
      {
        title: 'Explain a conversational effect',
        teach: 'Build a paragraph around a claim, a short exchange and an explanation. Say how the reply supports your reading. Then consider a different ending or the effect of leaving the final particle out.',
        example: '明日はさむいですよ。じゃあ、コートをきます。',
        translation: 'It will be cold tomorrow. In that case, I’ll wear a coat.',
        checks: [
          {
            prompt: 'A says バスが来ましたよ。 B says あっ、ありがとうございます。 Which observation links the reply to よ?',
            answer: 'B’s reaction and thanks support an alert reading.',
            wrong: ['The reply proves A is older than B.', 'B is asking A to confirm a timetable.'],
            why: 'あっ sounds like noticing something and the thanks acknowledge the alert. The exchange gives no clear evidence about age or status.'
          },
          {
            prompt: 'Compare 外はあついですね with 外はあついです. What changes if ね is removed?',
            answer: 'The invitation to agree becomes less explicit.',
            wrong: ['The claim changes from hot to cold.', 'The sentence becomes plain form.'],
            why: 'Both sentences say it is hot outside and both retain です. The final particle changes the stance toward the listener.'
          }
        ]
      },
      {
        title: 'Plan a fair comparison',
        teach: 'For the mini study, name a speech feature and predict how often it will occur in two conditions. Record consenting speakers doing comparable tasks with a friend and an unfamiliar peer. Vary which condition comes first, use participant codes and remove identifying details.',
        example: 'どこで食べますか。／どこで食べる？',
        translation: 'Where shall we eat? The first question is polite and the second is casual.',
        checks: [
          {
            prompt: 'Which prediction can you test using recorded conversations about planning a trip?',
            answer: 'Speakers will use a higher proportion of polite endings with unfamiliar peers.',
            wrong: ['Polite Japanese sounds better.', 'Friendship is important in every language.'],
            why: 'This predicts a direction, names a feature you can count and specifies the comparison group.'
          },
          {
            prompt: 'Which design helps separate familiarity from the topic of conversation?',
            answer: 'Have each speaker plan a similar outing with each partner.',
            wrong: ['Discuss hobbies with friends and exams with strangers.', 'Record only the conversations with friends.'],
            why: 'Keeping the task similar reduces a competing explanation. Balance which partner comes first to reduce practice effects.'
          }
        ]
      },
      {
        title: 'Define what counts',
        teach: 'Write a coding rule before counting. For example, count standalone final ね per 100 completed utterances and keep よね in its own category. Ask a second person to classify a sample independently and resolve disagreements.',
        example: '今日はしずかですね。／今日はしずかですよね。',
        translation: 'It is quiet today, isn’t it? / It is quiet today, right?',
        checks: [
          {
            prompt: 'Under that coding rule, which utterance adds one to the standalone final ね count?',
            answer: 'いい天気ですね。',
            wrong: ['高いですよね。', 'ねえ、行きますか。'],
            why: 'いい天気ですね ends with standalone ね. 高いですよね ends in よね, while ねえ at the start of a question calls for attention.'
          },
          {
            prompt: 'A speaker uses final ね in 6 of 40 completed utterances. What is the rate per 100?',
            answer: '15',
            wrong: ['6', '40'],
            why: 'Divide 6 by 40 and multiply by 100. Using the same unit lets you compare conversations of different lengths.'
          },
          {
            prompt: 'Two coders disagree about whether a speaker finished an utterance. What should they do?',
            answer: 'Review the clip, clarify the rule and recheck affected cases.',
            wrong: ['Choose whichever result supports the prediction.', 'Change the rule only for unfamiliar peers.'],
            why: 'Use the same definition in both conditions. Documenting difficult cases makes your counts easier to reproduce.'
          }
        ]
      },
      {
        title: 'Interpret the results',
        teach: 'Compare each speaker’s two rates before summarising the group. If a speaker produced no eligible examples, their rate is unavailable. Finish by explaining how a small sample, the task or the recorder limits the claim.',
        example: '何を見たいですか。／何を見たい？',
        translation: 'What would you like to watch? Both questions have a predicate that can be classified for politeness.',
        checks: [
          {
            prompt: 'A speaker asks no questions with an overt final predicate. How should you report their proportion of polite questions among these questions?',
            answer: 'Unavailable because the denominator is zero',
            wrong: ['0% polite', '100% polite'],
            why: 'There were no eligible questions to classify. Zero per cent would mean there were eligible questions and all were plain.'
          },
          {
            prompt: 'In a practice dataset, six of eight students used more polite endings per 100 predicates with unfamiliar peers. Which conclusion fits?',
            answer: 'Most students in this sample showed the predicted pattern.',
            wrong: ['Every Japanese speaker follows this pattern.', 'The result proves that familiarity alone caused the change.'],
            why: 'Six of eight is a majority. The small group and the recorded task limit how widely you can apply the result.'
          }
        ]
      }
    ]
  }
]
