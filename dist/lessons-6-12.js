const laterLessons = [
  {
    "id": 6,
    "title": "Asking for help",
    "goal": "Ask permission, respond to a rule and explain what you will do next.",
    "steps": [
      {
        "title": "Build the て-form",
        "teach": "Drop る from ichidan verbs and add て. For godan verbs, う・つ・る become って, む・ぶ・ぬ become んで, く becomes いて, ぐ becomes いで and す becomes して. Learn 行く → 行って, する → して and 来る → 来て（きて） separately.",
        "example": "ここで少しまってください。",
        "translation": "Please wait here a moment.",
        "checks": [
          {
            "prompt": "Which て-form comes from 読む?",
            "answer": "読んで",
            "wrong": [
              "読いて",
              "読んて"
            ],
            "why": "む joins the んで group. Keep the two small marks on で."
          },
          {
            "prompt": "Which pair gives the て-forms of 見る and 帰る in order?",
            "answer": "見て・帰って",
            "wrong": [
              "見って・帰って",
              "見て・帰て"
            ],
            "why": "見る is ichidan, so drop る. 帰る is godan, so its ending becomes って."
          },
          {
            "prompt": "Which form would you use to connect 行く to another action?",
            "answer": "行って",
            "wrong": [
              "行いて",
              "行きて"
            ],
            "why": "行く is the exception to the usual く → いて pattern."
          }
        ]
      },
      {
        "title": "Put events in order",
        "teach": "Use the て-form for the earlier action, then conjugate the final verb for tense and politeness. Read the verbs from left to right to recover the sequence.",
        "example": "あさごはんを食べて、学校に行きました。",
        "translation": "I ate breakfast and went to school.",
        "checks": [
          {
            "prompt": "Say you took a photo, then returned home yesterday.",
            "answer": "しゃしんをとって、家に帰りました。",
            "wrong": [
              "家に帰って、しゃしんをとりました。",
              "しゃしんをとって、家に帰ります。"
            ],
            "why": "とる becomes とって. The final 帰りました puts the sequence in the past."
          },
          {
            "prompt": "本を読んで、ねます。What happens first?",
            "answer": "Reading",
            "wrong": [
              "Sleeping",
              "Both actions happen at once"
            ],
            "why": "読んで links reading to the next event. ねます gives the final action."
          }
        ]
      },
      {
        "title": "Requests and offers",
        "teach": "To ask the listener to act, attach ください to the て-form. To offer your own help, drop ます from the polite verb and add ましょうか.",
        "example": "にもつを持ちましょうか。",
        "translation": "Shall I carry your bags?",
        "checks": [
          {
            "prompt": "Ask a classmate to open a window.",
            "answer": "まどをあけてください。",
            "wrong": [
              "まどをあけましょうか。",
              "まどをあけてもいいですか。"
            ],
            "why": "The classmate should act. あける becomes あけて before ください."
          },
          {
            "prompt": "A couple are posing. Offer to take their picture.",
            "answer": "しゃしんをとりましょうか。",
            "wrong": [
              "しゃしんをとってください。",
              "しゃしんをとりましたか。"
            ],
            "why": "You are offering your help. Take とり from とります and add ましょうか."
          }
        ]
      },
      {
        "title": "Permission and rules",
        "teach": "Ask whether you may do something with the て-form plus もいいですか. A rule forbidding the action uses the same form plus はいけません.",
        "example": "ここでしゃしんをとってはいけません。",
        "translation": "Taking pictures here is prohibited.",
        "checks": [
          {
            "prompt": "Ask permission to drink water.",
            "answer": "水を飲んでもいいですか。",
            "wrong": [
              "水を飲んでください。",
              "水を飲んではいけません。"
            ],
            "why": "飲む becomes 飲んで. The following もいいですか asks whether drinking is allowed."
          },
          {
            "prompt": "ここでおよいではいけません。Which sign fits?",
            "answer": "No swimming here",
            "wrong": [
              "Swim here, please",
              "Swimming permitted here"
            ],
            "why": "およぐ becomes およいで. はいけません expresses prohibition even after a form ending in で."
          }
        ]
      },
      {
        "title": "Give a reason with から",
        "teach": "Put the reason before から and the result after it. In a polite exchange the first clause can end in です or ます before から.",
        "example": "明日はしけんですから、こんばん勉強します。",
        "translation": "I have an exam tomorrow, so I’ll study tonight.",
        "checks": [
          {
            "prompt": "Which sentence says you will go home because you are tired?",
            "answer": "つかれましたから、帰ります。",
            "wrong": [
              "帰りますから、つかれました。",
              "つかれましたか。帰りますか。"
            ],
            "why": "つかれました supplies the reason. から connects it to the decision to go home."
          },
          {
            "prompt": "雨ですから、タクシーで行きます。Why take a taxi?",
            "answer": "It is raining.",
            "wrong": [
              "The taxi is late.",
              "The trip is over."
            ],
            "why": "The cause is on the left of から. 雨です means it is raining."
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "title": "People and daily life",
    "goal": "Describe what people are doing, what they are like and where they are going.",
    "steps": [
      {
        "title": "An action in progress",
        "teach": "Add います to a て-form to describe an action under way. 今 often signals that you are looking at the action as it happens.",
        "example": "今、おとうとはテレビを見ています。",
        "translation": "My younger brother is watching TV now.",
        "checks": [
          {
            "prompt": "Someone is in the middle of writing a letter. Which form fits?",
            "answer": "手紙を書いています。",
            "wrong": [
              "手紙を書きます。",
              "手紙を書きました。"
            ],
            "why": "書く changes to 書いて. います presents the writing as in progress."
          },
          {
            "prompt": "今、何をしていますか。Reply that you are studying Japanese.",
            "answer": "日本語を勉強しています。",
            "wrong": [
              "日本語を勉強しました。",
              "日本語を勉強しません。"
            ],
            "why": "勉強する uses して. The question asks what is happening now."
          }
        ]
      },
      {
        "title": "A continuing state",
        "teach": "With a change such as getting married, ている often describes the state that follows. Use 住んでいます to give someone’s current home.",
        "example": "あねはきょうとに住んでいます。",
        "translation": "My older sister lives in Kyoto.",
        "checks": [
          {
            "prompt": "田中さんはけっこんしています。What do we learn?",
            "answer": "Tanaka is married.",
            "wrong": [
              "Tanaka will get married.",
              "Tanaka used to be married."
            ],
            "why": "けっこんする names the change. けっこんしている reports the resulting status."
          },
          {
            "prompt": "Say you currently live in Osaka.",
            "answer": "おおさかに住んでいます。",
            "wrong": [
              "おおさかに住んでいました。",
              "おおさかで住みます。"
            ],
            "why": "Residence takes に. The nonpast います makes this the current state."
          },
          {
            "prompt": "田中さんはめがねをかけています。How can you recognise Tanaka?",
            "answer": "Tanaka is wearing glasses.",
            "wrong": [
              "Tanaka is carrying an umbrella.",
              "Tanaka has just taken off a hat."
            ],
            "why": "めがねをかける is to put glasses on. The ている form describes the visible result."
          }
        ]
      },
      {
        "title": "Describe a feature",
        "teach": "Introduce the person with は and mark the feature with が. The adjective at the end describes the feature.",
        "example": "いもうとはかみが長いです。",
        "translation": "My younger sister has long hair.",
        "checks": [
          {
            "prompt": "Say your father is tall.",
            "answer": "父はせが高いです。",
            "wrong": [
              "父はせがひくいです。",
              "父はかみが長いです。"
            ],
            "why": "せ refers to height. せが高い means tall, while せがひくい means short."
          },
          {
            "prompt": "母はめが大きいです。What is being described as large?",
            "answer": "Her eyes",
            "wrong": [
              "Her mouth",
              "Her hands"
            ],
            "why": "The feature immediately before が is め, meaning eyes. 母 is the topic."
          }
        ]
      },
      {
        "title": "Join descriptions",
        "teach": "Change the final い of an い-adjective to くて. For いい use よくて. After a な-adjective or a noun, use で to link it to the next description.",
        "example": "このみせはやすくて、おいしいです。",
        "translation": "This place is inexpensive and serves delicious food.",
        "checks": [
          {
            "prompt": "Join ひろい and 明るい to say a room is spacious and bright in the present.",
            "answer": "ひろくて明るいです。",
            "wrong": [
              "ひろいで明るいです。",
              "ひろく明るかったです。"
            ],
            "why": "ひろい ends in い. Replace it with くて before the second adjective."
          },
          {
            "prompt": "Which describes a quiet, convenient town?",
            "answer": "しずかでべんりな町",
            "wrong": [
              "しずかくてべんりな町",
              "しずかなべんりで町"
            ],
            "why": "しずか takes で to join the two descriptions. べんり takes な directly before 町."
          }
        ]
      },
      {
        "title": "State the purpose of a trip",
        "teach": "Start with the destination if you give one. Put the activity’s ます-stem before に行きます or に来ます. Two instances of に can mark separate roles.",
        "example": "としょかんに本をかりに行きます。",
        "translation": "I’m going to the library to borrow a book.",
        "checks": [
          {
            "prompt": "Say you will go to Tokyo to meet a friend.",
            "answer": "東京に友だちに会いに行きます。",
            "wrong": [
              "東京に友だちに会って行きます。",
              "東京に友だちに会うに行きます。"
            ],
            "why": "会います gives 会い. 会いに names the purpose of going, while 友だちに names whom you meet."
          },
          {
            "prompt": "日本語を勉強しに来ました。Why did the speaker come?",
            "answer": "To study Japanese",
            "wrong": [
              "To teach English",
              "To return a textbook"
            ],
            "why": "勉強し is the stem of 勉強する. に marks that activity as the purpose of coming."
          }
        ]
      },
      {
        "title": "Count people",
        "teach": "To state how many came, put a number and 人 after the marked noun and before the verb. Memorise 一人 as ひとり and 二人 as ふたり. From three onward the usual ending is にん.",
        "example": "学生が三人来ました。",
        "translation": "Three students came.",
        "checks": [
          {
            "prompt": "How do you read 二人 in 友だちが二人います?",
            "answer": "ふたり",
            "wrong": [
              "ににん",
              "ひとり"
            ],
            "why": "Two people takes the special reading ふたり. ひとり is one person."
          },
          {
            "prompt": "Choose the sentence meaning four teachers came.",
            "answer": "先生が四人来ました。",
            "wrong": [
              "先生が四時に来ました。",
              "先生が四つ来ました。"
            ],
            "why": "四人 is よにん, four people. 四時 is a clock time and 四つ counts things."
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "title": "Talking with friends",
    "goal": "Ask casual questions and report what someone thinks, likes or says.",
    "steps": [
      {
        "title": "Plain verbs and casual questions",
        "teach": "Use the dictionary form for a plain nonpast affirmative. For a negative, drop る on ichidan verbs or switch the last godan sound to its a-row partner, then add ない. Final う becomes わ, and する and 来る become しない and 来ない（こない）. Raise your pitch at the end of a casual question.",
        "example": "明日、学校に行く？",
        "translation": "Are you going to school tomorrow?",
        "checks": [
          {
            "prompt": "Which is a casual affirmative question asking if a friend will watch a movie?",
            "answer": "映画を見る？",
            "wrong": [
              "映画を見た？",
              "映画を見ますか。"
            ],
            "why": "見る is the dictionary form. 見た asks about the past and 見ますか is polite."
          },
          {
            "prompt": "Choose the plain nonpast negative of 買う.",
            "answer": "買わない",
            "wrong": [
              "買あない",
              "買いない"
            ],
            "why": "When a godan verb ends in う, use わ before ない."
          }
        ]
      },
      {
        "title": "Ask someone to stop",
        "teach": "Put でください after the full plain negative ending in ない. Positive requests use the て-form followed directly by ください.",
        "example": "ここで食べないでください。",
        "translation": "Please don’t eat here.",
        "checks": [
          {
            "prompt": "Politely ask a person to avoid taking photos.",
            "answer": "しゃしんをとらないでください。",
            "wrong": [
              "しゃしんをとってください。",
              "しゃしんをとりませんか。"
            ],
            "why": "とる is godan. とらない followed by でください makes a negative request."
          },
          {
            "prompt": "Which instruction asks someone to keep a door closed?",
            "answer": "ドアをあけないでください。",
            "wrong": [
              "ドアをあけてください。",
              "ドアをあけてもいいですか。"
            ],
            "why": "あける drops る. The negative request asks the listener to leave the door closed."
          }
        ]
      },
      {
        "title": "Give an opinion",
        "teach": "Place a plain clause before と思います. Affirmative nonpast nouns and な-adjectives end in だ there. Verbs and い-adjectives can go directly before と.",
        "example": "この町はしずかだと思います。",
        "translation": "I think this town is quiet.",
        "checks": [
          {
            "prompt": "Say you think Yuki is a student.",
            "answer": "ゆきさんは学生だと思います。",
            "wrong": [
              "ゆきさんは学生と思います。",
              "ゆきさんは学生ですと思います。"
            ],
            "why": "学生 is a noun. For this affirmative nonpast opinion use the plain copula だ before と."
          },
          {
            "prompt": "Choose the clause for “I think it will rain tomorrow.”",
            "answer": "明日、雨がふると思います。",
            "wrong": [
              "明日、雨がふるだと思います。",
              "明日、雨がふりますと思います。"
            ],
            "why": "The plain verb ふる already completes the clause. Attach と思います directly."
          }
        ]
      },
      {
        "title": "Report another person’s words",
        "teach": "To report what someone said, mark the speaker with は and put the content before と言っていました. Preserve the positive or negative meaning inside the reported clause.",
        "example": "母は明日来ると言っていました。",
        "translation": "My mother said she would come tomorrow.",
        "checks": [
          {
            "prompt": "Report that Ken said he would skip the party.",
            "answer": "けんさんはパーティーに行かないと言っていました。",
            "wrong": [
              "けんさんはパーティーに行くと言っていました。",
              "けんさんはパーティーに行かないと思います。"
            ],
            "why": "行かない reports his intention to stay away. 言っていました tells us he actually said it."
          },
          {
            "prompt": "あねはいそがしいと言っていました。Who said they were busy?",
            "answer": "My older sister",
            "wrong": [
              "My younger sister",
              "My mother"
            ],
            "why": "あね is the speaker being quoted. いそがしい is the content just before と."
          }
        ]
      },
      {
        "title": "Turn a verb into an activity",
        "teach": "Add の after the plain verb to make the whole activity work like a noun. Use が好きです for liking it and が上手です for being skilled at it.",
        "example": "私はりょうりをするのが好きです。",
        "translation": "I like cooking.",
        "checks": [
          {
            "prompt": "Say your brother is skilled at swimming.",
            "answer": "あにはおよぐのが上手です。",
            "wrong": [
              "あにはおよぐのが好きです。",
              "あにはおよいで上手です。"
            ],
            "why": "およぐの names swimming. 上手 expresses skill, while 好き expresses enjoyment."
          },
          {
            "prompt": "What does 本を読むのが好きです mean?",
            "answer": "I like reading books.",
            "wrong": [
              "I read a favourite book.",
              "I am good at writing books."
            ],
            "why": "の covers the whole phrase 本を読む. That activity is what the person likes."
          }
        ]
      },
      {
        "title": "Nobody and nothing",
        "teach": "Combine だれも with a negative verb for nobody and 何も with a negative verb for nothing. Compare だれか and 何か, which mean someone and something.",
        "example": "きのう、だれも来ませんでした。",
        "translation": "Nobody came yesterday.",
        "checks": [
          {
            "prompt": "Say you ate nothing this morning.",
            "answer": "今朝、何も食べませんでした。",
            "wrong": [
              "今朝、何か食べました。",
              "今朝、だれも食べませんでした。"
            ],
            "why": "何も refers to things. Together with 食べませんでした it means you ate nothing."
          },
          {
            "prompt": "A friend asks who is in the room. Reply “Nobody is here.”",
            "answer": "だれもいません。",
            "wrong": [
              "何もありません。",
              "だれかいます。"
            ],
            "why": "People take いる. Pair the negative いません with だれも for nobody."
          },
          {
            "prompt": "Offer a guest something to drink. Which question makes that invitation?",
            "answer": "何か飲みませんか。",
            "wrong": [
              "何も飲みませんでした。",
              "何を飲みましたか。"
            ],
            "why": "何か means something, and ませんか makes a polite invitation. 何を飲みましたか asks about a past drink."
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "title": "Telling a story",
    "goal": "Tell a friend what happened, explain why and identify people or things by what they did.",
    "steps": [
      {
        "title": "Plain past verbs",
        "teach": "Form the て-form, then change て to た or で to だ. For the past negative, start with the plain negative and replace the final い with かった.",
        "example": "きのう、映画を見た。",
        "translation": "I watched a film yesterday.",
        "checks": [
          {
            "prompt": "What is the plain past of およぐ?",
            "answer": "およいだ",
            "wrong": [
              "およいた",
              "およいで"
            ],
            "why": "およぐ becomes およいで. The voiced ending stays voiced when で changes to だ."
          },
          {
            "prompt": "Say casually that you didn’t write a letter.",
            "answer": "手紙を書かなかった。",
            "wrong": [
              "手紙を書かない。",
              "手紙を書きませんでした。"
            ],
            "why": "書く becomes 書かない, then 書かなかった. 書きませんでした is the polite version."
          }
        ]
      },
      {
        "title": "Past descriptions",
        "teach": "For い-adjectives, replace い with かった or くなかった. For nouns and な-adjectives, use だった or じゃなかった. The adjective いい uses よ as its base.",
        "example": "きのうはひまだった。",
        "translation": "I had free time yesterday.",
        "checks": [
          {
            "prompt": "Tell a friend the test wasn’t difficult.",
            "answer": "しけんはむずかしくなかった。",
            "wrong": [
              "しけんはむずかしいじゃなかった。",
              "しけんはむずかしくない。"
            ],
            "why": "むずかしい is an い-adjective. むずかしくない is the current negative, so change its final い to かった for the past."
          },
          {
            "prompt": "Which pair means “was good” and “was quiet” in plain speech?",
            "answer": "よかった・しずかだった",
            "wrong": [
              "いかった・しずかだった",
              "よかった・しずかかった"
            ],
            "why": "いい uses よかった. しずか is a な-adjective, so use だった."
          }
        ]
      },
      {
        "title": "Describe a noun with a clause",
        "teach": "Place a plain clause immediately before the noun it describes. Use が to mark a subject inside that description. The main sentence can still end politely.",
        "example": "あにがとったしゃしんはきれいです。",
        "translation": "The photograph my older brother took is beautiful.",
        "checks": [
          {
            "prompt": "Choose the phrase “the book I bought yesterday.”",
            "answer": "きのう買った本",
            "wrong": [
              "本をきのう買った",
              "きのう買いました本"
            ],
            "why": "End with 本 because it is the thing being described. 買った is the plain past of 買う."
          },
          {
            "prompt": "母が作ったケーキを食べました。Who made the cake?",
            "answer": "My mother",
            "wrong": [
              "My grandmother",
              "The sentence only says who ate it."
            ],
            "why": "母が belongs to 作った. That clause modifies ケーキ, the object of 食べました."
          }
        ]
      },
      {
        "title": "Give reasons and opinions about the past",
        "teach": "A plain past clause before から gives a reason for a later event. Before と思います, the same past form places the event in the past while your opinion is current.",
        "example": "雨がふったから、家にいました。",
        "translation": "I stayed home because it rained.",
        "checks": [
          {
            "prompt": "Say you went to the park because you had time.",
            "answer": "時間があったから、こうえんに行きました。",
            "wrong": [
              "こうえんに行ったから、時間がありました。",
              "時間がなかったから、こうえんに行きました。"
            ],
            "why": "The reason comes first. あった is the past of ある, so 時間があった means you had time."
          },
          {
            "prompt": "Say you think Yuki returned home yesterday.",
            "answer": "きのう、ゆきさんが帰ったと思います。",
            "wrong": [
              "きのう、ゆきさんが帰ると思います。",
              "きのう、ゆきさんが帰ったと言っていました。"
            ],
            "why": "帰った places the return in the past. と思います attributes the opinion to you."
          }
        ]
      },
      {
        "title": "Already or still waiting?",
        "teach": "Ask about completion with もう followed by a past verb. For “not yet”, use まだ with the て-form and いません. Answering a completion question this way leaves the action open for later.",
        "example": "もうひるごはんを食べましたか。",
        "translation": "Have you eaten lunch yet?",
        "checks": [
          {
            "prompt": "Someone asks about a book you still have to read. Reply “I haven’t read it yet.”",
            "answer": "まだ読んでいません。",
            "wrong": [
              "もう読みました。",
              "まだ読んでいます。"
            ],
            "why": "読んでいません is negative. 読んでいます would mean you are still reading."
          },
          {
            "prompt": "Ask politely whether a friend has already bought the ticket.",
            "answer": "もうきっぷを買いましたか。",
            "wrong": [
              "まだきっぷを買っていますか。",
              "もうきっぷを買いましょうか。"
            ],
            "why": "もう with 買いましたか checks completion. 買いましょうか could offer to buy it."
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "title": "Choices and plans",
    "goal": "Compare options, explain changes and tell someone how you intend to travel.",
    "steps": [
      {
        "title": "Compare two options",
        "teach": "Put のほうが after the item you highlight and より after the comparison baseline. To ask which of two wins, list them with と and ask どっちのほうが followed by the adjective.",
        "example": "電車のほうがバスよりはやいです。",
        "translation": "The train is faster than the bus.",
        "checks": [
          {
            "prompt": "Which tells a shopper that this watch is cheaper than that one over there?",
            "answer": "このとけいのほうがあのとけいよりやすいです。",
            "wrong": [
              "あのとけいのほうがこのとけいよりやすいです。",
              "このとけいのほうがあのとけいより高いです。"
            ],
            "why": "このとけい is the cheaper item. あのとけい is the baseline and takes より."
          },
          {
            "prompt": "Ask which is more interesting, the book or the film.",
            "answer": "本と映画とどっちのほうがおもしろいですか。",
            "wrong": [
              "本と映画はどこにありますか。",
              "本のほうが映画よりおもしろいですか。"
            ],
            "why": "どっち invites a choice between the two. The last alternative asks for confirmation of one comparison."
          }
        ]
      },
      {
        "title": "Pick the top item in a group",
        "teach": "Set the group with の中で, mark the selected member with が and place いちばん before the property. Use a question word in the same position as the selected member to ask who or what ranks first.",
        "example": "かぞくの中であねがいちばんせが高いです。",
        "translation": "My older sister is the tallest in the family.",
        "checks": [
          {
            "prompt": "スポーツの中で何がいちばん好きですか。What is the question asking?",
            "answer": "Which sport do you like best?",
            "wrong": [
              "How often do you play sports?",
              "Who is the best player?"
            ],
            "why": "スポーツの中で defines the set. 何が asks for the favourite member of that set."
          },
          {
            "prompt": "Say Ken is the youngest in the class.",
            "answer": "クラスの中でけんさんがいちばんわかいです。",
            "wrong": [
              "クラスの中でけんさんがいちばんせがひくいです。",
              "クラスの中でけんさんがいちばん上手です。"
            ],
            "why": "いちばん turns わかい, young, into a highest-degree description within the class."
          }
        ]
      },
      {
        "title": "Choose the one you want",
        "teach": "When the listener knows the noun, replace it with の. Keep い on an い-adjective and keep な after a な-adjective. Use がほしいです for an object you want.",
        "example": "青いのがほしいです。",
        "translation": "I want the blue one.",
        "checks": [
          {
            "prompt": "You are choosing a bag. Say you want the small one.",
            "answer": "小さいのがほしいです。",
            "wrong": [
              "小さいなのがほしいです。",
              "小さいがほしいです。"
            ],
            "why": "小さい directly modifies the substitute の, just as it would modify かばん."
          },
          {
            "prompt": "Use きれい to say “the pretty one.”",
            "answer": "きれいなの",
            "wrong": [
              "きれいの",
              "きれいくて"
            ],
            "why": "Despite its final い, きれい is a な-adjective. Keep な before の."
          }
        ]
      },
      {
        "title": "Plans and transport",
        "teach": "Use the dictionary form before つもりです for an intention. Use the plain negative before つもりです for a deliberate plan to avoid an action. A vehicle followed by で gives the means of travel. Use どこかに for an unspecified destination and どこにも with a negative verb for nowhere.",
        "example": "ふゆやすみに電車できょうとに行くつもりです。",
        "translation": "I plan to go to Kyoto by train during winter break.",
        "checks": [
          {
            "prompt": "Say you intend to skip tomorrow’s party.",
            "answer": "明日のパーティーに行かないつもりです。",
            "wrong": [
              "明日のパーティーに行ったつもりです。",
              "明日のパーティーに行くつもりです。"
            ],
            "why": "行かない is the plain negative. Put that whole form directly before つもり."
          },
          {
            "prompt": "Which sentence says you plan to travel by bus?",
            "answer": "バスで旅行するつもりです。",
            "wrong": [
              "バスに旅行するつもりです。",
              "バスで旅行しますつもりです。"
            ],
            "why": "で marks the transport. Use 旅行する in its dictionary form before つもり."
          },
          {
            "prompt": "ふゆやすみにどこかに行きましたか。Reply that you did not go anywhere.",
            "answer": "どこにも行きませんでした。",
            "wrong": [
              "どこかに行きました。",
              "どこにも行きません。"
            ],
            "why": "The question asks about the past. Choose どこにも and the negative past ending ませんでした."
          }
        ]
      },
      {
        "title": "Talk about change",
        "teach": "Replace the final い of an い-adjective with く before なる. Nouns and な-adjectives take に before なる. Conjugate なる for the timing of the change.",
        "example": "天気がよくなりました。",
        "translation": "The weather got better.",
        "checks": [
          {
            "prompt": "Tell a friend that a watch became cheaper.",
            "answer": "とけいがやすくなりました。",
            "wrong": [
              "とけいがやすいになりました。",
              "とけいがやすくしました。"
            ],
            "why": "やすい becomes やすく. なりました reports the change. しました would suggest someone made it cheaper."
          },
          {
            "prompt": "Say your younger sister got better at Japanese.",
            "answer": "いもうとは日本語が上手になりました。",
            "wrong": [
              "いもうとは日本語が上手なりました。",
              "いもうとは日本語が上手でした。"
            ],
            "why": "For the な-adjective じょうず, use じょうずに before なりました. 上手でした describes an earlier state."
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "title": "Wishes and experiences",
    "goal": "Discuss what you want to do, what you have tried and how you spent your day.",
    "steps": [
      {
        "title": "Express your own wishes",
        "teach": "Drop ます and attach たいです to the verb stem. The ending behaves like an い-adjective, giving たくない for a negative wish and たくなかった for a past negative wish.",
        "example": "今日は早く帰りたいです。",
        "translation": "I want to go home early today.",
        "checks": [
          {
            "prompt": "Say that you want to swim in the sea.",
            "answer": "うみでおよぎたいです。",
            "wrong": [
              "うみでおよぐたいです。",
              "うみでおよぎたかったです。"
            ],
            "why": "およぎます gives the stem およぎ. Attach たい directly to that stem."
          },
          {
            "prompt": "Say you did not want to go yesterday.",
            "answer": "きのうは行きたくなかったです。",
            "wrong": [
              "きのうは行きたかったです。",
              "きのうは行きたくないです。"
            ],
            "why": "行きたい changes to 行きたくない, then 行きたくなかった puts the negative wish in the past."
          }
        ]
      },
      {
        "title": "Describe another person’s wish",
        "teach": "When you infer a desire from someone’s behaviour, use the verb stem plus たがっています. To report what the person actually said, quote their たい form before と言っていました.",
        "example": "おとうとは外であそびたがっています。",
        "translation": "My younger brother seems eager to play outside.",
        "checks": [
          {
            "prompt": "Your sister keeps reaching for cake. Describe her apparent wish.",
            "answer": "いもうとはケーキを食べたがっています。",
            "wrong": [
              "いもうとはケーキを食べています。",
              "いもうとはケーキを食べました。"
            ],
            "why": "食べたがっています signals visible desire. The other answers say she is eating or has eaten."
          },
          {
            "prompt": "Ken told you he wants to travel. Which explicitly reports his words?",
            "answer": "けんさんは旅行したいと言っていました。",
            "wrong": [
              "けんさんは旅行したがっています。",
              "けんさんは旅行したと言っていました。"
            ],
            "why": "Keep したい inside the quotation to preserve the wish. した would report a completed trip."
          }
        ]
      },
      {
        "title": "Have you ever…?",
        "teach": "Use the plain past of the action before ことがあります for a prior experience. For “never”, keep the action in the past and make the final あります negative. Ask about experience by adding か.",
        "example": "きょうとに行ったことがあります。",
        "translation": "I’ve been to Kyoto before.",
        "checks": [
          {
            "prompt": "Ask politely whether a friend has ever eaten sushi.",
            "answer": "すしを食べたことがありますか。",
            "wrong": [
              "すしを食べることがありますか。",
              "すしを食べたいですか。"
            ],
            "why": "食べたこと asks about past experience. 食べることがあります can describe something done occasionally."
          },
          {
            "prompt": "Say you have never seen this film.",
            "answer": "この映画を見たことがありません。",
            "wrong": [
              "この映画を見なかったことがあります。",
              "この映画を見たことがあります。"
            ],
            "why": "見た stays affirmative. ありません says there has been no such experience."
          }
        ]
      },
      {
        "title": "Sample activities with たり",
        "teach": "Attach り to the plain past of each example action, then finish the list with する. Put the tense on that final verb. This leaves room for other activities and does not specify their order.",
        "example": "休みの日は本を読んだり、りょうりをしたりします。",
        "translation": "On days off I do things like reading and cooking.",
        "checks": [
          {
            "prompt": "Which lists examples of what you did yesterday?",
            "answer": "およいだり、しゃしんをとったりしました。",
            "wrong": [
              "およいだり、しゃしんをとったりします。",
              "およいで、しゃしんをとります。"
            ],
            "why": "およいだ and とった each take り. The final しました sets the list in the past."
          },
          {
            "prompt": "日曜日に映画を見たり、買いものをしたりしました。What can you conclude?",
            "answer": "A film and shopping were among the activities.",
            "wrong": [
              "The film definitely came first.",
              "Those were the only two activities."
            ],
            "why": "たり gives representative actions. It leaves out details about sequence and completeness."
          }
        ]
      },
      {
        "title": "Sample things with や",
        "teach": "Link nouns with や to name examples from a larger group. Use と for an exhaustive pair. A case particle after the final noun can mark the job of the entire list.",
        "example": "スーパーでさかなやにくを買いました。",
        "translation": "I bought things like fish and meat at the supermarket.",
        "checks": [
          {
            "prompt": "Give examples of what you bought, including a pen and notebook.",
            "answer": "ペンやノートを買いました。",
            "wrong": [
              "ペンとノートを買いました。",
              "ペンのノートを買いました。"
            ],
            "why": "や leaves the list open. The を after ノート marks the purchases as the object."
          },
          {
            "prompt": "Which lists bread and water as a complete pair of purchases?",
            "answer": "パンと水を買いました。",
            "wrong": [
              "パンや水を買いました。",
              "パンも水も買いませんでした。"
            ],
            "why": "と presents a complete pair here. や would leave the list open."
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "title": "Health and advice",
    "goal": "Explain symptoms, offer advice and distinguish a recommendation from an obligation.",
    "steps": [
      {
        "title": "Describe symptoms",
        "teach": "Mark the sore body part with が before いたいです. For a symptom you have, such as a fever, use があります. With a cold, かぜをひく describes catching it.",
        "example": "朝からのどがいたいです。",
        "translation": "My throat has hurt since this morning.",
        "checks": [
          {
            "prompt": "Tell a doctor you have a headache.",
            "answer": "あたまがいたいです。",
            "wrong": [
              "おなかがいたいです。",
              "はがいたいです。"
            ],
            "why": "あたま is the head. おなか means stomach and は means tooth."
          },
          {
            "prompt": "Which sentence reports a fever?",
            "answer": "ねつがあります。",
            "wrong": [
              "かぜをひきました。",
              "あしがいたいです。"
            ],
            "why": "ねつ means fever in this context. あります reports that the symptom is present."
          }
        ]
      },
      {
        "title": "Give background with んです",
        "teach": "When someone asks what is going on, add んです to a plain clause to supply background. A present affirmative noun or な-adjective takes なんです. Past forms already include their tense and take んです directly.",
        "example": "きのう、かぜをひいたんです。",
        "translation": "The thing is, I caught a cold yesterday.",
        "checks": [
          {
            "prompt": "Explain why you know the area by saying you are a student here.",
            "answer": "ここの学生なんです。",
            "wrong": [
              "ここの学生だんです。",
              "ここの学生だったんです。"
            ],
            "why": "学生 is a present affirmative noun. Use なんです. だったんです would describe the past."
          },
          {
            "prompt": "Explain that you lost your wallet using なくす in the past.",
            "answer": "さいふをなくしたんです。",
            "wrong": [
              "さいふをなくすんです。",
              "さいふをなくしたなんです。"
            ],
            "why": "なくす becomes なくした. Attach んです directly to that plain past form."
          }
        ]
      },
      {
        "title": "Indicate excess",
        "teach": "Add すぎる to a verb stem to say an action went too far. With an い-adjective drop the final い, and with a な-adjective use the base alone. Put the tense on すぎる.",
        "example": "きのう、食べすぎました。",
        "translation": "I ate too much yesterday.",
        "checks": [
          {
            "prompt": "You stayed up studying too much last night. Which verb fits?",
            "answer": "勉強しすぎました。",
            "wrong": [
              "勉強するすぎました。",
              "勉強しすぎませんでした。"
            ],
            "why": "勉強し is the stem of 勉強する. The polite past of すぎる is すぎました."
          },
          {
            "prompt": "Say this room is too hot.",
            "answer": "このへやはあつすぎます。",
            "wrong": [
              "このへやはあついすぎます。",
              "このへやはあつくなりました。"
            ],
            "why": "あつい loses its final い before すぎます. あつくなりました reports a change in temperature."
          }
        ]
      },
      {
        "title": "Recommend or discourage",
        "teach": "For positive advice, put the plain past before ほうがいいです. To advise against an action, use the plain nonpast negative instead. The past form in positive advice can refer to a future action.",
        "example": "今日は早くねたほうがいいです。",
        "translation": "You’d better go to bed early today.",
        "checks": [
          {
            "prompt": "Advise someone to go to the hospital.",
            "answer": "病院に行ったほうがいいです。",
            "wrong": [
              "病院に行かないほうがいいです。",
              "病院に行きました。"
            ],
            "why": "行った is the plain past of 行く. Here it recommends a next step."
          },
          {
            "prompt": "Advise someone to avoid coffee.",
            "answer": "コーヒーを飲まないほうがいいです。",
            "wrong": [
              "コーヒーを飲んだほうがいいです。",
              "コーヒーを飲まないといけません。"
            ],
            "why": "飲まない before ほうがいい discourages drinking. Before といけません it would express an obligation to drink."
          }
        ]
      },
      {
        "title": "Say what must happen",
        "teach": "Use the plain negative plus といけません to say an action is required. Think of the construction as “if I skip this, that won’t do”. A prohibition instead uses the て-form plus はいけません.",
        "example": "今日、くすりを飲まないといけません。",
        "translation": "I have to take my medicine today.",
        "checks": [
          {
            "prompt": "Say you must do your homework.",
            "answer": "しゅくだいをしないといけません。",
            "wrong": [
              "しゅくだいをしてはいけません。",
              "しゅくだいをしないほうがいいです。"
            ],
            "why": "する becomes しない before といけません. The whole expression makes the homework necessary."
          },
          {
            "prompt": "ここに入ってはいけません。Which interpretation fits?",
            "answer": "Entry is prohibited.",
            "wrong": [
              "You must enter.",
              "You should enter."
            ],
            "why": "入って is the て-form of 入る. はいけません after it states a rule against entry."
          }
        ]
      },
      {
        "title": "Explain and predict",
        "teach": "Put a plain reason before ので, using なので after a present affirmative noun or な-adjective. For a prediction use the plain form plus でしょう. Drop the present affirmative だ of a noun or な-adjective before でしょう.",
        "example": "明日は雨でしょう。",
        "translation": "It will probably rain tomorrow.",
        "checks": [
          {
            "prompt": "Explain that you cannot go because you are busy.",
            "answer": "いそがしいので、行けません。",
            "wrong": [
              "いそがしいなので、行けません。",
              "いそがしくないので、行けます。"
            ],
            "why": "いそがしい is an い-adjective. It attaches directly to ので, followed by the consequence."
          },
          {
            "prompt": "Say the library will probably be quiet tomorrow.",
            "answer": "明日、としょかんはしずかでしょう。",
            "wrong": [
              "明日、としょかんはしずかだでしょう。",
              "明日、としょかんはしずかなので。"
            ],
            "why": "しずか takes でしょう directly for a prediction. なので introduces a reason."
          },
          {
            "prompt": "Explain that you stayed home because it rained.",
            "answer": "雨がふったので、家にいました。",
            "wrong": [
              "雨がふったなので、家にいました。",
              "雨がふらなかったので、家にいました。"
            ],
            "why": "A plain past verb takes ので directly. ふった confirms that it did rain."
          }
        ]
      }
    ]
  }
]
