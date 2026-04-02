import { Test } from '../types';

export const SAMPLE_TESTS: Test[] = [
  {
    id: 'jim-toeic-01',
    title: "Jim's TOEIC Test 01",
    description: "Authentic TOEIC practice test from Jim's TOEIC collection.",
    createdAt: Date.now(),
    userId: 'system',
    questions: [
      {
        id: 'jim-01-101',
        part: 5,
        text: '------- you want to receive additional information regarding the services we offer, please log onto our website at www.healthclub.com today.',
        options: { A: 'If', B: 'For', C: 'Despite', D: 'Whether' },
        correctAnswer: 'A',
        explanation: 'This is a conditional sentence. "If" is used to introduce the condition.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-102',
        part: 5,
        text: 'Sandy Duncan was handpicked by the general manager to head the next project because of ------- experience in this field.',
        options: { A: 'her', B: 'hers', C: 'herself', D: 'she' },
        correctAnswer: 'A',
        explanation: 'A possessive adjective "her" is required before the noun "experience".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-103',
        part: 5,
        text: 'The changes made in the working conditions at our company resulted in remarkable improvements in all aspects of our business and ------- more so in the morale of our employees.',
        options: { A: 'all', B: 'any', C: 'even', D: 'although' },
        correctAnswer: 'C',
        explanation: '"Even" is used for emphasis, indicating that the improvement in morale was particularly notable.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-104',
        part: 5,
        text: 'All commuters ------- the main highway to get to the center of the city will face delays of up to an hour today because of on-going construction.',
        options: { A: 'use', B: 'used', C: 'using', D: 'will use' },
        correctAnswer: 'C',
        explanation: 'A present participle "using" acts as an adjective modifying "commuters".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-105',
        part: 5,
        text: 'In order to become a member of the country club, applicants have to meet the strict ------- set by the club president.',
        options: { A: 'require', B: 'requires', C: 'requiring', D: 'requirements' },
        correctAnswer: 'D',
        explanation: 'A noun is needed after the adjective "strict". "Requirements" is the plural noun form.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-106',
        part: 5,
        text: 'The outcome of our meeting today with the board of directors will ------- the course of action we will take this year.',
        options: { A: 'determine', B: 'determines', C: 'determining', D: 'determination' },
        correctAnswer: 'A',
        explanation: 'The modal verb "will" is followed by the base form of the verb.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-107',
        part: 5,
        text: "The announcement of John Stanton's retirement was not well received by most of the staff members, but Leslie, his long time friend and colleague, was extremely ------- to hear that Mr. Stanton will now be able to enjoy some leisure time.",
        options: { A: 'happiest', B: 'happily', C: 'happier', D: 'happy' },
        correctAnswer: 'D',
        explanation: 'An adjective is needed after the linking verb "was".',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-108',
        part: 5,
        text: 'Because many of the warehouse workers were out sick today, Mr. Miller had to stock the goods on the shelves -------.',
        options: { A: 'itself', B: 'himself', C: 'herself', D: 'themselves' },
        correctAnswer: 'B',
        explanation: 'A reflexive pronoun "himself" refers back to "Mr. Miller".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-109',
        part: 5,
        text: 'Please accept our ------- apology for the inconvenience this delay is causing all the passengers here at Pearson International Airport.',
        options: { A: 'sincere', B: 'original', C: 'estimated', D: 'completed' },
        correctAnswer: 'A',
        explanation: '"Sincere" is the most appropriate adjective for an apology.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-110',
        part: 5,
        text: 'The majority of the contract ------- that took place during the year were handled by lawyers from a local law firm.',
        options: { A: 'negotiate', B: 'negotiations', C: 'negotiable', D: 'negotiator' },
        correctAnswer: 'B',
        explanation: 'A noun is needed as the object of the preposition "of".',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-111',
        part: 5,
        text: 'It will be next to impossible to ------- a room at the Ashton Hotel this week because of the film festival.',
        options: { A: 'reserve', B: 'respond', C: 'connect', D: 'appoint' },
        correctAnswer: 'A',
        explanation: '"Reserve" means to book a room.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-112',
        part: 5,
        text: 'The presentation of this evening\'s winners will commence ------- at seven following dinner at six.',
        options: { A: 'precise', B: 'precision', C: 'precisely', D: 'preciseness' },
        correctAnswer: 'C',
        explanation: 'An adverb "precisely" is needed to modify the verb "commence".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-113',
        part: 5,
        text: 'The new sports complex will accommodate an Olympic-sized swimming pool and other -------, including a fitness center and a spa, to name just a few.',
        options: { A: 'facilities', B: 'categories', C: 'qualities', D: 'supplies' },
        correctAnswer: 'A',
        explanation: '"Facilities" refers to buildings or services provided for a particular purpose.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-114',
        part: 5,
        text: 'Our new product will be put through a number of ------- tests before being released to the public.',
        options: { A: 'dependent', B: 'founded', C: 'withhold', D: 'stringent' },
        correctAnswer: 'D',
        explanation: '"Stringent" means strict or precise.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-115',
        part: 5,
        text: 'Mr. Chan\'s main role in the company for the next two weeks is to look ------- the right person to take over Mr. Shaw\'s position when he leaves at the end of the month.',
        options: { A: 'in', B: 'for', C: 'over', D: 'from' },
        correctAnswer: 'B',
        explanation: '"Look for" means to search for someone or something.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-116',
        part: 5,
        text: 'People unanimously agreed that John would have performed a great deal better under more ------- circumstances.',
        options: { A: 'favorable', B: 'favorably', C: 'favorite', D: 'favor' },
        correctAnswer: 'A',
        explanation: 'An adjective "favorable" is needed to modify the noun "circumstances".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-117',
        part: 5,
        text: 'After a long and difficult strike, the plant workers will show up to work ------- Monday.',
        options: { A: 'starting on', B: 'afterwards', C: 'instead', D: 'outside' },
        correctAnswer: 'A',
        explanation: '"Starting on" indicates the beginning time of an action.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-118',
        part: 5,
        text: 'Scarborough General Hospital has two ------- for certified x-ray technicians to start immediately.',
        options: { A: 'open', B: 'opener', C: 'openings', D: 'openness' },
        correctAnswer: 'C',
        explanation: '"Openings" refers to available jobs or positions.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-119',
        part: 5,
        text: 'Mark\'s Warehouse Clearance Store is having a sale with savings of up to 40 percent off on all clothing this weekend ------- celebration of its 25th anniversary.',
        options: { A: 'in', B: 'at', C: 'on', D: 'of' },
        correctAnswer: 'A',
        explanation: '"In celebration of" is a standard idiomatic phrase.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-120',
        part: 5,
        text: 'Probe Magazine conducted a survey asking one thousand employees who work in low-paying industries to express ------- their biggest concerns are.',
        options: { A: 'how', B: 'when', C: 'what', D: 'which' },
        correctAnswer: 'C',
        explanation: '"What" is used to ask for information about something.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-121',
        part: 5,
        text: 'Should there be any requests for schedule changes, please notify us -------.',
        options: { A: 'prompt', B: 'prompted', C: 'promptly', D: 'prompting' },
        correctAnswer: 'C',
        explanation: 'An adverb "promptly" is needed to modify the verb "notify".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-122',
        part: 5,
        text: 'For this weekend only, Bad Boys Electronics Store is celebrating its first year in business with up to thirty percent ------- on all items in the store.',
        options: { A: 'retail', B: 'market', C: 'economy', D: 'discounts' },
        correctAnswer: 'D',
        explanation: '"Discounts" refers to a reduction in the usual price.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-123',
        part: 5,
        text: 'The automobile parts we requested for our customer got here on -------.',
        options: { A: 'authority', B: 'condition', C: 'schedule', D: 'appointment' },
        correctAnswer: 'C',
        explanation: '"On schedule" means at the expected or planned time.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-124',
        part: 5,
        text: 'The advertisements printed in this magazine do not ------- imply endorsement by the management.',
        options: { A: 'highly', B: 'barely', C: 'gradually', D: 'necessarily' },
        correctAnswer: 'D',
        explanation: '"Not necessarily" is used to say that something is not always true.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-125',
        part: 5,
        text: 'The newly installed alarm system, which is directly connected to the police, will go off if the correct security code is not entered ------- 60 seconds of touching the keypad.',
        options: { A: 'only', B: 'under', C: 'within', D: 'directly' },
        correctAnswer: 'C',
        explanation: '"Within" is used to indicate a period of time.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-126',
        part: 5,
        text: 'The airline requested a ------- call to ensure a seat on my flight back home.',
        options: { A: 'confirm', B: 'confirmed', C: 'confirming', D: 'confirmation' },
        correctAnswer: 'D',
        explanation: 'A noun "confirmation" is needed to modify "call" or as part of a compound noun.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-127',
        part: 5,
        text: 'If the task is too complicated to figure out on ------- own, please don\'t hesitate to ask one of our representatives, who are here to help.',
        options: { A: 'you', B: 'your', C: 'yours', D: 'yourself' },
        correctAnswer: 'B',
        explanation: '"On your own" is a common phrase meaning by yourself.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-128',
        part: 5,
        text: 'The hard work put in during his younger years made him become ------- sound in his later years.',
        options: { A: 'finance', B: 'finances', C: 'financial', D: 'financially' },
        correctAnswer: 'D',
        explanation: 'An adverb "financially" is needed to modify the adjective "sound".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-129',
        part: 5,
        text: 'Ms. Taylor has called the managers to ------- her in the main conference room to discuss next year\'s budget.',
        options: { A: 'met', B: 'meet', C: 'have met', D: 'will meet' },
        correctAnswer: 'B',
        explanation: 'The infinitive "to meet" is required after "called the managers".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-130',
        part: 5,
        text: '------- announcing his retirement, Mr. Kinsley has been busy trying to train his replacement.',
        options: { A: 'Because', B: 'Once', C: 'Since', D: 'While' },
        correctAnswer: 'C',
        explanation: '"Since" is used to indicate the time from which something has been happening.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-131',
        part: 5,
        text: 'Please fax us the information immediately because I need to ------- the client right away.',
        options: { A: 'notify', B: 'speak', C: 'report', D: 'attend' },
        correctAnswer: 'A',
        explanation: '"Notify" means to inform someone officially about something.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-132',
        part: 5,
        text: 'One of the reasons why our sales team has become a leader today is that they are put through a number of vigorous training sessions to keep up with the ------- changes that occur in the market.',
        options: { A: 'prosperous', B: 'continuous', C: 'straight', D: 'mature' },
        correctAnswer: 'B',
        explanation: '"Continuous" means happening without interruption.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-133',
        part: 5,
        text: 'John is a bit nervous because he will give a speech ------- the board members this afternoon.',
        options: { A: 'by', B: 'on', C: 'to', D: 'during' },
        correctAnswer: 'C',
        explanation: '"Give a speech to" someone is the correct prepositional usage.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-134',
        part: 5,
        text: 'Of the many radio stations in the city, FM 109 is considered to play the ------- listening music.',
        options: { A: 'easy', B: 'easiest', C: 'more easily', D: 'most easily' },
        correctAnswer: 'B',
        explanation: 'A superlative adjective "easiest" is needed.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-135',
        part: 5,
        text: 'The new, expensive software was purchased to help keep better ------- of the clients we have here at our company.',
        options: { A: 'records', B: 'states', C: 'points', D: 'marks' },
        correctAnswer: 'A',
        explanation: '"Keep records" is a standard business phrase.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-136',
        part: 5,
        text: 'Only after ------- requests by the tenants did the superintendent do something about the broken intercoms in some of the apartments.',
        options: { A: 'repeat', B: 'repeated', C: 'repeating', D: 'repetition' },
        correctAnswer: 'B',
        explanation: 'A past participle "repeated" acts as an adjective modifying "requests".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-137',
        part: 5,
        text: 'A rain shower ------- by cold winds is expected to reach our region by this evening.',
        options: { A: 'accompany', B: 'accompanied', C: 'accompanying', D: 'will accompany' },
        correctAnswer: 'B',
        explanation: 'A past participle "accompanied" is used in a passive sense.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-138',
        part: 5,
        text: 'The special deal offered by our supplier will last only for a ------- time.',
        options: { A: 'limited', B: 'minor', C: 'partial', D: 'lower' },
        correctAnswer: 'A',
        explanation: '"Limited time" is a common phrase for temporary offers.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-139',
        part: 5,
        text: '------- something drastic happens before midnight, the postal workers will most likely walk out on their jobs.',
        options: { A: 'Also', B: 'Except', C: 'Unless', D: 'Therefore' },
        correctAnswer: 'C',
        explanation: '"Unless" means except if.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-140',
        part: 5,
        text: 'The defense attorney contemplated a long time before finally making his decision to ------- the accused in court.',
        options: { A: 'attend', B: 'represent', C: 'express', D: 'perform' },
        correctAnswer: 'B',
        explanation: '"Represent" means to act or speak for someone in a court of law.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-141',
        part: 6,
        text: 'Several of Canada\'s largest banks ------- to decrease their mortgage rates. Royal Bank revealed its plan to cut key mortgage rates by a tenth of a percentage point across the board...',
        options: { A: 'decide', B: 'deciding', C: 'was decided', D: 'have decided' },
        correctAnswer: 'D',
        explanation: 'Present perfect "have decided" is appropriate for recent news.',
        category: 'Grammar'
      },
      {
        id: 'jim-01-142',
        part: 6,
        text: '...while TD Canada Trust will decrease its rates by the same ------- except for its 10-year rate.',
        options: { A: 'margin', B: 'allowance', C: 'space', D: 'surplus' },
        correctAnswer: 'A',
        explanation: '"Margin" refers to the difference or amount of change in rates.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-143',
        part: 6,
        text: '...Vancouver Trust has also jumped on the wagon by announcing that it is planning to ------- its rates, but the exact numbers are still unknown.',
        options: { A: 'turn down', B: 'shorten', C: 'reduce', D: 'narrow' },
        correctAnswer: 'C',
        explanation: '"Reduce" is the correct verb for lowering rates.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-144',
        part: 6,
        text: 'If you\'re looking to get on the ------- to financial freedom but aren\'t sure of what steps to take or if your existing investment portfolio is not doing its job and needs a major shake up, then we can help.',
        options: { A: 'path', B: 'access', C: 'line', D: 'track' },
        correctAnswer: 'A',
        explanation: '"Path to financial freedom" is a common metaphorical expression.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-145',
        part: 6,
        text: 'Many middle-income earners have expressed their opinions on how difficult it is to get honest, straightforward, and unbiased advice that supports their financial goals. According to one couple, they were working hard as teachers and never thought that they could get ahead on their ------- until they discovered London Life\'s simple yet effective investing techniques.',
        options: { A: 'costs', B: 'prices', C: 'charges', D: 'wages' },
        correctAnswer: 'D',
        explanation: '"Wages" refers to the money earned from working.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-146',
        part: 6,
        text: 'London Life\'s simple ------- effective investing techniques. By following our simple strategy, we were able to amass a small fortune for the couple!',
        options: { A: 'once', B: 'still', C: 'yet', D: 'ever' },
        correctAnswer: 'C',
        explanation: '"Yet" is used to connect two contrasting qualities (simple but effective).',
        category: 'Grammar'
      },
      {
        id: 'jim-01-147',
        part: 6,
        text: 'The city\'s development plan includes the addition of more cycling ------- to our streets.',
        options: { A: 'admission', B: 'entrance', C: 'access', D: 'pass' },
        correctAnswer: 'C',
        explanation: '"Cycling access" refers to the ability or right to use the streets for cycling.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-148',
        part: 6,
        text: 'This, of course, is with the intention of encouraging greater cycling ------- by our citizens in an effort to mimic the benefits other global cities have experienced...',
        options: { A: 'participate', B: 'participation', C: 'participates', D: 'participated' },
        correctAnswer: 'B',
        explanation: 'A noun "participation" is needed after the adjective "cycling".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-149',
        part: 6,
        text: 'The city wishes to hear your thoughts about its -------. Further information and submission forms are available at our website.',
        options: { A: 'effects', B: 'operations', C: 'remedies', D: 'proposals' },
        correctAnswer: 'D',
        explanation: '"Proposals" refers to plans or suggestions put forward for consideration.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-150',
        part: 6,
        text: 'We were very impressed with your ------- facility and your investment in technology.',
        options: { A: 'secure', B: 'secured', C: 'securely', D: 'to secure' },
        correctAnswer: 'B',
        explanation: 'A past participle "secured" acts as an adjective modifying "facility".',
        category: 'Grammar'
      },
      {
        id: 'jim-01-151',
        part: 6,
        text: 'As we discussed, we would like to extend our gratitude by inviting you to Taipei when you are available in the ------- future.',
        options: { A: 'prevalent', B: 'surfacing', C: 'foreseeable', D: 'ongoing' },
        correctAnswer: 'C',
        explanation: '"Foreseeable future" is a common phrase meaning as far into the future as one can predict.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-152',
        part: 6,
        text: 'Please let me know when you would like to schedule your -------.',
        options: { A: 'tourism', B: 'trip', C: 'talk', D: 'request' },
        correctAnswer: 'B',
        explanation: '"Trip" is the most appropriate word for a visit to another city.',
        category: 'Vocabulary'
      },
      {
        id: 'jim-01-153',
        part: 7,
        text: 'What is the main purpose of this letter?',
        options: { A: 'To provide information about the club\'s history', B: 'To notify the members of a yearly meeting', C: 'To welcome the newest member to the club', D: 'To invite the members to an upcoming event' },
        correctAnswer: 'D',
        explanation: 'The letter invites Mr. Fernandez to the 30th anniversary celebration.',
        category: 'Reading Comprehension',
        passage: 'October 20, 2006\n\nMr. Joe Fernandez\n1385 Midland Ave.\nDetroit, Michigan\n\nDear Mr. Fernandez,\n\nAs the president, I am proud to announce that this Friday marks the 30th anniversary of our long and successful running country club. This, of course, calls for a night of celebration. And for this reason, we have reserved the Grand Hall at the Falcon Hotel this Friday at 7 p.m. for a night of fine dining and dancing.\n\nOn this special evening, the newest members of our club will get an opportunity to listen to the thoughts of our older members and exchange ideas in an informal atmosphere. The newest members, who will be carrying on our tradition, should hear what the older members have to say.\n\nFurther, the food will be superb. I\'ve had a chance to dine at the hotel several times in the past in other functions, and it was the food that convinced me to hold our event there. I am quite certain that all of our members will share my feeling. Anyhow, I am looking forward to this Friday when all of our members can let loose and have some fun.\n\nTherefore, this is a letter officially to invite you and your spouse or significant other to join us on this memorable evening.\n\nPlease let us know if you can\'t attend.\n\nYours sincerely,\n\nJeff Connelly'
      },
      {
        id: 'jim-01-154',
        part: 7,
        text: 'Which of the following will NOT be part of the event?',
        options: { A: 'Discussions', B: 'Entertainment', C: 'Presentations', D: 'Dinner' },
        correctAnswer: 'C',
        explanation: 'While "listen to thoughts" and "exchange ideas" are mentioned, formal "Presentations" are not explicitly listed as a separate part like dining and dancing.',
        category: 'Reading Comprehension',
        passage: 'October 20, 2006\n\nMr. Joe Fernandez\n1385 Midland Ave.\nDetroit, Michigan\n\nDear Mr. Fernandez,\n\nAs the president, I am proud to announce that this Friday marks the 30th anniversary of our long and successful running country club. This, of course, calls for a night of celebration. And for this reason, we have reserved the Grand Hall at the Falcon Hotel this Friday at 7 p.m. for a night of fine dining and dancing.\n\nOn this special evening, the newest members of our club will get an opportunity to listen to the thoughts of our older members and exchange ideas in an informal atmosphere. The newest members, who will be carrying on our tradition, should hear what the older members have to say.\n\nFurther, the food will be superb. I\'ve had a chance to dine at the hotel several times in the past in other functions, and it was the food that convinced me to hold our event there. I am quite certain that all of our members will share my feeling. Anyhow, I am looking forward to this Friday when all of our members can let loose and have some fun.\n\nTherefore, this is a letter officially to invite you and your spouse or significant other to join us on this memorable evening.\n\nPlease let us know if you can\'t attend.\n\nYours sincerely,\n\nJeff Connelly'
      },
      {
        id: 'jim-01-155',
        part: 7,
        text: 'According to Mr. Connelly, what led him to hold the event there?',
        options: { A: 'It has become a tradition at the club.', B: 'He has special ties with the hotel staff.', C: 'The hotel is located close to the club.', D: 'He was impressed with its menu.' },
        correctAnswer: 'D',
        explanation: 'He mentions "it was the food that convinced me to hold our event there".',
        category: 'Reading Comprehension',
        passage: 'October 20, 2006\n\nMr. Joe Fernandez\n1385 Midland Ave.\nDetroit, Michigan\n\nDear Mr. Fernandez,\n\nAs the president, I am proud to announce that this Friday marks the 30th anniversary of our long and successful running country club. This, of course, calls for a night of celebration. And for this reason, we have reserved the Grand Hall at the Falcon Hotel this Friday at 7 p.m. for a night of fine dining and dancing.\n\nOn this special evening, the newest members of our club will get an opportunity to listen to the thoughts of our older members and exchange ideas in an informal atmosphere. The newest members, who will be carrying on our tradition, should hear what the older members have to say.\n\nFurther, the food will be superb. I\'ve had a chance to dine at the hotel several times in the past in other functions, and it was the food that convinced me to hold our event there. I am quite certain that all of our members will share my feeling. Anyhow, I am looking forward to this Friday when all of our members can let loose and have some fun.\n\nTherefore, this is a letter officially to invite you and your spouse or significant other to join us on this memorable evening.\n\nPlease let us know if you can\'t attend.\n\nYours sincerely,\n\nJeff Connelly'
      }
    ]
  }
];
