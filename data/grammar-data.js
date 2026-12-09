/** Grammar path for Nikita. */
window.GRAMMAR_DATA = [
  {
    id: 'grammar-lesson-1-habits',
    order: 1,
    title: 'Habits: present and past',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-1',
    page: 'grammar-topic.html?id=grammar-lesson-1-habits',
    passScore: 100,
    overview: {
      lead: 'Use these forms to describe what is typical now, what was typical in the past, and how often something happens.',
      keyRule: 'Choose the form by asking one question first: is this a present habit, a past habit, or one completed past event?',
      subjects: ['present simple', 'tend to', 'used to', 'would', 'frequency expressions'],
      example: 'I tend to read before bed. We used to go to the cinema every week.'
    },
    uses: [
      { icon: 'Now', title: 'Present habits', text: 'Use the present simple for regular actions and typical behaviour.', example: 'I rarely watch live TV.' },
      { icon: 'Tend', title: 'Typical tendencies', text: 'Use tend to when something is generally true, but not necessarily every time.', example: 'She tends to avoid crowded places.' },
      { icon: 'Past', title: 'Past habits', text: 'Use used to for states or repeated actions that are no longer true.', example: 'I used to collect vinyl records.' },
      { icon: 'Would', title: 'Repeated past actions', text: 'Use would for repeated past actions, not for past states.', example: 'On Sundays, we would walk by the river.' }
    ],
    forms: [
      { id: 'affirmative', icon: '+', title: 'Present habit', formula: 'subject + present simple / tend to + verb', example: 'He goes out all the time. / He tends to stay in.', translation: 'A typical present action or tendency.', note: 'Tend to is followed by the base form: tend to go, not tend to goes.' },
      { id: 'negative', icon: '-', title: 'Negative habit', formula: 'subject + do not / does not + verb; subject + do not tend to + verb', example: 'I do not tend to read much fiction.', translation: 'A habit that is not typical.', note: 'After do, does, do not and does not, use the base form.' },
      { id: 'question', icon: '?', title: 'Questions about habits', formula: 'Do / Does + subject + verb ...? Did + subject + use to + verb ...?', example: 'Do you go to concerts much? Did you use to play tennis?', translation: 'Questions about regular actions now or in the past.', note: 'After did, use to stays in the base form.' },
      { id: 'short-answer', icon: '✓', title: 'Past habits', formula: 'subject + used to + verb / subject + would + verb', example: 'We used to live near the theatre. We would go there on Fridays.', translation: 'Repeated past action or past state.', note: 'Use would only for repeated actions. Use used to for states such as live, know and like.' }
    ],
    contrast: {
      title: 'Used to, would and past simple',
      intro: 'All three can refer to the past, but they do different jobs.',
      ordinary: { label: 'Past habit', verbs: 'live, go, play, visit', affirmative: 'I used to live there. / We would visit every summer.', negative: 'I did not use to live there.', question: 'Did you use to live there?', rule: 'Use used to for a past state or repeated action. Would is for repeated actions only.' },
      be: { label: 'One finished event', verbs: 'go, see, meet, buy', affirmative: 'I went to a concert yesterday.', negative: 'I did not go yesterday.', question: 'Did you go yesterday?', rule: 'Use the past simple for one completed event at a particular time.' }
    },
    questionBuilder: { title: 'Frequency and word order', pattern: ['subject', 'frequency expression', 'main verb', '...'], example: 'I hardly ever go out on weekdays.', translation: 'A present habit with a frequency expression.', note: 'Put usually, often, rarely and hardly ever before the main verb, but after be: She is usually busy.' },
    memoryRule: { title: 'Quick check', steps: ['Present routine? Use the present simple, often with rarely, usually or hardly ever.', 'General tendency? Use tend to + base verb.', 'Past state or repeated action which is no longer true? Use used to + base verb.', 'Repeated past action only? You can use would + base verb.', 'One finished event? Use the past simple.'] },
    commonMistakes: [
      { wrong: 'I tend go to concerts.', right: 'I tend to go to concerts.', reason: 'Tend is followed by to + the base form.' },
      { wrong: 'Did you used to go there?', right: 'Did you use to go there?', reason: 'Did already carries the past meaning.' },
      { wrong: 'We would live near the cinema.', right: 'We used to live near the cinema.', reason: 'Would is not used for past states such as live.' },
      { wrong: 'She does not tends to go out.', right: 'She does not tend to go out.', reason: 'After does not, use the base form.' }
    ],
    quizExercises: [
      {
        title: 'Choose the form',
        instructions: 'Choose the correct answer.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'Present habits', prompt: 'I ___ go to the cinema on weekdays.', options: ['rarely', 'used to', 'would'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Tend to', prompt: 'She tends ___ documentaries rather than reality TV.', options: ['watch', 'to watch', 'watching'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Past habits', prompt: 'We ___ spend every summer at the coast.', options: ['used to', 'use to', 'are used to'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Past event', prompt: 'I ___ a film at the cinema last night.', options: ['see', 'saw', 'used to see'], answer: 1 }
        ]
      },
      {
        title: 'Complete the sentences',
        instructions: 'Write one word in each gap.',
        items: [
          { type: 'gaps', difficulty: 'Medium', skill: 'Tend to', prompt: 'Complete the sentence.', segments: ['I tend ', ' listen to podcasts on my way to work.'], answers: ['to'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Past questions', prompt: 'Complete the question.', segments: ['Did you ', ' to collect anything as a child?'], answers: ['use'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Frequency', prompt: 'Complete the sentence.', segments: ['We ', ' ever eat out during the week.'], answers: ['hardly'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Past actions', prompt: 'Complete the sentence.', segments: ['Every Friday, my parents ', ' take us to the theatre.'], answers: ['would'] }
        ]
      },
      {
        title: 'Choose and transform',
        instructions: 'Choose the correct form or write the complete answer.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Past state', prompt: 'Choose the best completion: When I was younger, I ___ afraid of horror films.', options: ['would be', 'used to be', 'tend to be'], answer: 1 },
          { type: 'select', difficulty: 'Challenge', skill: 'Present tendency', prompt: 'Choose the best completion: He ___ prefer a book to a film adaptation.', options: ['tends to', 'used to', 'would'], answer: 0 },
          { type: 'text', difficulty: 'Challenge', skill: 'Negative past habit', prompt: 'Complete: I / not / use to / enjoy / classical music.', answer: 'I did not use to enjoy classical music.', acceptedAnswers: ['I did not use to enjoy classical music', "I didn't use to enjoy classical music"] },
          { type: 'text', difficulty: 'Challenge', skill: 'Past simple', prompt: 'Complete: We / not / go / out / yesterday.', answer: 'We did not go out yesterday.', acceptedAnswers: ['We did not go out yesterday', "We didn't go out yesterday"] }
        ]
      },
      {
        title: 'Build complete sentences',
        instructions: 'Write a complete sentence. Use the word or phrase in brackets.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Present habit', prompt: 'my brother / hardly ever / watch / live sport', tokens: ['my brother', 'hardly ever', 'watch', 'live sport'], answer: 'My brother hardly ever watches live sport.', acceptedAnswers: ['My brother hardly ever watches live sport', 'My brother hardly ever watches live sport.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Tendency', prompt: 'I / tend to / stay in / on Sunday evenings', tokens: ['I', 'tend to', 'stay in', 'on Sunday evenings'], answer: 'I tend to stay in on Sunday evenings.', acceptedAnswers: ['I tend to stay in on Sunday evenings', 'I tend to stay in on Sunday evenings.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Used to question', prompt: 'you / use to / go / to concerts / much?', tokens: ['you', 'use to', 'go', 'to concerts', 'much'], answer: 'Did you use to go to concerts much?', acceptedAnswers: ['Did you use to go to concerts much', 'Did you use to go to concerts much?'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Would', prompt: 'when we were children / we / would / play / outside / until dark', tokens: ['When we were children', 'we', 'would', 'play', 'outside', 'until dark'], answer: 'When we were children, we would play outside until dark.', acceptedAnswers: ['When we were children, we would play outside until dark', 'When we were children, we would play outside until dark.'] }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-2-speculation',
    order: 2,
    title: 'Speculating about pictures',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-2',
    page: 'grammar-topic.html?id=grammar-lesson-2-speculation',
    passScore: 100,
    overview: {
      lead: 'Use these forms when you look at evidence and make a careful guess. They help you sound confident when the evidence is strong, and cautious when it is not.',
      keyRule: 'Choose the phrase by how certain you are: must for a strong conclusion; may, might or could for a possibility; seem, appear and look for an impression from what you can see.',
      subjects: ['must', 'may / might / could', 'seem / appear', 'look as if', 'could well'],
      example: 'They must be tourists. / It could well be France. / He looks as if he is lost in thought.'
    },
    uses: [
      { icon: 'Must', title: 'Strong conclusion', text: 'Use must + base verb when the evidence makes you feel almost certain.', example: 'The lights are off. They must be asleep.' },
      { icon: 'May', title: 'Possibility', text: 'Use may, might or could + base verb when something is possible but not certain.', example: 'It might be a museum.' },
      { icon: 'Seem', title: 'Visible impression', text: 'Use seem to and appear to when you describe what something suggests.', example: 'She appears to be upset.' },
      { icon: 'Look', title: 'What you can see', text: 'Use look as if / as though + clause, or look like + noun phrase.', example: 'They look as if they are celebrating. / It looks like a university canteen.' }
    ],
    forms: [
      { id: 'affirmative', icon: '+', title: 'Making a guess', formula: 'subject + must / may / might / could + base verb', example: 'He must live nearby. / They could be friends.', translation: 'A conclusion or possibility now.', note: 'After a modal verb, use the base form: must be, might live, could have.' },
      { id: 'negative', icon: '-', title: 'Negative guesses', formula: 'subject + cannot / may not / might not + base verb', example: 'It cannot be cheap. / She might not know the answer.', translation: 'A strong negative conclusion or a negative possibility.', note: 'Do not use must not to mean “I think this is impossible”; must not usually means “it is prohibited”.' },
      { id: 'question', icon: '?', title: 'Questions', formula: 'Do / Does + subject + seem to + verb ...?', example: 'Does he seem to be worried?', translation: 'Ask about an impression.', note: 'We usually make guesses as statements, not questions with must or might.' },
      { id: 'short-answer', icon: '✓', title: 'Seem, appear and look', formula: 'seem / appear + to + verb; look as if + clause; look like + noun', example: 'They seem to be waiting. / He looks as if he is tired. / It looks like rain.', translation: 'Different ways to describe evidence.', note: 'Use a clause after as if, but a noun or noun phrase after like.' }
    ],
    contrast: {
      title: 'How certain is the guess?',
      intro: 'The phrase changes the strength of the speaker’s conclusion.',
      ordinary: { label: 'Strong evidence', verbs: 'be, have, live', affirmative: 'It must be expensive.', negative: 'It cannot be cheap.', question: 'Does it seem expensive?', rule: 'Must and cannot show a strong conclusion from evidence.' },
      be: { label: 'Possible explanation', verbs: 'be, come from, belong to', affirmative: 'It may / might / could be Spain.', negative: 'It may not be Spain.', question: 'Does it look like Spain?', rule: 'May, might and could express possibility. Could well makes a possibility sound fairly likely.' }
    },
    questionBuilder: { title: 'Word order and form', pattern: ['subject', 'modal / seem / look', 'base verb or complement', '...'], example: 'She seems to be upset. / They might be waiting for a bus.', translation: 'A natural word order for a cautious conclusion.', note: 'Do not add to after must, may, might or could: It might be, not It might to be.' },
    memoryRule: { title: 'Quick check', steps: ['Strong evidence? Use must + base verb.', 'Only a possibility? Use may, might or could + base verb.', 'A likely possibility? Use could well + base verb.', 'An impression from appearance? Use seem to / appear to + verb.', 'A full clause after look? Use look as if / as though. A noun phrase? Use look like.'] },
    commonMistakes: [
      { wrong: 'He must to be tired.', right: 'He must be tired.', reason: 'Modal verbs are followed by the base form without to.' },
      { wrong: 'It mustn’t be France.', right: 'It cannot be France.', reason: 'Must not usually means prohibition, not an impossible conclusion.' },
      { wrong: 'They look as if tired.', right: 'They look as if they are tired.', reason: 'As if is followed by a clause with a subject and verb.' },
      { wrong: 'It looks as if a museum.', right: 'It looks like a museum.', reason: 'Use like before a noun phrase.' }
    ],
    quizExercises: [
      {
        title: 'Choose the meaning',
        instructions: 'Choose the correct answer.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'Strong conclusion', prompt: 'The ground is wet. It ___ have rained.', options: ['must', 'must to', 'is must'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Possibility', prompt: 'That building ___ be a gallery, but I am not sure.', options: ['might', 'might to', 'is might'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Appearance', prompt: 'She ___ to be listening carefully.', options: ['seems', 'seem', 'is seem'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Like and as if', prompt: 'It looks ___ a university canteen.', options: ['like', 'as if', 'to'], answer: 0 }
        ]
      },
      {
        title: 'Complete the sentences',
        instructions: 'Write one word in each gap.',
        items: [
          { type: 'gaps', difficulty: 'Medium', skill: 'Strong conclusion', prompt: 'Complete the sentence.', segments: ['They ', ' be waiting for a train; they are standing on the platform.'], answers: ['must'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Possibility', prompt: 'Complete the sentence.', segments: ['It could ', ' be Italy; the landscape is very similar.'], answers: ['well'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Appearance', prompt: 'Complete the sentence.', segments: ['He appears ', ' be lost in thought.'], answers: ['to'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'As if', prompt: 'Complete the sentence.', segments: ['They look as ', ' they are enjoying themselves.'], answers: ['if'] }
        ]
      },
      {
        title: 'Choose and transform',
        instructions: 'Choose the correct form or write the complete answer.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Impossible conclusion', prompt: 'Choose the best completion: The museum is closed, so it ___ be open to visitors.', options: ['cannot', 'must not', 'does not must'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Look like', prompt: 'Choose the best completion: From the uniforms, they ___ school students.', options: ['look like', 'look as if', 'appear'], answer: 0 },
          { type: 'text', difficulty: 'Challenge', skill: 'Strong conclusion', prompt: 'Complete: She / must / be / very pleased with herself.', answer: 'She must be very pleased with herself.', acceptedAnswers: ['She must be very pleased with herself', 'She must be very pleased with herself.'] },
          { type: 'text', difficulty: 'Challenge', skill: 'Appearance', prompt: 'Complete: I / get / impression / that / he / be / worried.', answer: 'I get the impression that he is worried.', acceptedAnswers: ['I get the impression that he is worried', 'I get the impression that he is worried.'] }
        ]
      },
      {
        title: 'Build complete sentences',
        instructions: 'Write a complete sentence. Use the word or phrase in brackets.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Could well', prompt: 'it / could well / be / his hometown', tokens: ['It', 'could well', 'be', 'his hometown'], answer: 'It could well be his hometown.', acceptedAnswers: ['It could well be his hometown', 'It could well be his hometown.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Look as if', prompt: 'they / look as if / they / have just got married', tokens: ['They', 'look as if', 'they', 'have just got married'], answer: 'They look as if they have just got married.', acceptedAnswers: ['They look as if they have just got married', 'They look as if they have just got married.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Seem to', prompt: 'everyone / seems to / be / queuing for something', tokens: ['Everyone', 'seems to', 'be', 'queuing for something'], answer: 'Everyone seems to be queuing for something.', acceptedAnswers: ['Everyone seems to be queuing for something', 'Everyone seems to be queuing for something.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Cannot', prompt: 'this / cannot / be / the right address', tokens: ['This', 'cannot', 'be', 'the right address'], answer: 'This cannot be the right address.', acceptedAnswers: ['This cannot be the right address', 'This cannot be the right address.'] }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-4-adjectives-adverbs',
    order: 3,
    title: 'Adjectives and adverbs',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-4',
    page: 'grammar-topic.html?id=grammar-lesson-4-adjectives-adverbs',
    passScore: 100,
    overview: {
      lead: 'Adjectives describe people, things and situations. Adverbs usually describe actions, adjectives or other adverbs. The key is to identify what the word is describing.',
      keyRule: 'Use an adjective after linking verbs such as be, look, seem, feel and sound. Use an adverb to describe how an action happens, and use adverbs such as really, absolutely and terribly to modify adjectives.',
      subjects: ['adjective', 'adverb', 'linking verb + adjective', 'adverb + adjective', '-ly forms'],
      example: 'She looks tired. / She spoke quietly. / It was absolutely amazing.'
    },
    uses: [
      { icon: 'Adj', title: 'Describe a noun or state', text: 'Use an adjective to describe a person, thing or situation.', example: 'It was a dreadful film.' },
      { icon: 'Look', title: 'After linking verbs', text: 'Use an adjective after be, look, seem, feel, sound, smell and taste because the adjective describes the subject.', example: 'She looks sad. / The music sounds great.' },
      { icon: 'Adv', title: 'Describe an action', text: 'Use an adverb to describe how, when or how often an action happens.', example: 'Check your work carefully. / We hardly ever go out.' },
      { icon: 'Int', title: 'Modify an adjective', text: 'Adverbs can make an adjective stronger or weaker.', example: 'The show was absolutely amazing. / It was unusually chilly.' }
    ],
    forms: [
      { id: 'affirmative', icon: '+', title: 'Adjective', formula: 'linking verb + adjective', example: 'She looks tired. / The room feels cold.', translation: 'The adjective describes the subject.', note: 'Do not use an -ly adverb after look, feel, seem or sound when you describe the subject.' },
      { id: 'negative', icon: '→', title: 'Adverb', formula: 'verb + adverb', example: 'She answered calmly. / Look directly at the camera.', translation: 'The adverb describes the action.', note: 'Many adverbs are formed with adjective + -ly, but not all.' },
      { id: 'question', icon: '++', title: 'Adverb + adjective', formula: 'degree adverb + adjective', example: 'absolutely dreadful / terribly sad / unusually chilly', translation: 'The adverb changes the strength or meaning of the adjective.', note: 'Some combinations are much more natural than others, so learn common collocations as phrases.' },
      { id: 'short-answer', icon: '!', title: 'Irregular and confusing forms', formula: 'hard ≠ hardly; late ≠ lately', example: 'work hard / hardly ever; arrive late / lately = recently', translation: 'Some similar-looking forms have different meanings.', note: 'Good → well is irregular when well is an adverb: She sings well.' }
    ],
    contrast: {
      title: 'Adjective or adverb?',
      intro: 'Ask what the word describes: a noun or state, an action, or another adjective.',
      ordinary: { label: 'Adjective', verbs: 'be, look, seem, feel, sound', affirmative: 'She looks sad.', negative: 'The film was not interesting.', question: 'Does it sound strange?', rule: 'Use an adjective after a linking verb when it describes the subject.' },
      be: { label: 'Adverb', verbs: 'work, speak, check, arrive, look at', affirmative: 'She spoke quietly.', negative: 'He did not answer clearly.', question: 'Did you check it carefully?', rule: 'Use an adverb when it describes how an action happens.' }
    },
    questionBuilder: {
      title: 'How to choose the form',
      pattern: ['What does the word describe?', 'noun / state → adjective', 'action / adjective → adverb', 'check irregular forms'],
      example: 'She looks sad, but she spoke sadly about the news.',
      translation: 'The same root can need different forms depending on its job in the sentence.',
      note: 'Do not choose the form only because it “sounds right”; identify what it modifies.'
    },
    memoryRule: {
      title: 'Quick check',
      steps: [
        'After be, look, seem, feel and sound, use an adjective to describe the subject.',
        'To describe how someone does an action, use an adverb.',
        'To strengthen an adjective, use an adverb such as really, absolutely, terribly or unusually.',
        'Remember confusing pairs: hard / hardly and late / lately.',
        'Check spelling when adding -ly: easy → easily; terrible → terribly; true → truly.'
      ]
    },
    commonMistakes: [
      { wrong: 'She looks sadly.', right: 'She looks sad.', reason: 'After look, use an adjective to describe the subject.' },
      { wrong: 'Check your work careful.', right: 'Check your work carefully.', reason: 'The word describes how you check, so use an adverb.' },
      { wrong: 'He arrived lately.', right: 'He arrived late.', reason: 'Late means not on time; lately means recently.' },
      { wrong: 'I hardly worked for the exam.', right: 'I worked hard for the exam.', reason: 'Hard means with effort; hardly means almost not.' }
    ],
    quizExercises: [
      {
        title: 'Choose adjective or adverb',
        instructions: 'Choose the correct answer.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'Linking verb', prompt: 'The room feels ___.', options: ['cold', 'coldly'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Action', prompt: 'She explained the problem ___.', options: ['clear', 'clearly'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Linking verb', prompt: 'That idea sounds ___.', options: ['interesting', 'interestingly'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Action', prompt: 'Please read the instructions ___.', options: ['careful', 'carefully'], answer: 1 }
        ]
      },
      {
        title: 'Complete the form',
        instructions: 'Write the correct form of the word in brackets.',
        items: [
          { type: 'gaps', difficulty: 'Medium', skill: 'Adverb formation', prompt: 'Complete the sentence.', segments: ['The audience listened ', ' to the final song. (quiet)'], answers: ['quietly'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Adjective after look', prompt: 'Complete the sentence.', segments: ['He looked ', ' after the long journey. (tire)'], answers: ['tired'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Adverb formation', prompt: 'Complete the sentence.', segments: ['She answered the question ', '. (easy)'], answers: ['easily'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Degree adverb', prompt: 'Complete the sentence.', segments: ['The performance was ', ' good. (surprising)'], answers: ['surprisingly'] }
        ]
      },
      {
        title: 'Choose the correct meaning',
        instructions: 'Choose the form that fits the context.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Hard / hardly', prompt: 'I worked ___ all week to finish the project.', options: ['hard', 'hardly'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Late / lately', prompt: 'He arrived ___ and missed the opening song.', options: ['late', 'lately'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Hardly', prompt: 'We ___ ever watch television now.', options: ['hard', 'hardly'], answer: 1 },
          { type: 'select', difficulty: 'Challenge', skill: 'Lately', prompt: 'Have you seen any good films ___?', options: ['late', 'lately'], answer: 1 }
        ]
      },
      {
        title: 'Build complete sentences',
        instructions: 'Put the words in the correct order.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Adverb + adjective', prompt: 'film / was / absolutely / the / dreadful', tokens: ['The film', 'was', 'absolutely', 'dreadful'], answer: 'The film was absolutely dreadful.', acceptedAnswers: ['The film was absolutely dreadful', 'The film was absolutely dreadful.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Adverb of manner', prompt: 'camera / look / directly / the / at', tokens: ['Look', 'directly', 'at', 'the camera'], answer: 'Look directly at the camera.', acceptedAnswers: ['Look directly at the camera', 'Look directly at the camera.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Linking verb', prompt: 'looks / she / very / sad', tokens: ['She', 'looks', 'very', 'sad'], answer: 'She looks very sad.', acceptedAnswers: ['She looks very sad', 'She looks very sad.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Adverb + adjective', prompt: 'weather / unusually / the / chilly / is', tokens: ['The weather', 'is', 'unusually', 'chilly'], answer: 'The weather is unusually chilly.', acceptedAnswers: ['The weather is unusually chilly', 'The weather is unusually chilly.'] }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-5-relative-clauses',
    order: 4,
    title: 'Relative clauses',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-5',
    page: 'grammar-topic.html?id=grammar-lesson-5-relative-clauses',
    passScore: 100,
    overview: {
      lead: 'Relative clauses add information about a person, thing, place, time or possession. They let you join ideas without repeating the same noun.',
      keyRule: 'Use defining relative clauses for essential information and non-defining relative clauses for extra information. Non-defining clauses are separated by commas and do not normally use that.',
      subjects: ['who', 'which', 'that', 'whose', 'where', 'when'],
      example: 'The area that we visited was beautiful. / Riga, which is on the Baltic Sea, has a historic centre.'
    },
    uses: [
      { icon: 'D', title: 'Defining clauses', text: 'Use a defining relative clause when the information identifies exactly which person or thing you mean.', example: 'The hotel that we booked was near the old town.' },
      { icon: 'ND', title: 'Non-defining clauses', text: 'Use commas when the relative clause gives extra information that is not needed to identify the noun.', example: 'The castle, which dates back to the 1500s, dominates the area.' },
      { icon: 'P', title: 'People and things', text: 'Use who for people and which for things. That can replace who or which in many defining clauses.', example: 'The guide who showed us around was excellent. / The building that we saw is a museum.' },
      { icon: 'O', title: 'Place, time and possession', text: 'Use where for places, when for times and whose for possession.', example: 'This is the street where I grew up. / 2019 was the year when I moved. / We met a woman whose family owns the hotel.' }
    ],
    forms: [
      { id: 'affirmative', icon: '+', title: 'Defining relative clause', formula: 'noun + who / which / that + clause', example: 'The café that opened last year is always busy.', translation: 'Essential information: which café?', note: 'No commas are used.' },
      { id: 'negative', icon: ',', title: 'Non-defining relative clause', formula: 'noun, who / which / whose + clause,', example: 'The museum, which is free on Sundays, closes at six.', translation: 'Extra information about an already identified noun.', note: 'Use commas. Do not normally use that.' },
      { id: 'question', icon: 'Ø', title: 'Omitting the relative pronoun', formula: 'noun + (who / which / that) + subject + verb', example: 'The hotel (that) we booked was expensive.', translation: 'The pronoun can be omitted when it is the object of the relative clause.', note: 'Do not omit it when it is the subject: The hotel that stands here ...' },
      { id: 'short-answer', icon: 'W', title: 'Where, when and whose', formula: 'place + where; time + when; person / thing + whose + noun', example: 'That is the square where the festival takes place. / I met a guide whose English was excellent.', translation: 'Use these forms for place, time and possession.', note: 'Whose is followed by a noun.' }
    ],
    contrast: {
      title: 'Defining or non-defining?',
      intro: 'The difference is whether the information is necessary to identify the noun.',
      ordinary: { label: 'Defining', verbs: 'who / which / that', affirmative: 'The streets that lead to the castle are narrow.', negative: 'The hotel that we booked was not central.', question: 'Which hotel? The one that we booked.', rule: 'Essential information; no commas.' },
      be: { label: 'Non-defining', verbs: 'who / which / whose', affirmative: 'The old town, which is very walkable, is full of cafés.', negative: 'Our hotel, which was not expensive, had a great view.', question: 'Extra information about an already identified noun.', rule: 'Use commas and do not normally use that.' }
    },
    questionBuilder: {
      title: 'Choose the connector',
      pattern: ['person → who', 'thing → which / that', 'place → where', 'time → when', 'possession → whose'],
      example: 'The district where we stayed was very lively.',
      translation: 'Choose the relative word by the meaning you need.',
      note: 'Then decide whether the information is defining or non-defining.'
    },
    memoryRule: {
      title: 'Quick check',
      steps: [
        'Is the information essential? Use a defining clause without commas.',
        'Is it extra information? Use commas and a non-defining clause.',
        'Person: who; thing: which; place: where; time: when; possession: whose.',
        'That is common in defining clauses, but not normally in non-defining clauses.',
        'You may omit who / which / that only when it is the object, not the subject.'
      ]
    },
    commonMistakes: [
      { wrong: 'The hotel, that we booked, was expensive.', right: 'The hotel, which we booked, was expensive.', reason: 'Do not normally use that in a non-defining relative clause.' },
      { wrong: 'The street which I grew up is nearby.', right: 'The street where I grew up is nearby.', reason: 'Use where for a place when it means “in that place”.' },
      { wrong: 'The guide whose showed us around was friendly.', right: 'The guide who showed us around was friendly.', reason: 'Use who for a person as the subject. Whose expresses possession.' },
      { wrong: 'The building built in 1890 which is now a museum is beautiful.', right: 'The building, which was built in 1890, is now a museum.', reason: 'Use commas when the clause gives extra information about an already identified noun.' }
    ],
    quizExercises: [
      {
        title: 'Choose the relative word',
        instructions: 'Choose the correct answer.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'People', prompt: 'The guide ___ showed us the cathedral was excellent.', options: ['who', 'where', 'when'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Things', prompt: 'The building ___ dominates the square is the town hall.', options: ['which', 'where', 'whose'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Places', prompt: 'That is the district ___ we stayed.', options: ['where', 'who', 'whose'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Possession', prompt: 'We met a local artist ___ studio is near the river.', options: ['whose', 'which', 'when'], answer: 0 }
        ]
      },
      {
        title: 'Complete the sentences',
        instructions: 'Write the missing relative word.',
        items: [
          { type: 'gaps', difficulty: 'Medium', skill: 'Defining person', prompt: 'Complete the sentence.', segments: ['The woman ', ' recommended the hotel lives nearby.'], answers: ['who'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Defining thing', prompt: 'Complete the sentence.', segments: ['The castle ', ' we visited is over 500 years old.'], answers: [['that', 'which']] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Place', prompt: 'Complete the sentence.', segments: ['This is the café ', ' we had breakfast.'], answers: ['where'] },
          { type: 'gaps', difficulty: 'Medium', skill: 'Time', prompt: 'Complete the sentence.', segments: ['Sunday is the day ', ' the market is busiest.'], answers: ['when'] }
        ]
      },
      {
        title: 'Defining or non-defining?',
        instructions: 'Choose the correct sentence.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Commas', prompt: 'Our hotel is already identified. Choose the correct sentence.', options: ['Our hotel, which overlooks the river, is very quiet.', 'Our hotel that overlooks the river is very quiet.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Defining', prompt: 'You need to identify which streets. Choose the correct sentence.', options: ['The streets that lead to the old town are pedestrianised.', 'The streets, that lead to the old town, are pedestrianised.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'That', prompt: 'Choose the natural non-defining clause.', options: ['The cathedral, which was renovated recently, is open again.', 'The cathedral, that was renovated recently, is open again.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Omission', prompt: 'Choose the sentence where the relative pronoun can be omitted.', options: ['The museum (that) we visited was free.', 'The museum (that) stands by the river is free.'], answer: 0 }
        ]
      },
      {
        title: 'Build complete sentences',
        instructions: 'Put the words in the correct order.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Where', prompt: 'district / where / we stayed / the / was very lively', tokens: ['The district', 'where', 'we stayed', 'was very lively'], answer: 'The district where we stayed was very lively.', acceptedAnswers: ['The district where we stayed was very lively', 'The district where we stayed was very lively.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Who', prompt: 'guide / who / showed us around / the / was excellent', tokens: ['The guide', 'who', 'showed us around', 'was excellent'], answer: 'The guide who showed us around was excellent.', acceptedAnswers: ['The guide who showed us around was excellent', 'The guide who showed us around was excellent.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Whose', prompt: 'artist / whose / work we saw / the / lives nearby', tokens: ['The artist', 'whose', 'work we saw', 'lives nearby'], answer: 'The artist whose work we saw lives nearby.', acceptedAnswers: ['The artist whose work we saw lives nearby', 'The artist whose work we saw lives nearby.'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Non-defining which', prompt: 'the castle / which dates back to 1550 / is now a museum', tokens: ['The castle,', 'which dates back to 1550,', 'is now a museum'], answer: 'The castle, which dates back to 1550, is now a museum.', acceptedAnswers: ['The castle, which dates back to 1550, is now a museum', 'The castle, which dates back to 1550, is now a museum.'] }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-6-question-formation',
    order: 5,
    title: 'Question formation: advanced patterns',
    level: 'B2',
    status: 'available',
    linkedLessonId: 'lesson-6',
    page: 'grammar-topic.html?id=grammar-lesson-6-question-formation',
    passScore: 100,
    overview: {
      lead: 'At B2, question formation is not only about using do, does or did. You need to control subject and object questions, negative questions, questions ending in prepositions, and embedded questions where normal question inversion disappears.',
      keyRule: 'First identify the type of question. Direct object questions normally use inversion; subject questions do not. Embedded questions use statement word order after the introductory phrase.',
      subjects: ['subject vs object questions', 'negative questions', 'questions with prepositions', 'indirect / embedded questions', 'if / whether'],
      example: 'Who repaired your car? / Who did you call? / Could you tell me where the lift is?'
    },
    uses: [
      {
        icon: 'S/O',
        title: 'Subject vs object questions',
        text: 'If who or what is the subject of the verb, do not add do, does or did. If it is the object, use normal question inversion.',
        example: 'Who repaired your car? / Who did you talk to?'
      },
      {
        icon: '−?',
        title: 'Negative questions',
        text: 'Negative questions can express surprise, expectation or a request for confirmation. They normally use a contracted negative auxiliary before the subject.',
        example: 'Haven’t you done the homework? / Didn’t you tell him?'
      },
      {
        icon: 'P',
        title: 'Questions with prepositions',
        text: 'In neutral and conversational English, the preposition normally stays at the end of the question.',
        example: 'Who is Jack going out with? / What are you looking for?'
      },
      {
        icon: '↪',
        title: 'Indirect and embedded questions',
        text: 'After expressions such as Could you tell me, Do you know, I wonder, I’m not sure and Do you have any idea, use statement word order in the embedded clause.',
        example: 'Do you know what time the match starts? / I wonder where Natalie lives.'
      }
    ],
    forms: [
      {
        id: 'affirmative',
        icon: 'Who',
        title: 'Subject and object questions',
        formula: 'subject question: who / what + verb · object question: who / what + auxiliary + subject + verb',
        example: 'Who ate the chocolates? / Who did you invite?',
        translation: 'The grammar changes according to the role of who / what in the clause.',
        note: 'Do not add do / does / did when who or what is already the subject.'
      },
      {
        id: 'negative',
        icon: '−?',
        title: 'Negative questions',
        formula: 'negative auxiliary + subject + main verb',
        example: 'Haven’t you done the homework? / Why didn’t you tell me?',
        translation: 'Negative questions often show that the speaker expected something different.',
        note: 'The contracted form is the normal spoken pattern: Didn’t you ...? Haven’t they ...?'
      },
      {
        id: 'question',
        icon: 'Prep',
        title: 'Questions with prepositions',
        formula: 'question word + auxiliary + subject + verb + preposition',
        example: 'Who are you waiting for? / Who is she talking to?',
        translation: 'Leaving the preposition at the end is standard in ordinary spoken and written English.',
        note: 'Preposition + whom is much more formal: To whom were you speaking?'
      },
      {
        id: 'short-answer',
        icon: '↪',
        title: 'Embedded questions',
        formula: 'introductory phrase + question word / if / whether + subject + verb',
        example: 'Could you tell me where the lift is? / Do you know if there are any tickets left?',
        translation: 'Inside an embedded question, use statement word order.',
        note: 'Do not use do / does / did or subject–verb inversion inside the embedded clause.'
      }
    ],
    contrast: {
      title: 'The patterns that cause the most B2 mistakes',
      intro: 'The same question word can require different structures depending on its grammatical role and whether the question is direct or embedded.',
      ordinary: {
        label: 'Direct question',
        verbs: 'inversion when needed',
        affirmative: 'What time does the match start?',
        negative: 'Why didn’t you come?',
        question: 'Who did the manager talk to?',
        rule: 'Use direct-question word order unless the question word itself is the subject.'
      },
      be: {
        label: 'Embedded question',
        verbs: 'statement word order',
        affirmative: 'Do you know what time the match starts?',
        negative: 'I’m not sure why he didn’t come.',
        question: 'Could you tell me who the manager talked to?',
        rule: 'The introductory phrase may be a question, but the embedded clause is not inverted.'
      }
    },
    questionBuilder: {
      title: 'Choose the structure before you build the question',
      pattern: [
        'Is who / what the subject? → no do / does / did',
        'Is it a direct object question? → use inversion',
        'Is it negative? → negative auxiliary before the subject',
        'Is it embedded? → statement word order',
        'Is there a preposition? → normally leave it at the end'
      ],
      example: 'Who repaired your car? → Who did you speak to? → Could you tell me who you spoke to?',
      translation: 'The main skill is recognising which structure the question requires.',
      note: 'This is why translating word-for-word into English often produces the wrong word order.'
    },
    memoryRule: {
      title: 'B2 checklist',
      steps: [
        'Subject question: Who called? not Who did call?',
        'Object question: Who did you call?',
        'Negative question: Haven’t you finished? / Why didn’t you ask?',
        'Preposition: Who are you waiting for?',
        'Embedded question: Could you tell me where he lives? not where does he live?',
        'Yes / no embedded question: use if or whether.'
      ]
    },
    commonMistakes: [
      {
        wrong: 'What did happen at the meeting?',
        right: 'What happened at the meeting?',
        reason: 'What is the subject of happened, so did is not needed.'
      },
      {
        wrong: 'For who are you waiting?',
        right: 'Who are you waiting for?',
        reason: 'In normal English, the preposition usually stays at the end.'
      },
      {
        wrong: 'Could you tell me where is the lift?',
        right: 'Could you tell me where the lift is?',
        reason: 'Embedded questions use statement word order.'
      },
      {
        wrong: 'Do you know are there any tickets left?',
        right: 'Do you know if there are any tickets left?',
        reason: 'Use if or whether for an embedded yes / no question.'
      }
    ],
    quizExercises: [
      {
        title: 'Identify the correct B2 pattern',
        instructions: 'Choose the correct question.',
        items: [
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Subject question',
            prompt: 'You are asking who performed the action.',
            options: ['Who repaired your car?', 'Who did repair your car?'],
            answer: 0
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Object question',
            prompt: 'You are asking about the person Jack is dating.',
            options: ['Who is Jack going out with?', 'Who Jack is going out with?'],
            answer: 0
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Negative question',
            prompt: 'You expected the homework to be finished.',
            options: ['Haven’t you done the homework?', 'You haven’t done the homework?'],
            answer: 0
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Embedded question',
            prompt: 'Choose the correct embedded question.',
            options: ['Could you tell me where the lift is?', 'Could you tell me where is the lift?'],
            answer: 0
          }
        ]
      },
      {
        title: 'Complete the structure',
        instructions: 'Write the missing word or words.',
        items: [
          {
            type: 'gaps',
            difficulty: 'Medium',
            skill: 'Object question',
            prompt: 'Complete the question.',
            segments: ['Who ', ' the manager talking to now?'],
            answers: ['is']
          },
          {
            type: 'gaps',
            difficulty: 'Medium',
            skill: 'Negative question',
            prompt: 'Complete the question.',
            segments: ['Why ', ' you tell me the truth?'],
            answers: [["didn't", "didn’t"]]
          },
          {
            type: 'gaps',
            difficulty: 'Medium',
            skill: 'Embedded question',
            prompt: 'Complete the sentence.',
            segments: ['I wonder where Natalie ', '.'],
            answers: ['lives']
          },
          {
            type: 'gaps',
            difficulty: 'Medium',
            skill: 'Embedded yes/no question',
            prompt: 'Complete the question.',
            segments: ['Do you know ', ' there are any tickets left?'],
            answers: [['if', 'whether']]
          }
        ]
      },
      {
        title: 'Choose the meaning and word order',
        instructions: 'Choose the form that fits the context.',
        items: [
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Subject vs object',
            prompt: 'You want to know the person who ate the chocolates.',
            options: ['Who ate the chocolates?', 'Who did eat the chocolates?'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Embedded question',
            prompt: 'Complete: Do you have any idea ___ ?',
            options: ['what Jamie does for a living', 'what does Jamie do for a living'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Preposition',
            prompt: 'Choose the natural neutral-English question.',
            options: ['Who are you waiting for?', 'For whom are you waiting?'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Negative question',
            prompt: 'You are surprised that somebody did not tell you.',
            options: ['Why didn’t you tell me?', 'Why you didn’t tell me?'],
            answer: 0
          }
        ]
      },
      {
        title: 'Build advanced questions',
        instructions: 'Put the words in the correct order.',
        items: [
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Subject question',
            prompt: 'your car / who / repaired / for you',
            tokens: ['Who', 'repaired', 'your car', 'for you'],
            answer: 'Who repaired your car for you?',
            acceptedAnswers: ['Who repaired your car for you?', 'Who repaired your car for you']
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Question with preposition',
            prompt: 'Jack / who / going out / is / with',
            tokens: ['Who', 'is', 'Jack', 'going out', 'with'],
            answer: 'Who is Jack going out with?',
            acceptedAnswers: ['Who is Jack going out with?', 'Who is Jack going out with']
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Embedded question',
            prompt: 'could you tell me / where / the lift / is',
            tokens: ['Could you tell me', 'where', 'the lift', 'is'],
            answer: 'Could you tell me where the lift is?',
            acceptedAnswers: ['Could you tell me where the lift is?', 'Could you tell me where the lift is']
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Embedded yes/no question',
            prompt: 'do you know / if / any tickets / there are / left',
            tokens: ['Do you know', 'if', 'there are', 'any tickets', 'left'],
            answer: 'Do you know if there are any tickets left?',
            acceptedAnswers: ['Do you know if there are any tickets left?', 'Do you know if there are any tickets left']
          }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-7-causative-have-get',
    order: 6,
    title: 'Causatives with have and get',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-7',
    page: 'grammar-topic.html?id=grammar-lesson-7-causative-have-get',
    passScore: 100,

    overview: {
      lead: 'These structures let you talk about arranging, persuading and making sure actions happen without simply saying that you personally do the action.',
      keyRule: 'Use have + person + base verb for arranging or instructing; get + person + to-infinitive when there is an idea of persuading, managing or arranging; get + thing + past participle when the result is more important than the person who does it.',
      subjects: ['have + person + base verb', 'get + person + to-infinitive', 'get + thing + past participle', 'agent vs result', 'causative meaning'],
      example: 'I’ll have Maya check it. / I got Maya to check it. / I got it checked.'
    },

    uses: [
      {
        icon: 'H',
        title: 'have someone do something',
        text: 'Use this when you arrange, ask or instruct a person to do something. The person is named and the next verb is the base form without to.',
        example: 'I’ll have Ben send the final file.'
      },
      {
        icon: 'G→',
        title: 'get someone to do something',
        text: 'Use this when you persuade, manage to convince, or arrange for a person to do something. The person is named and the next verb uses to.',
        example: 'I got Ben to stay for another hour.'
      },
      {
        icon: '✓',
        title: 'get something done',
        text: 'Use this when you focus on the completed result rather than the person doing the action. The object comes before the past participle.',
        example: 'We need to get the report checked today.'
      },
      {
        icon: '≠',
        title: 'The meaning changes with the structure',
        text: 'The three patterns can describe similar real-world situations, but they highlight different things: authority or arrangement, persuasion, or the final result.',
        example: 'I had Sara call him. / I got Sara to call him. / I got the call made before lunch.'
      }
    ],

    forms: [
      {
        id: 'affirmative',
        icon: 'H',
        title: 'have + person + base verb',
        formula: 'have + person + verb',
        example: 'The manager had the team revise the schedule.',
        translation: 'The manager arranged or instructed the team to do it.',
        note: 'Do not use to after the person: have the team revise, not have the team to revise.'
      },
      {
        id: 'negative',
        icon: 'G→',
        title: 'get + person + to-infinitive',
        formula: 'get + person + to + verb',
        example: 'We got the supplier to deliver it early.',
        translation: 'We persuaded or managed to arrange for the supplier to do it.',
        note: 'The to-infinitive is required here.'
      },
      {
        id: 'question',
        icon: '✓',
        title: 'get + thing + past participle',
        formula: 'get + object + past participle',
        example: 'I need to get the figures checked.',
        translation: 'The result is important; the person who checks them is not named.',
        note: 'The past participle describes what happens to the object: checked, repaired, translated, finished.'
      },
      {
        id: 'short-answer',
        icon: 'Focus',
        title: 'Choose by focus',
        formula: 'person + action OR object + result',
        example: 'Have Leo update it. / Get Leo to update it. / Get it updated.',
        translation: 'Choose the structure according to what you want to emphasize.',
        note: 'At B2, meaning and focus matter as much as the verb form.'
      }
    ],

    contrast: {
      title: 'What changes?',
      intro: 'The person or object after have/get tells you which pattern you are building.',
      ordinary: {
        label: 'Person is named',
        verbs: 'have + person + base verb / get + person + to-infinitive',
        affirmative: 'I had Zoe proofread it. / I got Zoe to proofread it.',
        negative: 'I didn’t have Zoe proofread it. / I couldn’t get Zoe to proofread it.',
        question: 'Can you have Zoe proofread it? / Can you get Zoe to proofread it?',
        rule: 'Have is more neutral for arranging or instructing; get often suggests extra effort, persuasion or successfully arranging something.'
      },
      be: {
        label: 'Result is central',
        verbs: 'get + object + past participle',
        affirmative: 'I got the report proofread.',
        negative: 'I didn’t get the report proofread.',
        question: 'Did you get the report proofread?',
        rule: 'The agent can be omitted because the important information is that the action was completed.'
      }
    },

    questionBuilder: {
      title: 'Build the right causative',
      pattern: [
        'Do I want to name the person? → yes: have/get + person',
        'Is it a neutral arrangement or instruction? → have + person + base verb',
        'Is there persuasion, effort or successful arranging? → get + person + to-infinitive',
        'Do I mainly care about the result? → get + object + past participle'
      ],
      example: 'I had Alex call them. → I got Alex to call them. → I got the call made.',
      translation: 'Start with the meaning you want, then choose the form.',
      note: 'Do not mechanically replace have with get: the verb pattern changes.'
    },

    memoryRule: {
      title: 'Three patterns to remember',
      steps: [
        'HAVE + PERSON + VERB: have Maya check it.',
        'GET + PERSON + TO + VERB: get Maya to check it.',
        'GET + THING + PAST PARTICIPLE: get it checked.',
        'After have + person, never add to.',
        'After get + person, to is required.',
        'After get + thing, use a past participle.'
      ]
    },

    commonMistakes: [
      {
        wrong: 'I had Sam to send the file.',
        right: 'I had Sam send the file.',
        reason: 'Have + person is followed by the base verb without to.'
      },
      {
        wrong: 'I got Sam send the file.',
        right: 'I got Sam to send the file.',
        reason: 'Get + person requires a to-infinitive.'
      },
      {
        wrong: 'I got the file to check.',
        right: 'I got the file checked.',
        reason: 'Get + thing takes a past participle when you mean that the action was completed.'
      },
      {
        wrong: 'I got my colleague checked the figures.',
        right: 'I got my colleague to check the figures.',
        reason: 'When a person is named after get, use to + verb.'
      }
    ],

    quizExercises: [
      {
        title: 'Meaning and focus',
        instructions: 'Choose the structure that best matches the situation.',
        items: [
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Arrangement',
            prompt: 'You are responsible for the project and assign the final check to Mia.',
            options: ['have someone do something', 'get someone to do something', 'get something done'],
            answer: 0
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Persuasion',
            prompt: 'A colleague initially refuses, but you persuade them to help.',
            options: ['have someone do something', 'get someone to do something', 'get something done'],
            answer: 1
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Result focus',
            prompt: 'The important point is that the laptop is repaired today.',
            options: ['have someone do something', 'get someone to do something', 'get something done'],
            answer: 2
          },
          {
            type: 'single',
            difficulty: 'Easy',
            skill: 'Instruction',
            prompt: 'A manager tells an assistant to move an appointment.',
            options: ['have someone do something', 'get someone to do something', 'get something done'],
            answer: 0
          }
        ]
      },

      {
        title: 'Complete the verb pattern',
        instructions: 'Choose the correct form.',
        items: [
          {
            type: 'select',
            difficulty: 'Medium',
            skill: 'Have + person',
            prompt: 'I’ll have Leo ___ the spreadsheet.',
            options: ['update', 'to update', 'updated'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Medium',
            skill: 'Get + person',
            prompt: 'We got the client ___ the revised date.',
            options: ['accept', 'to accept', 'accepted'],
            answer: 1
          },
          {
            type: 'select',
            difficulty: 'Medium',
            skill: 'Get + object',
            prompt: 'I need to get the contract ___ today.',
            options: ['sign', 'to sign', 'signed'],
            answer: 2
          },
          {
            type: 'select',
            difficulty: 'Medium',
            skill: 'Get + person',
            prompt: 'Can you get Noor ___ us the latest figures?',
            options: ['send', 'to send', 'sent'],
            answer: 1
          }
        ]
      },

      {
        title: 'Choose the natural sentence',
        instructions: 'Choose the sentence that expresses the situation correctly.',
        items: [
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Neutral arrangement',
            prompt: 'You arrange for your assistant to contact the venue.',
            options: ['I had my assistant contact the venue.', 'I had my assistant to contact the venue.'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Persuasion',
            prompt: 'You finally persuade a teammate to swap tasks.',
            options: ['I got my teammate to swap tasks.', 'I got my teammate swap tasks.'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Result focus',
            prompt: 'You arrange for the document to be translated.',
            options: ['I got the document translated.', 'I got the document to translate.'],
            answer: 0
          },
          {
            type: 'select',
            difficulty: 'Challenge',
            skill: 'Agent focus',
            prompt: 'You instruct an intern to collect the responses.',
            options: ['I had an intern collect the responses.', 'I got the responses collected by an intern.'],
            answer: 0
          }
        ]
      },

      {
        title: 'Build complete causative sentences',
        instructions: 'Put the parts in the correct order.',
        items: [
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Have + person',
            prompt: 'the final figures / I’ll / have / Maya / check',
            tokens: ['I’ll', 'have', 'Maya', 'check', 'the final figures'],
            answer: 'I’ll have Maya check the final figures.',
            acceptedAnswers: ['I’ll have Maya check the final figures.', "I'll have Maya check the final figures.", 'I’ll have Maya check the final figures', "I'll have Maya check the final figures"]
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Get + person',
            prompt: 'to stay / we / got / Dan / for another hour',
            tokens: ['We', 'got', 'Dan', 'to stay', 'for another hour'],
            answer: 'We got Dan to stay for another hour.',
            acceptedAnswers: ['We got Dan to stay for another hour.', 'We got Dan to stay for another hour']
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Get + object',
            prompt: 'before Friday / get / we need to / the draft / approved',
            tokens: ['We need to', 'get', 'the draft', 'approved', 'before Friday'],
            answer: 'We need to get the draft approved before Friday.',
            acceptedAnswers: ['We need to get the draft approved before Friday.', 'We need to get the draft approved before Friday']
          },
          {
            type: 'reorder',
            difficulty: 'Advanced',
            skill: 'Get + person',
            prompt: 'the supplier / to confirm / can you / get / the date',
            tokens: ['Can you', 'get', 'the supplier', 'to confirm', 'the date'],
            answer: 'Can you get the supplier to confirm the date?',
            acceptedAnswers: ['Can you get the supplier to confirm the date?', 'Can you get the supplier to confirm the date']
          }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-8-auxiliary-verbs',
    order: 7,
    title: 'Auxiliary verbs: advanced use',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-8',
    page: 'grammar-topic.html?id=grammar-lesson-8-auxiliary-verbs',
    passScore: 100,

    overview: {
      lead: 'Auxiliary verbs do more than form tenses. At B2, they also replace repeated verb phrases, form question tags, show agreement, and add emphasis.',
      keyRule: 'Choose the auxiliary that belongs to the original verb phrase: be, have, do, or a modal. Then keep the tense and polarity consistent.',
      subjects: ['ellipsis', 'question tags', 'So / Neither', 'short contrasting replies', 'emphatic do'],
      example: 'I loved the film, but my wife didn’t. / You’re coming, aren’t you? / So am I.'
    },

    uses: [
      {
        icon: '…',
        title: 'Avoid repetition / Не повторяем сказуемое',
        text: 'An auxiliary can replace a verb phrase that is already clear from context. / Вспомогательный глагол может заменить уже понятную часть сказуемого.',
        example: 'My mum can drive, but my dad can’t.'
      },
      {
        icon: 'Tag',
        title: 'Question tags / Разделительные вопросы',
        text: 'A positive statement normally takes a negative tag; a negative statement takes a positive tag. / После утвердительной части обычно идёт отрицательный хвостик и наоборот.',
        example: 'You haven’t seen him, have you?'
      },
      {
        icon: '=',
        title: 'Agreement / Согласие',
        text: 'Use So + auxiliary + subject after an affirmative statement, and Neither/Nor + auxiliary + subject after a negative one. / Для согласия выбираем тот же вспомогательный глагол.',
        example: 'I can swim. — So can I. / I don’t smoke. — Neither do I.'
      },
      {
        icon: '!',
        title: 'Contrast and emphasis / Контраст и усиление',
        text: 'A stressed auxiliary can correct or contradict an idea: I did reply; I do like it. / Ударный вспомогательный глагол подчёркивает, что действие действительно произошло или утверждение верно.',
        example: 'You didn’t call. — I did call!'
      }
    ],

    forms: [
      {
        id: 'affirmative',
        icon: 'be',
        title: 'With be',
        formula: 'be → am / is / are / was / were',
        example: 'She isn’t tired, but I am. / You’re Australian, aren’t you?',
        translation: 'Use the same form of be that fits the subject and tense. / Сохраняем время и выбираем форму be по подлежащему.',
        note: 'Do not add do when be is already the verb.'
      },
      {
        id: 'negative',
        icon: 'have',
        title: 'With perfect forms',
        formula: 'have → have / has / had',
        example: 'I’ve seen it, but he hasn’t. / You haven’t finished, have you?',
        translation: 'The auxiliary have carries the perfect tense. / В Present/Past Perfect используется have/has/had.',
        note: 'Do not replace perfect have with do.'
      },
      {
        id: 'question',
        icon: 'do',
        title: 'With ordinary present/past verbs',
        formula: 'do / does / did',
        example: 'I love the sea. — So do I. / He didn’t go, and neither did I.',
        translation: 'If there is no other auxiliary, use do/does/did. / Если другого вспомогательного глагола нет, используем do/does/did.',
        note: 'The main verb is omitted because it is already understood.'
      },
      {
        id: 'short-answer',
        icon: 'modal',
        title: 'With modal verbs',
        formula: 'can / could / will / would / should / must …',
        example: 'I can swim. — So can I. / You’ll be there, won’t you?',
        translation: 'Repeat the modal, not do. / Повторяется модальный глагол, а не do.',
        note: 'The auxiliary in the response or tag must match the modal in the original statement.'
      }
    ],

    contrast: {
      title: 'How the auxiliary is chosen / Как выбрать auxiliary',
      intro: 'Look inside the original verb phrase. / Сначала найдите вспомогательный или модальный глагол в исходном предложении.',
      ordinary: {
        label: 'No auxiliary in the statement',
        verbs: 'present simple / past simple',
        affirmative: 'I like it. — So do I.',
        negative: 'I didn’t go. — Neither did I.',
        question: 'You like it, don’t you?',
        rule: 'Supply do / does / did.'
      },
      be: {
        label: 'Auxiliary/modal already present',
        verbs: 'be, have, can, will, would …',
        affirmative: 'I’m tired. — So am I.',
        negative: 'I haven’t been there. — Neither have I.',
        question: 'You can drive, can’t you?',
        rule: 'Repeat the auxiliary/modal already present.'
      }
    },

    questionBuilder: {
      title: 'Question tag algorithm / Алгоритм question tag',
      pattern: ['statement', 'find auxiliary', 'reverse polarity', 'use pronoun'],
      example: 'You haven’t had another argument with him, have you?',
      translation: 'Negative statement → positive tag; him is not the subject, so the tag refers to you.',
      note: 'The tag repeats the subject as a pronoun and normally uses the same tense/modal as the statement.'
    },

    memoryRule: {
      title: 'B2 checklist / Проверка',
      steps: [
        'Find be / have / a modal. If there is none, use do / does / did.',
        'To avoid repetition, keep only the auxiliary when the rest is understood.',
        'Question tag: reverse positive ↔ negative and use a pronoun.',
        'Agreement: So + auxiliary + subject; Neither/Nor + auxiliary + subject.',
        'To correct someone, stress the auxiliary: I did reply! / I do like it!'
      ]
    },

    commonMistakes: [
      {
        wrong: 'I can swim. — So do I.',
        right: 'I can swim. — So can I.',
        reason: 'The response must repeat the modal can.'
      },
      {
        wrong: 'You haven’t finished, haven’t you?',
        right: 'You haven’t finished, have you?',
        reason: 'A negative statement normally takes a positive question tag.'
      },
      {
        wrong: 'I loved it, but my wife didn’t loved it.',
        right: 'I loved it, but my wife didn’t.',
        reason: 'The auxiliary did already carries the tense and replaces the repeated verb phrase.'
      },
      {
        wrong: 'I don’t like it. — So don’t I.',
        right: 'I don’t like it. — Neither do I.',
        reason: 'Use Neither/Nor for agreement with a negative statement.'
      }
    ],

    quizExercises: [
      {
        title: 'Choose the auxiliary',
        instructions: 'Choose the correct completion.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'Modal', prompt: 'I can drive, but my brother ___.', options: ['can’t', 'doesn’t', 'isn’t'], answer: 0 },
          { type: 'single', difficulty: 'Easy', skill: 'Perfect', prompt: 'I’ve seen the film, but Ella ___.', options: ['doesn’t', 'hasn’t', 'isn’t'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Past simple', prompt: 'I went out, but Leo ___.', options: ['wasn’t', 'didn’t', 'hadn’t'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Be', prompt: 'She isn’t worried, but I ___.', options: ['do', 'am', 'have'], answer: 1 }
        ]
      },
      {
        title: 'Question tags',
        instructions: 'Choose the correct tag.',
        items: [
          { type: 'select', difficulty: 'Medium', skill: 'Present be', prompt: 'You’re from here, ___?', options: ['aren’t you', 'don’t you', 'are you'], answer: 0 },
          { type: 'select', difficulty: 'Medium', skill: 'Present perfect', prompt: 'You haven’t called him, ___?', options: ['haven’t you', 'have you', 'did you'], answer: 1 },
          { type: 'select', difficulty: 'Medium', skill: 'Future', prompt: 'You’ll be back before midnight, ___?', options: ['will you', 'won’t you', 'don’t you'], answer: 1 },
          { type: 'select', difficulty: 'Medium', skill: 'Modal', prompt: 'You couldn’t help me, ___?', options: ['could you', 'couldn’t you', 'did you'], answer: 0 }
        ]
      },
      {
        title: 'Agree naturally',
        instructions: 'Choose the natural response.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Affirmative agreement', prompt: 'I’m good at languages.', options: ['So am I.', 'So do I.', 'Neither am I.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Negative agreement', prompt: 'I didn’t go out last night.', options: ['Neither did I.', 'Neither was I.', 'So did I.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Modal agreement', prompt: 'I can swim quite well.', options: ['So do I.', 'So can I.', 'Neither can I.'], answer: 1 },
          { type: 'select', difficulty: 'Challenge', skill: 'Conditional/modal agreement', prompt: 'I’d like to travel more.', options: ['So would I.', 'So do I.', 'Neither would I.'], answer: 0 }
        ]
      },
      {
        title: 'Build the response',
        instructions: 'Put the parts in the correct order.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Negative agreement', prompt: 'neither / have / I', tokens: ['Neither', 'have', 'I'], answer: 'Neither have I.', acceptedAnswers: ['Neither have I.', 'Neither have I'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Question tag', prompt: 'you / aren’t / are / from here / ?', tokens: ['You', 'aren’t', 'from here', 'are you?'], answer: 'You aren’t from here, are you?', acceptedAnswers: ['You aren’t from here, are you?', "You aren't from here, are you?"] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Emphasis', prompt: 'do / I / like / it', tokens: ['I', 'do', 'like', 'it'], answer: 'I do like it.', acceptedAnswers: ['I do like it.', 'I do like it'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Ellipsis', prompt: 'my wife / didn’t / but / I loved the book', tokens: ['I loved the book', 'but', 'my wife', 'didn’t'], answer: 'I loved the book, but my wife didn’t.', acceptedAnswers: ['I loved the book, but my wife didn’t.', "I loved the book, but my wife didn't."] }
        ]
      }
    ]
  },
  {
    id: 'grammar-lesson-8-double-comparatives',
    order: 8,
    title: 'The …, the … + comparatives',
    level: 'B2.1',
    status: 'available',
    linkedLessonId: 'lesson-8',
    page: 'grammar-topic.html?id=grammar-lesson-8-double-comparatives',
    passScore: 100,

    overview: {
      lead: 'This pattern connects two changing situations: when one thing increases or decreases, another thing changes with it.',
      keyRule: 'Use the + comparative in both parts. The word the is part of the structure; it does not mean the definite article here.',
      subjects: ['the + comparative', 'paired change', 'more / less', '-er forms', 'comparative word order'],
      example: 'The earlier we leave, the better our chances are.'
    },

    uses: [
      {
        icon: '↗↗',
        title: 'Both things increase / Оба показателя растут',
        text: 'One increase is connected with another increase. / Чем больше одно, тем больше другое.',
        example: 'The more you practise, the more confident you become.'
      },
      {
        icon: '↗↘',
        title: 'One rises, one falls / Одно растёт, другое уменьшается',
        text: 'Use less or a comparative with the opposite meaning. / Во второй части можно использовать less или сравнительную форму противоположного значения.',
        example: 'The more expensive the area, the less space you get.'
      },
      {
        icon: 'Adj',
        title: 'Adjective comparison / С прилагательными',
        text: 'Short adjectives usually take -er; longer adjectives usually use more. / Короткие прилагательные обычно получают -er, длинные — more.',
        example: 'The bigger the house, the longer it takes to clean.'
      },
      {
        icon: 'Irreg',
        title: 'Irregular comparatives / Неправильные формы',
        text: 'Use the normal irregular comparative forms: good → better, bad → worse, far → farther/further. / Неправильные comparative forms сохраняются.',
        example: 'The earlier we set off, the better.'
      }
    ],

    forms: [
      {
        id: 'affirmative',
        icon: 'A→B',
        title: 'Full clauses',
        formula: 'the + comparative + subject + verb, the + comparative + subject + verb',
        example: 'The later you go to bed, the more difficult it is to get up.',
        translation: 'Both parts can contain a full clause. / В обеих частях может быть полноценное предложение.',
        note: 'Do not drop the second the.'
      },
      {
        id: 'negative',
        icon: 'N',
        title: 'Comparative + noun',
        formula: 'the + comparative adjective + noun + subject + verb …',
        example: 'The more interesting the class, the more likely students are to learn.',
        translation: 'A comparative adjective can directly modify a noun. / Comparative adjective может стоять перед существительным.',
        note: 'Keep the noun immediately after the comparative adjective when they form one phrase.'
      },
      {
        id: 'question',
        icon: 'more',
        title: 'More / less + adjective',
        formula: 'the more/less + adjective, the more/less + adjective',
        example: 'The more qualified the person, the higher the salary.',
        translation: 'Longer adjectives normally use more/less. / Длинные прилагательные образуют comparative через more/less.',
        note: 'Do not add -er to long adjectives such as qualified or difficult.'
      },
      {
        id: 'short-answer',
        icon: '-er',
        title: 'Short adjective comparatives',
        formula: 'the + adjective-er …, the + adjective-er …',
        example: 'The bigger your house, the longer it takes to clean.',
        translation: 'Short adjectives normally take -er. / Короткие прилагательные обычно получают окончание -er.',
        note: 'Remember spelling changes: big → bigger; early → earlier.'
      }
    ],

    contrast: {
      title: 'This is correlation, not a normal two-item comparison',
      intro: 'The structure means “as X changes, Y changes”. / Конструкция показывает связанность двух изменений.',
      ordinary: {
        label: 'Normal comparative',
        verbs: 'compare A and B',
        affirmative: 'This house is bigger than mine.',
        negative: 'This route is less difficult than the other one.',
        question: 'Is this option better than that one?',
        rule: 'Usually uses than to compare two things.'
      },
      be: {
        label: 'The …, the … pattern',
        verbs: 'connect two changing situations',
        affirmative: 'The bigger the house, the longer it takes to clean.',
        negative: 'The more you rush, the less accurate you become.',
        question: '—',
        rule: 'No than: each half begins with the + comparative.'
      }
    },

    questionBuilder: {
      title: 'Word order / Порядок слов',
      pattern: ['the + comparative', 'subject', 'verb', ',', 'the + comparative', 'subject', 'verb'],
      example: 'The farther north you travel, the colder it gets.',
      translation: 'Each half has its own comparative phrase and clause.',
      note: 'The comparative phrase comes before the subject in each half.'
    },

    memoryRule: {
      title: 'B2 checklist / Проверка',
      steps: [
        'Use the before both comparative phrases.',
        'Choose the normal comparative form: earlier, better, bigger, more difficult, more likely.',
        'Use more/less with long adjectives; use -er with many short adjectives.',
        'Do not use than in this structure.',
        'Read the sentence as “as X changes, Y changes”.'
      ]
    },

    commonMistakes: [
      {
        wrong: 'More you practise, better you get.',
        right: 'The more you practise, the better you get.',
        reason: 'Both comparative phrases require the.'
      },
      {
        wrong: 'The more late you go to bed, the more difficult it is.',
        right: 'The later you go to bed, the more difficult it is.',
        reason: 'Late is a short adjective/adverb, so use later.'
      },
      {
        wrong: 'The more qualified the person, the more high the salary.',
        right: 'The more qualified the person, the higher the salary.',
        reason: 'High forms the comparative higher.'
      },
      {
        wrong: 'The bigger your house than the longer it takes.',
        right: 'The bigger your house, the longer it takes.',
        reason: 'Do not use than in the paired-comparative structure.'
      }
    ],

    quizExercises: [
      {
        title: 'Choose the correct form',
        instructions: 'Choose the natural paired comparative.',
        items: [
          { type: 'single', difficulty: 'Easy', skill: 'Short adjective', prompt: 'The ___ you leave, the less traffic you’ll meet.', options: ['early', 'earlier', 'more early'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Irregular', prompt: 'The more you practise, the ___ you get.', options: ['good', 'better', 'more good'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Long adjective', prompt: 'The ___ the task, the longer it takes.', options: ['difficulter', 'more difficult', 'most difficult'], answer: 1 },
          { type: 'single', difficulty: 'Easy', skill: 'Spelling', prompt: 'The ___ the room, the more people we can invite.', options: ['biger', 'bigger', 'more big'], answer: 1 }
        ]
      },
      {
        title: 'Complete both halves',
        instructions: 'Choose the correct comparative in each gap.',
        items: [
          { type: 'select', difficulty: 'Medium', skill: 'Correlation', prompt: 'The ___ you drive, the ___ the journey becomes.', options: ['faster … shorter', 'fast … short', 'more fast … more short'], answer: 0 },
          { type: 'select', difficulty: 'Medium', skill: 'Long adjective', prompt: 'The ___ the explanation, the ___ people are to remember it.', options: ['clearer … more likely', 'more clear … likelier', 'clearest … most likely'], answer: 0 },
          { type: 'select', difficulty: 'Medium', skill: 'Opposite direction', prompt: 'The more you prepare, the ___ nervous you feel.', options: ['less', 'least', 'little'], answer: 0 },
          { type: 'select', difficulty: 'Medium', skill: 'Irregular', prompt: 'The ___ the weather gets, the ___ I feel.', options: ['worse … worse', 'badder … badder', 'more bad … more bad'], answer: 0 }
        ]
      },
      {
        title: 'Spot the B2 pattern',
        instructions: 'Choose the correct sentence.',
        items: [
          { type: 'select', difficulty: 'Challenge', skill: 'Double the', prompt: 'Choose the correct sentence.', options: ['The more I read, the more I understand.', 'More I read, more I understand.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'No than', prompt: 'Choose the correct sentence.', options: ['The later we leave, the busier the roads will be.', 'The later we leave than the busier the roads will be.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'Comparative noun phrase', prompt: 'Choose the correct sentence.', options: ['The bigger the class, the harder it is to concentrate.', 'The class bigger, the harder it is to concentrate.'], answer: 0 },
          { type: 'select', difficulty: 'Challenge', skill: 'More likely', prompt: 'Choose the correct sentence.', options: ['The more relevant the example, the more likely students are to remember it.', 'The relevanter the example, the likelier students are to remember it.'], answer: 0 }
        ]
      },
      {
        title: 'Build the sentence',
        instructions: 'Put the parts in the correct order.',
        items: [
          { type: 'reorder', difficulty: 'Advanced', skill: 'Word order', prompt: 'you practise / the more / the easier / it becomes', tokens: ['The more', 'you practise', 'the easier', 'it becomes'], answer: 'The more you practise, the easier it becomes.', acceptedAnswers: ['The more you practise, the easier it becomes.', 'The more you practise, the easier it becomes'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Short comparatives', prompt: 'we leave / the earlier / the quieter / the roads will be', tokens: ['The earlier', 'we leave', 'the quieter', 'the roads will be'], answer: 'The earlier we leave, the quieter the roads will be.', acceptedAnswers: ['The earlier we leave, the quieter the roads will be.', 'The earlier we leave, the quieter the roads will be'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'More/less', prompt: 'you worry / the more / you sleep / the less', tokens: ['The more', 'you worry', 'the less', 'you sleep'], answer: 'The more you worry, the less you sleep.', acceptedAnswers: ['The more you worry, the less you sleep.', 'The more you worry, the less you sleep'] },
          { type: 'reorder', difficulty: 'Advanced', skill: 'Comparative phrase', prompt: 'the candidate is / the more qualified / the higher / the salary', tokens: ['The more qualified', 'the candidate is', 'the higher', 'the salary'], answer: 'The more qualified the candidate is, the higher the salary.', acceptedAnswers: ['The more qualified the candidate is, the higher the salary.', 'The more qualified the candidate is, the higher the salary'] }
        ]
      }
    ]
  }
];

// Homework 10: one shared grammar catalogue, no per-lesson scripts.
window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-10-present-perfect-simple-continuous",
  "order": 9,
  "title": "Present perfect simple vs present perfect continuous",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-10",
  "page": "grammar-topic.html?id=grammar-lesson-10-present-perfect-simple-continuous",
  "passScore": 100,
  "overview": {
    "lead": "Оба времени связывают прошлое с настоящим, но смещают внимание: результат / факт против процесса и длительности.",
    "keyRule": "Present Perfect Simple: have/has + V3. Present Perfect Continuous: have/has + been + V-ing. Выбор зависит от смысла и типа глагола.",
    "subjects": [
      "результат и завершённость",
      "процесс и длительность",
      "for / since",
      "How many? / How long?",
      "stative verbs"
    ],
    "example": "I’ve written three emails. / I’ve been writing emails all morning."
  },
  "uses": [
    {
      "icon": "✓",
      "title": "Результат и количество",
      "text": "Simple показывает полученный результат, число завершённых действий или значимый факт.",
      "example": "I’ve taken two tablets today."
    },
    {
      "icon": "↔",
      "title": "Процесс и длительность",
      "text": "Continuous показывает, чем человек занимался в течение периода; действие могло закончиться только что.",
      "example": "I’ve been waiting for the doctor for an hour."
    },
    {
      "icon": "⏱",
      "title": "Продолжительность до настоящего момента",
      "text": "В некоторых контекстах обе формы возможны, но Continuous сильнее акцентирует процесс.",
      "example": "I’ve lived here for five years. / I’ve been living here for five years."
    },
    {
      "icon": "≠",
      "title": "Глаголы состояния",
      "text": "know, believe, own, have (в значении владеть) обычно употребляются в Simple, даже с How long.",
      "example": "I’ve known my doctor for years."
    }
  ],
  "forms": [
    {
      "id": "affirmative",
      "icon": "+",
      "title": "Утверждение",
      "formula": "S + have/has + V3  |  S + have/has been + V-ing",
      "example": "She has recovered. / She has been recovering since Monday.",
      "translation": "Simple: выздоровела; Continuous: процесс восстановления длится.",
      "note": "has — только с he/she/it; have — с I/you/we/they."
    },
    {
      "id": "negative",
      "icon": "−",
      "title": "Отрицание",
      "formula": "S + haven’t/hasn’t + V3  |  S + haven’t/hasn’t been + V-ing",
      "example": "I haven’t slept well. / I haven’t been sleeping well lately.",
      "translation": "Simple: не выспался / не спал хорошо; Continuous: проблемы со сном продолжаются.",
      "note": "Отрицание относится к have/has, а не к V3 или V-ing."
    },
    {
      "id": "question",
      "icon": "?",
      "title": "Вопрос",
      "formula": "Have/Has + S + V3?  |  Have/Has + S + been + V-ing?",
      "example": "Have you called the doctor? / Have you been coughing all day?",
      "translation": "Первый вопрос — о результате звонка, второй — о длительном действии.",
      "note": "В вопросе have/has ставится перед подлежащим."
    },
    {
      "id": "short-answer",
      "icon": "↗",
      "title": "Краткий ответ",
      "formula": "Yes, I have. / No, she hasn’t.",
      "example": "Have you been feeling better? — Yes, I have.",
      "translation": "Краткие ответы строятся одинаково для обеих форм.",
      "note": "В ответе повторяем have/has, не been и не основной глагол."
    }
  ],
  "contrast": {
    "title": "Главное различие: итог или процесс",
    "intro": "Употребление определяется коммуникативным акцентом.",
    "ordinary": {
      "label": "Present Perfect Simple",
      "verbs": "Итог • факт • сколько раз",
      "affirmative": "I’ve finished the report.",
      "negative": "I haven’t finished the report.",
      "question": "Have you finished the report?",
      "rule": "Подходит для результата и количества завершённых действий."
    },
    "be": {
      "label": "Present Perfect Continuous",
      "verbs": "Процесс • длительность • причина видимого результата",
      "affirmative": "I’ve been working all morning.",
      "negative": "I haven’t been working today.",
      "question": "Have you been working all morning?",
      "rule": "Подходит для процесса, который длится или длился до недавнего момента."
    }
  },
  "questionBuilder": {
    "title": "Формула Present Perfect Continuous",
    "pattern": [
      "Subject",
      "have / has",
      "been",
      "V-ing",
      "(for / since / lately)"
    ],
    "example": "She has been feeling dizzy since this morning.",
    "translation": "Она испытывает головокружение с самого утра.",
    "note": "Порядок: подлежащее → have/has → been → глагол с -ing."
  },
  "memoryRule": {
    "title": "Как выбрать время",
    "steps": [
      "Результат или число действий → Simple.",
      "Процесс или длительность → Continuous.",
      "Глагол состояния (know, own, have в значении владения) → обычно Simple.",
      "For + период; since + начальный момент.",
      "Проверить V3 в Simple и been + V-ing в Continuous."
    ]
  },
  "commonMistakes": [
    {
      "wrong": "I have been knowing him for years.",
      "right": "I have known him for years.",
      "reason": "Know — stative verb; обычно не используется в Continuous."
    },
    {
      "wrong": "She has been written three emails.",
      "right": "She has written three emails.",
      "reason": "Для законченного количества используем have/has + V3."
    },
    {
      "wrong": "I have waiting for an hour.",
      "right": "I have been waiting for an hour.",
      "reason": "Continuous требует been + V-ing."
    },
    {
      "wrong": "He has had a fever since three days.",
      "right": "He has had a fever for three days.",
      "reason": "For — период времени; since — точка отсчёта."
    }
  ],
  "quizExercises": [
    {
      "title": "Выбери подходящее время",
      "instructions": "Ориентируйся на результат или процесс.",
      "items": [
        {
          "type": "single",
          "difficulty": "Easy",
          "skill": "Количество",
          "prompt": "I ___ three emails this morning.",
          "options": [
            "have written",
            "have been writing",
            "write"
          ],
          "answer": 0
        },
        {
          "type": "single",
          "difficulty": "Easy",
          "skill": "Видимый результат процесса",
          "prompt": "Why are your hands dirty? — I ___ the car.",
          "options": [
            "have washed",
            "have been washing",
            "washed"
          ],
          "answer": 1
        },
        {
          "type": "single",
          "difficulty": "Easy",
          "skill": "Количество посещений",
          "prompt": "She ___ to the doctor twice this week.",
          "options": [
            "has been going",
            "has gone",
            "goes"
          ],
          "answer": 1
        },
        {
          "type": "single",
          "difficulty": "Easy",
          "skill": "Длительное действие",
          "prompt": "He looks exhausted because he ___ all night.",
          "options": [
            "has studied",
            "has been studying",
            "is studying"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Формы и ограничения",
      "instructions": "Обрати внимание на for/since, глаголы состояния и части составной формы.",
      "items": [
        {
          "type": "select",
          "difficulty": "Medium",
          "skill": "Since",
          "prompt": "I’ve known her ___ 2019.",
          "options": [
            "for",
            "since",
            "during"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Medium",
          "skill": "Have в значении состояния",
          "prompt": "She ___ this pain for two days.",
          "options": [
            "has had",
            "has been having",
            "have had"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Medium",
          "skill": "Continuous + been",
          "prompt": "Have you ___ coughing since yesterday?",
          "options": [
            "be",
            "been",
            "being"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Medium",
          "skill": "Формула",
          "prompt": "They ___ for their test results for three hours.",
          "options": [
            "have been waiting",
            "has been waiting",
            "have waiting"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Тонкие различия B2",
      "instructions": "Выбери фразу, которая соответствует контексту.",
      "items": [
        {
          "type": "select",
          "difficulty": "Challenge",
          "skill": "Результат",
          "prompt": "Which sentence emphasizes a completed result?",
          "options": [
            "I’ve been reading the report.",
            "I’ve read the report."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Challenge",
          "skill": "Количество",
          "prompt": "Which sentence answers “How many patients?”",
          "options": [
            "She has been seeing patients.",
            "She has seen eight patients."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Challenge",
          "skill": "Stative",
          "prompt": "Which sentence is normally correct with a stative verb?",
          "options": [
            "I’ve known him for years.",
            "I’ve been knowing him for years."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Challenge",
          "skill": "Длительность",
          "prompt": "A cough started at 9 a.m. and is still continuing.",
          "options": [
            "I have been coughing since 9 a.m.",
            "I have coughed three times since 9 a.m."
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Собери предложение",
      "instructions": "Поставь части предложения в нужном порядке.",
      "items": [
        {
          "type": "reorder",
          "difficulty": "Advanced",
          "skill": "Word order",
          "prompt": "been / have / all day / feeling dizzy / I",
          "tokens": [
            "I",
            "have",
            "been",
            "feeling dizzy",
            "all day"
          ],
          "answer": "I have been feeling dizzy all day.",
          "acceptedAnswers": [
            "I have been feeling dizzy all day.",
            "I have been feeling dizzy all day"
          ]
        },
        {
          "type": "reorder",
          "difficulty": "Advanced",
          "skill": "Result",
          "prompt": "three times / the doctor / has / called / she",
          "tokens": [
            "She",
            "has",
            "called",
            "the doctor",
            "three times"
          ],
          "answer": "She has called the doctor three times.",
          "acceptedAnswers": [
            "She has called the doctor three times.",
            "She has called the doctor three times"
          ]
        },
        {
          "type": "reorder",
          "difficulty": "Advanced",
          "skill": "Duration",
          "prompt": "for two hours / waiting / been / we / have",
          "tokens": [
            "We",
            "have",
            "been",
            "waiting",
            "for two hours"
          ],
          "answer": "We have been waiting for two hours.",
          "acceptedAnswers": [
            "We have been waiting for two hours.",
            "We have been waiting for two hours"
          ]
        },
        {
          "type": "reorder",
          "difficulty": "Advanced",
          "skill": "Stative",
          "prompt": "he / has / for years / known / her",
          "tokens": [
            "He",
            "has",
            "known",
            "her",
            "for years"
          ],
          "answer": "He has known her for years.",
          "acceptedAnswers": [
            "He has known her for years.",
            "He has known her for years"
          ]
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-12-adjectives-as-nouns",
  "order": 10,
  "title": "Прилагательные в роли существительных",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-12",
  "page": "grammar-topic.html?id=grammar-lesson-12-adjectives-as-nouns",
  "passScore": 100,
  "overview": {
    "lead": "Некоторые прилагательные после the обозначают целую группу людей.",
    "keyRule": "the + adjective → группа людей; глагол во множественном числе.",
    "subjects": [],
    "example": "The elderly need support."
  },
  "uses": [],
  "forms": [],
  "commonMistakes": [],
  "quizExercises": [
    {
      "title": "Группы людей",
      "instructions": "Выбери грамматически правильный вариант.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "Артикль",
          "prompt": "The charity supports ___.",
          "options": [
            "elderly",
            "the elderly",
            "the elderlies"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "Согласование",
          "prompt": "The unemployed ___ looking for work.",
          "options": [
            "is",
            "are",
            "has"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "Множественное число",
          "prompt": "The injured ___ taken to hospital.",
          "options": [
            "was",
            "were",
            "is"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "Форма",
          "prompt": "She is helping ___.",
          "options": [
            "the deaf",
            "the deafs",
            "a deaf"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Национальности",
      "instructions": "Выбери название народа целиком.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ are known for their cuisine. (France)",
          "options": [
            "The French",
            "The Frenches",
            "Frenchs"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ speak several national languages. (Switzerland)",
          "options": [
            "The Swisses",
            "The Swiss",
            "The Switzerland"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ are celebrating a national holiday. (Japan)",
          "options": [
            "The Japan",
            "The Japaneses",
            "The Japanese"
          ],
          "answer": 2
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ have many regional dialects. (Portugal)",
          "options": [
            "The Portuguese",
            "The Portugueses",
            "The Portugal"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Один человек или группа?",
      "instructions": "Выбери форму, соответствующую смыслу.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I met ___ at the station. (one person)",
          "options": [
            "the French",
            "a French woman",
            "a French"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ need equal access to education. (people as a group)",
          "options": [
            "The disabled",
            "A disabled",
            "The disableds"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "He is ___ engineer. (from China)",
          "options": [
            "a Chinese",
            "the Chinese",
            "a Chinese person"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___ are moving into the new flats. (people from Canada)",
          "options": [
            "The Canadian",
            "The Canadians",
            "The Canadianes"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Преобразуй выражения",
      "instructions": "Напиши только выражение the + adjective (не всё предложение). Пример: rich people → the rich.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "young people →",
          "answer": "the young",
          "acceptedAnswers": [
            "the young"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "people who are blind →",
          "answer": "the blind",
          "acceptedAnswers": [
            "the blind"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "people who are unemployed →",
          "answer": "the unemployed",
          "acceptedAnswers": [
            "the unemployed"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "people who are injured →",
          "answer": "the injured",
          "acceptedAnswers": [
            "the injured"
          ],
          "placeholder": "Write the answer"
        }
      ]
    }
  ]
},
{
  "id": "grammar-lesson-12-adjective-order",
  "order": 11,
  "title": "Порядок прилагательных",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-12",
  "page": "grammar-topic.html?id=grammar-lesson-12-adjective-order",
  "passScore": 100,
  "overview": {
    "lead": "В английском языке несколько прилагательных перед существительным обычно идут в определённом порядке.",
    "keyRule": "Оценка → размер → возраст → форма → цвет → происхождение → материал → назначение → существительное.",
    "subjects": [],
    "example": "a beautiful long black silk dress"
  },
  "uses": [],
  "forms": [],
  "commonMistakes": [],
  "quizExercises": [
    {
      "title": "Основной порядок",
      "instructions": "Выбери естественный порядок прилагательных.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She bought ___.",
          "options": [
            "a woollen blue coat",
            "a blue woollen coat"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "He wore ___.",
          "options": [
            "an old lovely jacket",
            "a lovely old jacket"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I need ___.",
          "options": [
            "a large black bag",
            "a black large bag"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She has ___.",
          "options": [
            "a leather red belt",
            "a red leather belt"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Цвет, материал и рисунок",
      "instructions": "Выбери естественное сочетание.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a silk striped scarf",
            "a striped silk scarf"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a cotton sleeveless top",
            "a sleeveless cotton top"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a new grey suit",
            "a grey new suit"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a bright red woollen jumper",
            "a woollen red bright jumper"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Несколько признаков",
      "instructions": "Расположи признаки от оценки к более конкретным свойствам.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a lovely small Italian leather bag",
            "a leather small lovely Italian bag"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a wooden round table",
            "a round wooden table"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "an elegant long black dress",
            "a black elegant long dress"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "___",
          "options": [
            "a cotton white summer shirt",
            "a white cotton summer shirt"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Исправь порядок",
      "instructions": "Напиши только исправленное словосочетание целиком, включая артикль. Пример: a leather black bag → a black leather bag.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "a silk beautiful scarf",
          "answer": "a beautiful silk scarf",
          "acceptedAnswers": [
            "a beautiful silk scarf"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "a cotton green shirt",
          "answer": "a green cotton shirt",
          "acceptedAnswers": [
            "a green cotton shirt"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "an old ugly coat",
          "answer": "an ugly old coat",
          "acceptedAnswers": [
            "an ugly old coat"
          ],
          "placeholder": "Write the answer"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "a wooden small box",
          "answer": "a small wooden box",
          "acceptedAnswers": [
            "a small wooden box"
          ],
          "placeholder": "Write the answer"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-14-narrative-tenses",
  "order": 12,
  "title": "Повествовательные времена: Narrative tenses",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-14",
  "page": "grammar-topic.html?id=grammar-lesson-14-narrative-tenses",
  "passScore": 100,
  "overview": {
    "lead": "В рассказе о прошлом время показывает, что было фоном, что случилось и что произошло раньше.",
    "keyRule": "Past Simple — события; Past Continuous — фон; Past Perfect — более раннее действие; Past Perfect Continuous — процесс до прошлого момента.",
    "subjects": [],
    "example": "When I arrived, they had been waiting for an hour."
  },
  "uses": [],
  "forms": [],
  "commonMistakes": [],
  "quizExercises": [
    {
      "title": "Действия и фон",
      "instructions": "Выбери правильное время.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "When I arrived, the passengers ___ for their flight.",
          "options": [
            "waited",
            "were waiting"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I ___ my passport on the desk and went upstairs.",
          "options": [
            "left",
            "was leaving"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "While we ___ to the airport, it began to snow.",
          "options": [
            "drove",
            "were driving"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The gate opened and we ___.",
          "options": [
            "boarded",
            "were boarding"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Что произошло раньше?",
      "instructions": "Выбери форму, передающую последовательность событий.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "When we reached the gate, the plane ___. It was already in the air.",
          "options": [
            "left",
            "had left"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She couldn’t check in because she ___ her passport at home.",
          "options": [
            "had left",
            "was leaving"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "After he had collected his bag, he ___ a taxi.",
          "options": [
            "had taken",
            "took"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I recognised him because we ___ before.",
          "options": [
            "had met",
            "were meeting"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Past Perfect Simple или Continuous?",
      "instructions": "Выбери форму, которая лучше передаёт результат или длительность.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I was exhausted because I ___ all night.",
          "options": [
            "had been travelling",
            "had travelled to three cities"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "By the time we arrived, the staff ___ all the bags.",
          "options": [
            "had loaded",
            "had been loading"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The ground was wet because it ___ for hours.",
          "options": [
            "had been raining",
            "had stopped raining at dawn"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She ___ the tickets, so we could go straight to security.",
          "options": [
            "had printed",
            "had been printing"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "Самостоятельная форма",
      "instructions": "Впиши только нужную форму глагола. Пример: When he arrived, I ___ (already / leave). → had already left.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "We ___ (wait) for two hours when the gate finally opened. Use Past Perfect Continuous.",
          "answer": "had been waiting",
          "acceptedAnswers": [
            "had been waiting"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "When we arrived, the flight ___ (already / depart).",
          "answer": "had already departed",
          "acceptedAnswers": [
            "had already departed"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "I ___ (read) when the announcement interrupted me. Use Past Continuous.",
          "answer": "was reading",
          "acceptedAnswers": [
            "was reading"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The aircraft ___ (land) at 6 p.m. yesterday.",
          "answer": "landed",
          "acceptedAnswers": [
            "landed"
          ],
          "placeholder": "Write only the missing words"
        }
      ]
    }
  ]
},
{
  "id": "grammar-lesson-14-so-such-that",
  "order": 13,
  "title": "So / such … that",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-14",
  "page": "grammar-topic.html?id=grammar-lesson-14-so-such-that",
  "passScore": 100,
  "overview": {
    "lead": "So и such усиливают признак; that вводит следствие.",
    "keyRule": "so + adjective/adverb; such + (a/an) + adjective + noun; so much/many + noun",
    "subjects": [],
    "example": "It was such a long delay that we missed our flight."
  },
  "uses": [],
  "forms": [],
  "commonMistakes": [],
  "quizExercises": [
    {
      "title": "So: признак или наречие",
      "instructions": "Выбери нужную форму.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The plane was ___ noisy that I couldn’t sleep.",
          "options": [
            "so",
            "such",
            "such a"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She spoke ___ quietly that I couldn’t hear her.",
          "options": [
            "so",
            "such",
            "so much"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The queue was ___ long that we missed boarding.",
          "options": [
            "such",
            "so",
            "so many"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "He was ___ tired that he fell asleep at the gate.",
          "options": [
            "such a",
            "so",
            "so much"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Such: существительное",
      "instructions": "Учитывай число и исчисляемость существительного.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "It was ___ long flight that we needed a rest.",
          "options": [
            "so",
            "such",
            "such a"
          ],
          "answer": 2
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "There were ___ comfortable seats that we slept well.",
          "options": [
            "so",
            "such",
            "such a"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "We had ___ bad weather that the flight was cancelled.",
          "options": [
            "such",
            "such a",
            "so many"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "She told us ___ interesting story that everyone listened.",
          "options": [
            "such",
            "such an",
            "so"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Количество: many, much, few, little",
      "instructions": "Выбери выражение количества.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "There were ___ passengers that the queue reached the door.",
          "options": [
            "so much",
            "so many",
            "such many"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "We had ___ luggage that we needed two trolleys.",
          "options": [
            "so many",
            "so much",
            "such a"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "There were ___ seats left that we had to stand.",
          "options": [
            "so few",
            "so little",
            "such few"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "There was ___ time left that we had to run.",
          "options": [
            "so few",
            "so little",
            "such little"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "Заполни пропуск",
      "instructions": "Впиши только выражение so / such / such a / such an / so many / so much. Пример: ___ cold that … → so.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "It was ___ expensive ticket that I changed my mind.",
          "answer": "such an",
          "acceptedAnswers": [
            "such an"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "The flight was ___ smooth that I forgot I was flying.",
          "answer": "so",
          "acceptedAnswers": [
            "so"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "We had ___ turbulence that drinks spilled everywhere. (quantity: a large amount)",
          "answer": "so much",
          "acceptedAnswers": [
            "so much"
          ],
          "placeholder": "Write only the missing words"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "",
          "prompt": "They were ___ helpful people that we thanked them twice.",
          "answer": "such",
          "acceptedAnswers": [
            "such"
          ],
          "placeholder": "Write only the missing words"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-15-adverb-position",
  "order": 14,
  "title": "Положение наречий и обстоятельственных выражений",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-15",
  "page": "grammar-topic.html?id=grammar-lesson-15-adverb-position",
  "passScore": 100,
  "overview": {
    "lead": "Положение наречия зависит от его функции: частота, образ действия, степень, место, время или комментарий ко всему высказыванию.",
    "keyRule": "Частота — перед смысловым глаголом, но после be; образ действия — обычно после глагола/дополнения; степень — перед словом, которое усиливает; комментарий — часто в начале предложения.",
    "subjects": [],
    "example": "She is usually calm, but she spoke incredibly quickly yesterday."
  },
  "uses": [],
  "forms": [],
  "commonMistakes": [],
  "quizExercises": [
    {
      "title": "1 · Обычное положение",
      "instructions": "Выберите естественный нейтральный порядок слов.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "frequency and be",
          "prompt": "Which sentence has the usual neutral word order?",
          "options": [
            "She usually is late for work.",
            "She is usually late for work."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "mid-position",
          "prompt": "Which sentence has the usual neutral word order?",
          "options": [
            "I have never visited Dublin.",
            "I have visited never Dublin."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "adverb + object",
          "prompt": "Which sentence has the usual neutral word order?",
          "options": [
            "They speak fluently English.",
            "They speak English fluently."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "degree",
          "prompt": "Which sentence has the usual neutral word order?",
          "options": [
            "He was extremely tired.",
            "He was tired extremely."
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "2 · Поставьте наречие на место",
      "instructions": "Перепишите всё предложение, поставив слово в скобках на его обычное место.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "frequency",
          "prompt": "She is tired after work. (often)",
          "answer": "She is often tired after work.",
          "acceptedAnswers": [
            "She is often tired after work."
          ],
          "placeholder": "Write the complete sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "frequency with have",
          "prompt": "We have seen that film. (never)",
          "answer": "We have never seen that film.",
          "acceptedAnswers": [
            "We have never seen that film."
          ],
          "placeholder": "Write the complete sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "manner",
          "prompt": "He speaks French. (fluently)",
          "answer": "He speaks French fluently.",
          "acceptedAnswers": [
            "He speaks French fluently."
          ],
          "placeholder": "Write the complete sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "manner",
          "prompt": "The driver stopped the car. (carefully)",
          "answer": "The driver stopped the car carefully.",
          "acceptedAnswers": [
            "The driver stopped the car carefully.",
            "The driver carefully stopped the car."
          ],
          "placeholder": "Write the complete sentence"
        }
      ]
    },
    {
      "title": "3 · Значение и позиция",
      "instructions": "Выберите наиболее точный вариант по смыслу и правилу.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "hard vs hardly",
          "prompt": "Which sentence means «I can almost not hear you»?",
          "options": [
            "I can hear you hard.",
            "I can hardly hear you."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "comment",
          "prompt": "Which beginning expresses the speaker’s attitude to the whole event?",
          "options": [
            "Fortunately, nobody was hurt.",
            "Nobody was hurt fortunately quickly."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "frequency",
          "prompt": "Which sentence places the adverb of frequency naturally?",
          "options": [
            "He hardly ever eats out.",
            "He eats hardly ever out."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "time and manner",
          "prompt": "Which has a natural order for manner and time?",
          "options": [
            "She answered yesterday calmly.",
            "She answered calmly yesterday."
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "4 · Исправьте порядок слов",
      "instructions": "Напишите целое исправленное предложение.",
      "items": [
        {
          "type": "text",
          "difficulty": "Challenge",
          "skill": "hardly",
          "prompt": "I can understand hardly what he means.",
          "answer": "I can hardly understand what he means.",
          "acceptedAnswers": [
            "I can hardly understand what he means."
          ],
          "placeholder": "Write the complete corrected sentence"
        },
        {
          "type": "text",
          "difficulty": "Challenge",
          "skill": "sentence adverb",
          "prompt": "I lost yesterday my wallet, unfortunately.",
          "answer": "Unfortunately, I lost my wallet yesterday.",
          "acceptedAnswers": [
            "Unfortunately, I lost my wallet yesterday.",
            "I lost my wallet yesterday, unfortunately.",
            "I unfortunately lost my wallet yesterday."
          ],
          "placeholder": "Write the complete corrected sentence"
        },
        {
          "type": "text",
          "difficulty": "Challenge",
          "skill": "manner after object",
          "prompt": "They checked carefully the documents.",
          "answer": "They checked the documents carefully.",
          "acceptedAnswers": [
            "They checked the documents carefully.",
            "They carefully checked the documents."
          ],
          "placeholder": "Write the complete corrected sentence"
        },
        {
          "type": "text",
          "difficulty": "Challenge",
          "skill": "frequency after be",
          "prompt": "He always is nervous before exams.",
          "answer": "He is always nervous before exams.",
          "acceptedAnswers": [
            "He is always nervous before exams."
          ],
          "placeholder": "Write the complete corrected sentence"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-18-future-perfect",
  "order": 15,
  "title": "Future perfect: результат к моменту в будущем",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-18",
  "page": "grammar-topic.html?id=grammar-lesson-18-future-perfect",
  "passScore": 100,
  "overview": {
    "lead": "Future perfect показывает, что действие будет завершено к определённому моменту в будущем. Мы мысленно переносимся в эту будущую точку и смотрим назад: результат уже готов.",
    "keyRule": "will + have + V3 (past participle). Внимание: после will всегда have, а не has.",
    "subjects": [
      "will have + past participle",
      "by / by the time / before",
      "finished result",
      "contrast with future continuous"
    ],
    "example": "By 6 p.m., I’ll have finished the report. — К шести отчёт уже будет готов."
  },
  "uses": [
    {
      "icon": "Result",
      "title": "Завершение к будущему сроку",
      "text": "В фокусе результат к указанной будущей точке, а не продолжительность действия.",
      "example": "By Friday, she’ll have written the report."
    },
    {
      "icon": "Before",
      "title": "Раньше другого будущего события",
      "text": "К моменту, когда случится одно событие, другое уже закончится.",
      "example": "By the time we arrive, the film will have started."
    },
    {
      "icon": "Count",
      "title": "Количество к будущему моменту",
      "text": "Можно указать, сколько дел, часов или раз будет накоплено к сроку.",
      "example": "By tonight, I’ll have attended five meetings."
    },
    {
      "icon": "Predict",
      "title": "Предполагаемый результат",
      "text": "Форма может выражать ожидание: hopefully, probably, I think.",
      "example": "Hopefully, the rain will have stopped by lunchtime."
    }
  ],
  "forms": [
    {
      "id": "affirmative",
      "icon": "+",
      "title": "Утверждение",
      "formula": "subject + will have + past participle (V3)",
      "example": "They will have built the road by next summer.",
      "translation": "К следующему лету они уже построят дорогу.",
      "note": "У правильных глаголов V3 часто совпадает с -ed; у неправильных его нужно знать отдельно (built, gone, read)."
    },
    {
      "id": "negative",
      "icon": "-",
      "title": "Отрицание",
      "formula": "subject + won’t have + V3",
      "example": "I won’t have finished the report by Friday.",
      "translation": "К пятнице я ещё не закончу отчёт.",
      "note": "Отрицание относится к завершённости к сроку: не означает, что работа вообще не начнётся."
    },
    {
      "id": "question",
      "icon": "?",
      "title": "Общий вопрос",
      "formula": "Will + subject + have + V3 ...?",
      "example": "Will you have paid your mortgage by then?",
      "translation": "К тому времени ты уже выплатишь ипотеку?",
      "note": "Have не меняется по лицам: Will she have finished?"
    },
    {
      "id": "wh",
      "icon": "When?",
      "title": "Специальный вопрос",
      "formula": "Wh-word + will + subject + have + V3 ...?",
      "example": "How many books will you have read by December?",
      "translation": "Сколько книг ты прочтёшь к декабрю?",
      "note": "В вопросе сохраняется порядок will + подлежащее + have + V3."
    }
  ],
  "commonMistakes": [
    {
      "wrong": "She will has finished by Monday.",
      "correct": "She will have finished by Monday.",
      "explanation": "После will не бывает has; нужен базовый have."
    },
    {
      "wrong": "By 5, I will have finish.",
      "correct": "By 5, I will have finished.",
      "explanation": "Требуется третья форма: have + V3."
    },
    {
      "wrong": "By the time he will arrive, we’ll have left.",
      "correct": "By the time he arrives, we’ll have left.",
      "explanation": "В придаточном времени после by the time для будущего обычно Present Simple."
    },
    {
      "wrong": "At 6, I will have worked. (процесс в 6:00)",
      "correct": "At 6, I will be working.",
      "explanation": "Если в фокусе процесс, который будет идти в 6:00, нужен future continuous."
    }
  ],
  "quizExercises": [
    {
      "title": "1 · Узнай результат к сроку",
      "instructions": "Выберите форму или предложение, обозначающее завершение к указанному будущему моменту.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "form",
          "prompt": "Which is the future perfect form of finish?",
          "options": [
            "will be finishing",
            "will have finished",
            "have finished"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "result",
          "prompt": "By this evening, we ___ all the tickets.",
          "options": [
            "will have sold",
            "will be selling"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "meaning",
          "prompt": "Which sentence means the work will already be complete at 10?",
          "options": [
            "At 10, I’ll be writing the report.",
            "By 10, I’ll have written the report."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "before another event",
          "prompt": "By the time she arrives, he ___ for the airport.",
          "options": [
            "will have left",
            "will be leaving"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "2 · Образуйте future perfect",
      "instructions": "Впишите полную форму глагола в future perfect, включая will.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "regular participle",
          "prompt": "By tomorrow, we ___ (finish) the project.",
          "answer": "will have finished",
          "acceptedAnswers": [
            "will have finished"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "irregular participle",
          "prompt": "By Friday, she ___ (write) five emails.",
          "answer": "will have written",
          "acceptedAnswers": [
            "will have written"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "negative",
          "prompt": "I ___ (not read) the whole book by tonight.",
          "answer": "won't have read",
          "acceptedAnswers": [
            "won't have read",
            "will not have read"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "question",
          "prompt": "___ (you / send) the documents by six?",
          "answer": "Will you have sent",
          "acceptedAnswers": [
            "Will you have sent"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    },
    {
      "title": "3 · Употребите форму по ситуации",
      "instructions": "Заполните пропуск полной формой future perfect; ориентируйтесь на будущий срок.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "future-before-future",
          "prompt": "The concert starts at 8. You arrive at 9. The concert ___ (start) by the time you arrive.",
          "answer": "will have started",
          "acceptedAnswers": [
            "will have started"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "result",
          "prompt": "It’s 2026. The bridge is expected to be ready next year. By 2028, they ___ (build) the bridge.",
          "answer": "will have built",
          "acceptedAnswers": [
            "will have built"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "completion",
          "prompt": "Her train departs at 10. You reach the station at 10:30. By 10:30, she ___ (leave).",
          "answer": "will have left",
          "acceptedAnswers": [
            "will have left"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "quantity",
          "prompt": "After three more lessons, by the end of the month we ___ (have) eight lessons in total.",
          "answer": "will have had",
          "acceptedAnswers": [
            "will have had"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    },
    {
      "title": "4 · Исправьте ошибки",
      "instructions": "Напишите полное исправленное предложение, сохранив смысл будущего результата.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "have not has",
          "prompt": "She will has finished the exam by noon.",
          "answer": "She will have finished the exam by noon.",
          "acceptedAnswers": [
            "She will have finished the exam by noon."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "third form",
          "prompt": "They will have build the road by next summer.",
          "answer": "They will have built the road by next summer.",
          "acceptedAnswers": [
            "They will have built the road by next summer."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "time clause",
          "prompt": "By the time you will arrive, we will have eaten.",
          "answer": "By the time you arrive, we will have eaten.",
          "acceptedAnswers": [
            "By the time you arrive, we will have eaten."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "third form",
          "prompt": "Will she have wrote her essay by Friday?",
          "answer": "Will she have written her essay by Friday?",
          "acceptedAnswers": [
            "Will she have written her essay by Friday?"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-18-future-continuous",
  "order": 16,
  "title": "Future continuous: действие в процессе в будущем",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-18",
  "page": "grammar-topic.html?id=grammar-lesson-18-future-continuous",
  "passScore": 100,
  "overview": {
    "lead": "Future continuous представляет действие как процесс, который будет происходить в определённый момент в будущем. Мы как будто видим «кадр» из будущего.",
    "keyRule": "will + be + verb-ing. В отрицании — won’t be + -ing. В вопросе Will + подлежащее + be + -ing?",
    "subjects": [
      "will be + -ing",
      "at this time tomorrow",
      "expected arrangements",
      "polite questions",
      "contrast with future perfect"
    ],
    "example": "This time tomorrow, I’ll be travelling to Scotland. — Завтра в это время я буду ехать в Шотландию."
  },
  "uses": [
    {
      "icon": "At",
      "title": "Процесс в конкретный будущий момент",
      "text": "Событие будет в процессе в будущем: в 8 часов, завтра утром, в это же время через неделю.",
      "example": "At 8 tomorrow, I’ll be driving to Manchester."
    },
    {
      "icon": "Plan",
      "title": "Ожидаемый ход событий или договорённость",
      "text": "Описывает то, что ожидается по плану или естественному расписанию, без акцента на решение сейчас.",
      "example": "I’ll be meeting the client on Thursday."
    },
    {
      "icon": "Polite",
      "title": "Нейтральные и вежливые вопросы о планах",
      "text": "Will you be…? часто звучит менее настойчиво, чем прямое Will you…?, особенно когда выясняем чужие планы.",
      "example": "Will you be going to the supermarket later?"
    },
    {
      "icon": "Compare",
      "title": "Действие всё ещё идёт, а не завершено",
      "text": "At 2:00 — процесс; by 2:00 — завершённость. Контекст важнее самого маркера.",
      "example": "At two, we’ll be having lunch. By two, we’ll have had lunch."
    }
  ],
  "forms": [
    {
      "id": "affirmative",
      "icon": "+",
      "title": "Утверждение",
      "formula": "subject + will be + verb-ing",
      "example": "He will be working at six.",
      "translation": "В шесть он будет работать.",
      "note": "После will идёт be, затем -ing: will be driving, will be reading."
    },
    {
      "id": "negative",
      "icon": "-",
      "title": "Отрицание",
      "formula": "subject + won’t be + verb-ing",
      "example": "I won’t be sleeping at eight.",
      "translation": "В восемь я не буду спать.",
      "note": "Не пишем won’t being или will not be sleep."
    },
    {
      "id": "question",
      "icon": "?",
      "title": "Общий вопрос",
      "formula": "Will + subject + be + verb-ing ...?",
      "example": "Will you be using the car tomorrow?",
      "translation": "Ты завтра будешь пользоваться машиной?",
      "note": "Вопрос касается плана или ожидаемого процесса."
    },
    {
      "id": "wh",
      "icon": "Where?",
      "title": "Специальный вопрос",
      "formula": "Wh-word + will + subject + be + verb-ing ...?",
      "example": "Where will you be staying next weekend?",
      "translation": "Где ты будешь останавливаться в следующие выходные?",
      "note": "Ставим will перед подлежащим, be и -ing остаются после него."
    }
  ],
  "commonMistakes": [
    {
      "wrong": "At seven, she will be cook.",
      "correct": "At seven, she will be cooking.",
      "explanation": "После be обязателен глагол с -ing."
    },
    {
      "wrong": "Will you being working tomorrow?",
      "correct": "Will you be working tomorrow?",
      "explanation": "После will ставится be, а -ing добавляется к смысловому глаголу."
    },
    {
      "wrong": "By the time I arrive, they will be finished the road. (построят)",
      "correct": "By the time I arrive, they will have finished the road.",
      "explanation": "Завершённый результат к сроку требует future perfect, не future continuous."
    },
    {
      "wrong": "I’ll be knowing the answer by then.",
      "correct": "I’ll know the answer by then.",
      "explanation": "Know — статический глагол; обычно не используют в continuous, когда означает «знать»."
    }
  ],
  "quizExercises": [
    {
      "title": "1 · Выберите процесс",
      "instructions": "Выберите грамматически правильную форму или значение future continuous.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "form",
          "prompt": "Which is the future continuous form of drive?",
          "options": [
            "will have driven",
            "will be driving",
            "will drive"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "future moment",
          "prompt": "This time tomorrow, they ___ over the Atlantic.",
          "options": [
            "will be flying",
            "will have flown"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "meaning",
          "prompt": "What does 'At nine, I’ll be studying' emphasise?",
          "options": [
            "An action in progress at nine",
            "A completed action before nine"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "polite question",
          "prompt": "Which is a neutral question about someone's plans?",
          "options": [
            "Will you be using the computer later?",
            "Will you have using the computer later?"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "2 · Образуйте future continuous",
      "instructions": "Впишите полную форму глагола в future continuous, включая will.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "verb-ing",
          "prompt": "At six tomorrow, she ___ (travel) to London.",
          "answer": "will be travelling",
          "acceptedAnswers": [
            "will be travelling",
            "will be traveling"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "negative",
          "prompt": "Tomorrow morning, I ___ (not work).",
          "answer": "won't be working",
          "acceptedAnswers": [
            "won't be working",
            "will not be working"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "question",
          "prompt": "___ (you / study) at eight this evening?",
          "answer": "Will you be studying",
          "acceptedAnswers": [
            "Will you be studying"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "process",
          "prompt": "At lunchtime, we ___ (have) a meeting.",
          "answer": "will be having",
          "acceptedAnswers": [
            "will be having"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    },
    {
      "title": "3 · Процесс или план?",
      "instructions": "Впишите полную форму future continuous, которая подходит по ситуации.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "future moment",
          "prompt": "Please don’t phone at ten. I ___ (sleep).",
          "answer": "will be sleeping",
          "acceptedAnswers": [
            "will be sleeping"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "future moment",
          "prompt": "This time next week, they ___ (ski) in the Alps.",
          "answer": "will be skiing",
          "acceptedAnswers": [
            "will be skiing"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "expected arrangement",
          "prompt": "I ___ (see) our manager on Friday as part of my usual schedule.",
          "answer": "will be seeing",
          "acceptedAnswers": [
            "will be seeing"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "polite question",
          "prompt": "___ (you / go) to the supermarket later? I only want to know your plans.",
          "answer": "Will you be going",
          "acceptedAnswers": [
            "Will you be going"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    },
    {
      "title": "4 · Исправьте ошибки",
      "instructions": "Напишите полное грамматически правильное предложение.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "verb-ing",
          "prompt": "Tomorrow at noon, I will be drive to Manchester.",
          "answer": "Tomorrow at noon, I will be driving to Manchester.",
          "acceptedAnswers": [
            "Tomorrow at noon, I will be driving to Manchester."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "be not being",
          "prompt": "Will you being travelling on Saturday?",
          "answer": "Will you be travelling on Saturday?",
          "acceptedAnswers": [
            "Will you be travelling on Saturday?",
            "Will you be traveling on Saturday?"
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "negative",
          "prompt": "I won't being watching TV tonight.",
          "answer": "I won't be watching TV tonight.",
          "acceptedAnswers": [
            "I won't be watching TV tonight.",
            "I will not be watching TV tonight."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "will be",
          "prompt": "This time tomorrow, she will being working.",
          "answer": "This time tomorrow, she will be working.",
          "acceptedAnswers": [
            "This time tomorrow, she will be working."
          ],
          "placeholder": "Write the missing form or the complete sentence as instructed"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-21-zero-conditional",
  "order": 17,
  "title": "Zero conditional: факты и закономерности",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-21",
  "page": "grammar-topic.html?id=grammar-lesson-21-zero-conditional",
  "passScore": 100,
  "overview": {
    "lead": "Zero conditional говорит о повторяющейся закономерности: при выполнении условия обычно происходит результат. Здесь нет обещания о конкретном будущем.",
    "keyRule": "If / When + Present Simple, Present Simple. Можно переставлять части; при if в начале перед главной частью нужна запятая.",
    "subjects": [
      "general facts and habits",
      "if / when",
      "present simple in both clauses",
      "exceptions: present continuous inside if"
    ],
    "example": "Plants die if they don't get enough water. — Растения гибнут, если им не хватает воды."
  },
  "uses": [
    {
      "icon": "Fact",
      "title": "Общие закономерности",
      "text": "Причинно-следственная связь, которая считается общей истиной; действие не привязано к одному событию.",
      "example": "If plants don't get enough water, they die."
    },
    {
      "icon": "Habit",
      "title": "Повторяющиеся реакции",
      "text": "Ситуация возникает неоднократно: когда условие выполняется, человек обычно реагирует определённо.",
      "example": "My sister doesn't answer her phone if she's watching a film."
    },
    {
      "icon": "Rule",
      "title": "Правила и процессы",
      "text": "Описываем типичный результат, а не единичное обещание.",
      "example": "If you eat too many calories, you put on weight."
    },
    {
      "icon": "When",
      "title": "If или when",
      "text": "When подчёркивает момент, в который регулярно происходит событие; if выражает условие, которое может возникнуть.",
      "example": "When it's cold, the lake freezes. / If it gets cold, the lake freezes."
    }
  ],
  "forms": [
    {
      "id": "affirmative",
      "icon": "+",
      "title": "Общий факт",
      "formula": "If + present simple, present simple",
      "example": "If you heat ice, it melts.",
      "translation": "Если нагреть лёд, он тает.",
      "note": "Можно начать с результата: Ice melts if you heat it."
    },
    {
      "id": "negative",
      "icon": "−",
      "title": "Отрицание",
      "formula": "If + don't / doesn't + infinitive, present simple",
      "example": "Plants die if they don't get enough water.",
      "translation": "Растения погибают без достаточного количества воды.",
      "note": "После doesn't — начальная форма: doesn't get, а не doesn't gets."
    },
    {
      "id": "habit",
      "icon": "↻",
      "title": "Обычное поведение",
      "formula": "present simple + if + subject + present simple / present continuous",
      "example": "She doesn't answer if she's watching TV.",
      "translation": "Она обычно не отвечает, если в этот момент смотрит телевизор.",
      "note": "Zero conditional определяется смыслом повторяемости; придаточное может содержать Present Continuous."
    },
    {
      "id": "question",
      "icon": "?",
      "title": "Вопрос",
      "formula": "What happens if + present simple?",
      "example": "What happens if you miss a dose?",
      "translation": "Что происходит, если пропустить дозу?",
      "note": "Нельзя механически добавлять will в обе части."
    }
  ],
  "commonMistakes": [
    {
      "wrong": "If I am tired, I will always feel sleepy. (описание общей закономерности)",
      "correct": "If I'm tired, I always feel sleepy.",
      "explanation": "В zero conditional речь об общей привычной реакции, поэтому обычно Present Simple в результате."
    },
    {
      "wrong": "Plants die if they doesn't get enough water.",
      "correct": "Plants die if they don't get enough water.",
      "explanation": "Для they используется don't, не doesn't."
    },
    {
      "wrong": "If she watches a film, she don't answer.",
      "correct": "If she watches a film, she doesn't answer.",
      "explanation": "Для she в Present Simple — doesn't + основная форма глагола."
    },
    {
      "wrong": "If you will eat too much, you put on weight.",
      "correct": "If you eat too much, you put on weight.",
      "explanation": "В условии о закономерности обычно Present Simple."
    }
  ],
  "quizExercises": [
    {
      "title": "1 · Факт или отдельное будущее?",
      "instructions": "Выбери предложение с повторяющейся закономерностью.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "fact",
          "prompt": "Which expresses a general fact?",
          "options": [
            "If you heat water to 100°C at standard pressure, it boils.",
            "If it rains tomorrow, I'll take an umbrella."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present form",
          "prompt": "If you ___ too many calories, you put on weight.",
          "options": [
            "eat",
            "will eat",
            "ate"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "habit",
          "prompt": "Choose the zero conditional.",
          "options": [
            "If my bus doesn't come soon, I'll get a taxi.",
            "If I don't sleep enough, I usually feel tired."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "habit",
          "prompt": "A habitual reaction: My sister ___ if she's watching a film.",
          "options": [
            "won't answer",
            "doesn't answer"
          ],
          "answer": 1
        }
      ]
    },
    {
      "title": "2 · Поставьте правильную форму",
      "instructions": "Напиши только пропущенную форму глагола.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "present negative",
          "prompt": "Plants die if they ___ (not get) enough water.",
          "answer": "don't get",
          "acceptedAnswers": [
            "don't get",
            "do not get"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "be",
          "prompt": "Some dogs bite if they ___ (be) scared.",
          "answer": "are",
          "acceptedAnswers": [
            "are"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "fact",
          "prompt": "If you ___ (eat) too much, you put on weight.",
          "answer": "eat",
          "acceptedAnswers": [
            "eat"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "subject-verb agreement",
          "prompt": "She ___ (not answer) when she is busy.",
          "answer": "doesn't answer",
          "acceptedAnswers": [
            "doesn't answer",
            "does not answer"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    },
    {
      "title": "3 · Различайте смысл",
      "instructions": "Выберите самое точное описание функции условия.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "first vs zero",
          "prompt": "If the bus doesn't come soon, I'll get a taxi.",
          "options": [
            "Zero: recurring fact",
            "First: one possible future situation"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "habit",
          "prompt": "If my husband doesn't leave before 7.30, he gets caught in the rush-hour traffic.",
          "options": [
            "A repeated pattern",
            "A one-time promise"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "fact",
          "prompt": "If the sun goes down, it gets dark.",
          "options": [
            "A recurring fact",
            "A prediction about a specific tomorrow"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "continuous in if",
          "prompt": "If you aren't feeling well, you stay at home. (speaker's regular habit)",
          "options": [
            "Zero conditional",
            "Second conditional"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "4 · Исправьте форму",
      "instructions": "Напишите целое правильное предложение.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "agreement",
          "prompt": "If plants doesn't get water, they die.",
          "answer": "If plants don't get water, they die.",
          "acceptedAnswers": [
            "If plants don't get water, they die.",
            "If plants do not get water, they die."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "tense",
          "prompt": "If you will eat too much, you put on weight.",
          "answer": "If you eat too much, you put on weight.",
          "acceptedAnswers": [
            "If you eat too much, you put on weight."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "agreement",
          "prompt": "My sister don't answer her phone if she's watching a film.",
          "answer": "My sister doesn't answer her phone if she's watching a film.",
          "acceptedAnswers": [
            "My sister doesn't answer her phone if she's watching a film.",
            "My sister does not answer her phone if she is watching a film."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "present agreement",
          "prompt": "When it rain, the roads get wet.",
          "answer": "When it rains, the roads get wet.",
          "acceptedAnswers": [
            "When it rains, the roads get wet."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-21-first-conditional",
  "order": 18,
  "title": "First conditional: реальная возможность в будущем",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-21",
  "page": "grammar-topic.html?id=grammar-lesson-21-first-conditional",
  "passScore": 100,
  "overview": {
    "lead": "First conditional описывает реальную или возможную ситуацию в будущем и её вероятный результат. Условие ещё не обязательно выполнено.",
    "keyRule": "If + Present Simple, will + infinitive (без to). В части с if обычно не ставим will для будущего; возможны другие настоящие формы, если они нужны по смыслу.",
    "subjects": [
      "real future condition",
      "if + present, will + base form",
      "can / might / imperative as result",
      "present continuous and present perfect in if clause"
    ],
    "example": "If the bus doesn't come soon, I'll get a taxi. — Если автобус скоро не придёт, я возьму такси."
  },
  "uses": [
    {
      "icon": "If",
      "title": "Реальная будущая возможность",
      "text": "Говорим, что сделаем, если в будущем выполнится условие.",
      "example": "If Justin cooks dinner tonight, Karen will be delighted."
    },
    {
      "icon": "Will",
      "title": "Результат с will",
      "text": "В главной части will обозначает ожидаемое следствие условия.",
      "example": "I'll stay at a friend's house if I miss the last train."
    },
    {
      "icon": "Can",
      "title": "Can / may / might вместо will",
      "text": "Результат может выражать возможность, разрешение, совет или вероятность.",
      "example": "If you're over 18, you can vote."
    },
    {
      "icon": "Do",
      "title": "Повелительное наклонение",
      "text": "В главной части может стоять инструкция или просьба.",
      "example": "Bring your swimsuit if you want to use the pool."
    }
  ],
  "forms": [
    {
      "id": "positive",
      "icon": "+",
      "title": "Условие → результат",
      "formula": "If + present simple, subject + will + verb",
      "example": "If it rains tomorrow, we'll stay inside.",
      "translation": "Если завтра пойдёт дождь, останемся дома.",
      "note": "Это реальное условие, не гипотетическое if + past."
    },
    {
      "id": "reverse",
      "icon": "↔",
      "title": "Результат → условие",
      "formula": "subject + will + verb + if + present simple",
      "example": "I'll get a taxi if the bus doesn't come.",
      "translation": "Я возьму такси, если автобус не придёт.",
      "note": "Без запятой, когда if-clause в конце, если нет отдельной интонационной паузы."
    },
    {
      "id": "negative",
      "icon": "−",
      "title": "Отрицание в условии",
      "formula": "If + subject + don't / doesn't + verb, ... will ...",
      "example": "If we don't sell the house, we won't move.",
      "translation": "Если не продадим дом, не переедем.",
      "note": "Отрицание результата: won't + verb (не won't to + verb)."
    },
    {
      "id": "variants",
      "icon": "More",
      "title": "Другие формы настоящего в if-clause",
      "formula": "If + present continuous / present perfect, will ...",
      "example": "If you haven't read the book yet, I'll buy you a copy.",
      "translation": "Если ты ещё не прочитал книгу, куплю тебе экземпляр.",
      "note": "Present Perfect делает акцент на результате к моменту в будущем; Present Continuous — на ситуации в процессе."
    }
  ],
  "commonMistakes": [
    {
      "wrong": "If he will come, I'll call you.",
      "correct": "If he comes, I'll call you.",
      "explanation": "Для обычного условия о будущем после if нужен Present Simple, а не will."
    },
    {
      "wrong": "If I miss the last train, I stay with a friend. (единичная ситуация сегодня)",
      "correct": "If I miss the last train tonight, I'll stay with a friend.",
      "explanation": "Will подчёркивает план на конкретную будущую ситуацию."
    },
    {
      "wrong": "If you don't take an umbrella, you will gets wet.",
      "correct": "If you don't take an umbrella, you'll get wet.",
      "explanation": "После will — начальная форма get."
    },
    {
      "wrong": "If she hasn't read the book, I won't buy it. (когда хотим сказать, что купим)",
      "correct": "If she hasn't read the book, I'll buy her a copy.",
      "explanation": "Отрицание в if-clause не требует отрицания в результате; смысл важнее внешней формы."
    }
  ],
  "quizExercises": [
    {
      "title": "1 · Реальное будущее",
      "instructions": "Выберите грамматически и логически подходящую конструкцию.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "no will after if",
          "prompt": "If he ___ late tonight, I'll wait for him.",
          "options": [
            "is",
            "will be",
            "was"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "future consequence",
          "prompt": "If we don't sell our house, we ___ .",
          "options": [
            "won't move",
            "don't move yesterday",
            "didn't move"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "future possibility",
          "prompt": "Choose the first conditional.",
          "options": [
            "If water freezes, it expands.",
            "If it freezes tonight, we'll cancel the trip."
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present perfect",
          "prompt": "Which if-clause describes a finished event?",
          "options": [
            "If you've finished the book, I'll lend you another.",
            "If you will finish the book, I lend you another."
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "2 · Образуйте глагольную форму",
      "instructions": "Напишите только правильную форму глагола.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "present negative",
          "prompt": "If the bus ___ (not come) soon, I'll get a taxi.",
          "answer": "doesn't come",
          "acceptedAnswers": [
            "doesn't come",
            "does not come"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "will result",
          "prompt": "If Justin cooks tonight, Karen ___ (be) delighted.",
          "answer": "will be",
          "acceptedAnswers": [
            "will be",
            "'ll be"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "result",
          "prompt": "If I miss the last train, I ___ (stay) with a friend.",
          "answer": "will stay",
          "acceptedAnswers": [
            "will stay",
            "'ll stay",
            "’ll stay"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "present perfect",
          "prompt": "If you ___ (not read) the book yet, I'll buy it for you.",
          "answer": "haven't read",
          "acceptedAnswers": [
            "haven't read",
            "have not read"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    },
    {
      "title": "3 · Выберите смысл",
      "instructions": "Определите, почему выбрана такая форма.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "imperative",
          "prompt": "Bring your swimsuit if you want to use the pool.",
          "options": [
            "The main clause is an imperative.",
            "The main clause must contain will."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "modal",
          "prompt": "If you are 18 or over, you can vote.",
          "options": [
            "Can expresses ability/permission.",
            "Can always means past tense."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "continuous in if",
          "prompt": "If she is studying, don't interrupt her.",
          "options": [
            "Present continuous shows an ongoing situation.",
            "Present continuous is forbidden after if."
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "contrast",
          "prompt": "If he doesn't leave before 7.30, he gets caught in traffic. (regularly)",
          "options": [
            "Zero conditional — a regular pattern.",
            "First conditional — a one-time future plan."
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "4 · Исправьте предложение",
      "instructions": "Напишите всё предложение без грамматических ошибок.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "no will after if",
          "prompt": "If he will come soon, I'll call you.",
          "answer": "If he comes soon, I'll call you.",
          "acceptedAnswers": [
            "If he comes soon, I'll call you."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "will + infinitive",
          "prompt": "If it rains, we will stays home.",
          "answer": "If it rains, we will stay home.",
          "acceptedAnswers": [
            "If it rains, we will stay home."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "present simple",
          "prompt": "If she don't answer, I'll text her.",
          "answer": "If she doesn't answer, I'll text her.",
          "acceptedAnswers": [
            "If she doesn't answer, I'll text her.",
            "If she does not answer, I'll text her."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "future result",
          "prompt": "If I miss the last train tonight I stay at a friend's house.",
          "answer": "If I miss the last train tonight, I'll stay at a friend's house.",
          "acceptedAnswers": [
            "If I miss the last train tonight, I'll stay at a friend's house.",
            "If I miss the last train tonight, I will stay at a friend's house."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    }
  ]
});

window.GRAMMAR_DATA.push({
  "id": "grammar-lesson-21-future-time-clauses",
  "order": 19,
  "title": "Future time clauses: when, as soon as, until, unless, in case",
  "level": "B2.1",
  "status": "available",
  "linkedLessonId": "lesson-21",
  "page": "grammar-topic.html?id=grammar-lesson-21-future-time-clauses",
  "passScore": 100,
  "overview": {
    "lead": "В предложениях о будущем английский часто использует настоящее время после союзов времени. Смысл союза определяет, что случится раньше, как долго ждать и какое условие или предосторожность важно.",
    "keyRule": "Future main clause + when / after / before / as soon as / until + Present Simple (иногда Present Perfect). Не ставь will в обычном придаточном времени.",
    "subjects": [
      "after / before / when / as soon as / until",
      "unless = if not",
      "in case = precaution",
      "if vs when",
      "time expression + up to two other words"
    ],
    "example": "I'll have a shower after I do my Pilates. — Я приму душ после пилатеса."
  },
  "uses": [
    {
      "icon": "After",
      "title": "After / before",
      "text": "Указывают порядок событий. After — одно событие после другого; before — раньше.",
      "example": "I'll shower after I do Pilates. / I'll pack before I go to bed."
    },
    {
      "icon": "Asap",
      "title": "As soon as",
      "text": "Сразу после наступления события, без существенной задержки.",
      "example": "He'll call me as soon as he arrives at his hotel."
    },
    {
      "icon": "Until",
      "title": "Until",
      "text": "Действие или состояние продолжается до момента; often used in negatives for delayed action.",
      "example": "We won't have dinner until you get home."
    },
    {
      "icon": "Unless",
      "title": "Unless и in case",
      "text": "Unless = if ... not. In case = в качестве меры предосторожности на случай, если это произойдёт.",
      "example": "We'll arrive unless traffic is bad. / I'll call him in case he forgets."
    }
  ],
  "forms": [
    {
      "id": "time",
      "icon": "When",
      "title": "Придаточное времени",
      "formula": "will + verb + when / after / before / as soon as / until + present simple",
      "example": "I'll tell you when I arrive.",
      "translation": "Я сообщу, когда приеду.",
      "note": "When I will arrive — не обычная форма в придаточном времени; исключение: косвенный вопрос с when, например I don't know when he will arrive."
    },
    {
      "id": "perfect",
      "icon": "Done",
      "title": "Подчеркнуть завершённость",
      "formula": "after / when / as soon as + present perfect, future in main clause",
      "example": "I'll call you as soon as I've finished.",
      "translation": "Позвоню, как только закончу.",
      "note": "Обычный Present Simple тоже возможен: as soon as I finish."
    },
    {
      "id": "unless",
      "icon": "If not",
      "title": "Unless",
      "formula": "unless + positive verb ≈ if + negative verb",
      "example": "We'll be on time unless the traffic is bad.",
      "translation": "Будем вовремя, если только не будет пробок.",
      "note": "Не добавляйте ещё одно not, если оно меняет смысл: unless it isn't bad — не то же, что unless it's bad."
    },
    {
      "id": "precaution",
      "icon": "Safety",
      "title": "In case",
      "formula": "do something + in case + present simple",
      "example": "I'll call my husband in case he forgets.",
      "translation": "Позвоню мужу на случай, если он забудет.",
      "note": "If he forgets, I'll call him — звонок после забывания; I'll call him in case he forgets — заранее для предотвращения."
    }
  ],
  "commonMistakes": [
    {
      "wrong": "I'll call you as soon as I'll arrive.",
      "correct": "I'll call you as soon as I arrive.",
      "explanation": "Союз as soon as вводит придаточное времени о будущем с Present Simple."
    },
    {
      "wrong": "I won't eat until you will come home.",
      "correct": "I won't eat until you come home.",
      "explanation": "После until о будущем Present Simple."
    },
    {
      "wrong": "We'll arrive on time unless the traffic isn't bad.",
      "correct": "We'll arrive on time unless the traffic is bad.",
      "explanation": "Unless уже содержит значение 'если не'; двойное отрицание меняет смысл."
    },
    {
      "wrong": "I'll take an umbrella if it rains. (хочу взять заранее на случай дождя)",
      "correct": "I'll take an umbrella in case it rains.",
      "explanation": "In case подчёркивает подготовку заранее; с if решение может зависеть от того, пойдёт ли дождь."
    }
  ],
  "quizExercises": [
    {
      "title": "1 · Выберите связку по смыслу",
      "instructions": "Проверьте хронологию, отрицание и предосторожность.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "after",
          "prompt": "I'll have a shower ___ I do my Pilates.",
          "options": [
            "after",
            "unless",
            "in case"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "as soon as",
          "prompt": "He'll call me ___ he arrives at his hotel. (immediately)",
          "options": [
            "in case",
            "as soon as",
            "unless"
          ],
          "answer": 1
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "unless",
          "prompt": "We'll arrive in time ___ the traffic is bad. (= if it isn't bad)",
          "options": [
            "unless",
            "until",
            "after"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "in case",
          "prompt": "I'll call him ___ he forgets his appointment. (precaution)",
          "options": [
            "in case",
            "until",
            "before"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "2 · Вставьте выражение времени",
      "instructions": "Введите союз или союзную фразу, не переписывая всё предложение.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "sequence",
          "prompt": "Sarah will pack her suitcase ___ she goes to bed.",
          "answer": "before",
          "acceptedAnswers": [
            "before"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "until",
          "prompt": "We won't have dinner ___ you get home.",
          "answer": "until",
          "acceptedAnswers": [
            "until"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "when",
          "prompt": "I'll stay with friends ___ I go to New York.",
          "answer": "when",
          "acceptedAnswers": [
            "when"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "condition",
          "prompt": "Don't wait up for me ___ I'm late tonight.",
          "answer": "if",
          "acceptedAnswers": [
            "if"
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    },
    {
      "title": "3 · Выберите правильное время",
      "instructions": "Выберите корректное продолжение с учётом будущего смысла.",
      "items": [
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present after as soon as",
          "prompt": "I'll text you as soon as I ___ home.",
          "options": [
            "get",
            "will get"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present after after",
          "prompt": "We'll leave after we ___ dinner.",
          "options": [
            "have",
            "will have"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present after until",
          "prompt": "I won't go until she ___.",
          "options": [
            "arrives",
            "will arrive"
          ],
          "answer": 0
        },
        {
          "type": "select",
          "difficulty": "Practice",
          "skill": "present perfect in time clause",
          "prompt": "I'll call you as soon as ___ the report.",
          "options": [
            "I've finished",
            "I'll have finished"
          ],
          "answer": 0
        }
      ]
    },
    {
      "title": "4 · Исправьте ошибки",
      "instructions": "Перепишите целое предложение с правильным союзом или формой.",
      "items": [
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "time clause",
          "prompt": "We'll wait until you will be ready.",
          "answer": "We'll wait until you are ready.",
          "acceptedAnswers": [
            "We'll wait until you are ready."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "after",
          "prompt": "I'll leave after I will finish my work.",
          "answer": "I'll leave after I finish my work.",
          "acceptedAnswers": [
            "I'll leave after I finish my work."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "unless",
          "prompt": "We'll arrive on time unless the traffic isn't bad.",
          "answer": "We'll arrive on time unless the traffic is bad.",
          "acceptedAnswers": [
            "We'll arrive on time unless the traffic is bad."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        },
        {
          "type": "text",
          "difficulty": "Practice",
          "skill": "in case precaution",
          "prompt": "I'll call him if he forgets his appointment. (I want to remind him beforehand)",
          "answer": "I'll call him in case he forgets his appointment.",
          "acceptedAnswers": [
            "I'll call him in case he forgets his appointment."
          ],
          "placeholder": "Write only the missing phrase unless asked for the whole sentence"
        }
      ]
    }
  ]
});
