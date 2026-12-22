import { AgeBand, WorldCurriculum } from '../types/app';

export const CURRICULUM: Record<AgeBand, WorldCurriculum> = {
  '4-6': {
    ageBand: '4-6',
    worldTitle: { en: "Pip's Little Town", hi: 'पिप का छोटा शहर' },
    streets: [
      {
        id: '4-6-s1',
        unitNumber: 1,
        tone: 'mango',
        eyebrow: { en: "PIP'S LITTLE TOWN", hi: 'पिप का छोटा शहर' },
        title: { en: 'Count with Pip', hi: 'पिप के साथ गिनो' },
        subtitle: { en: 'Mangoes, coins and the kirana.', hi: 'आम, सिक्के और किराना दुकान।' },
        nodes: [
          {
            id: '4-6-s1-l1',
            streetId: '4-6-s1',
            kind: 'lesson',
            title: { en: 'Mango cart', hi: 'आम का ठेला' },
            artId: 'mango',
            exercises: [
              {
                id: 'e1',
                type: 'count',
                prompt: {
                  en: 'Tap each mango to count them!',
                  hi: 'गिनने के लिए हर आम को छुओ!',
                  hinglish: 'Gin-ne ke liye har aam ko tap karo!',
                },
                parentTip: { en: 'Encourage your child to tap one mango at a time.', hi: 'बच्चे को एक-एक करके आम छूने को कहें।' },
                objectId: 'mango',
                targetCount: 3,
                choices: [2, 3, 4],
              },
              {
                id: 'e2',
                type: 'count',
                prompt: {
                  en: 'How many mangoes are on the cart now?',
                  hi: 'अब ठेले पर कितने आम हैं?',
                  hinglish: 'Ab thele par kitne aam hain?',
                },
                objectId: 'mango',
                targetCount: 5,
                choices: [4, 5, 6],
              },
              {
                id: 'e3',
                type: 'pick',
                prompt: { en: 'Which one is a sweet mango?', hi: 'इनमें से मीठा आम कौन सा है?' },
                options: [
                  { id: 'a', label: { en: 'Mango', hi: 'आम' }, artId: 'mango', isCorrect: true },
                  { id: 'b', label: { en: 'Milk', hi: 'दूध' }, artId: 'milk', isCorrect: false },
                  { id: 'c', label: { en: 'Book', hi: 'किताब' }, artId: 'book', isCorrect: false },
                ],
                explanation: { en: 'A mango is a bright yellow-orange fruit!', hi: 'आम एक पीला-नारंगी फल है!' },
              },
              {
                id: 'e4',
                type: 'count',
                prompt: { en: 'Count 4 apples for the basket!', hi: 'टोकरी के लिए 4 सेब गिनो!' },
                objectId: 'apple',
                targetCount: 4,
                choices: [3, 4, 5],
              },
            ],
          },
          {
            id: '4-6-s1-l2',
            streetId: '4-6-s1',
            kind: 'lesson',
            title: { en: 'Coins!', hi: 'सिक्के!' },
            artId: 'coin-5',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Tap the ₹5 coin!', hi: '₹5 का सिक्का छुओ!' },
                options: [
                  { id: 'a', label: { en: '₹1', hi: '₹1' }, artId: 'coin-1', isCorrect: false },
                  { id: 'b', label: { en: '₹5', hi: '₹5' }, artId: 'coin-5', isCorrect: true },
                  { id: 'c', label: { en: '₹2', hi: '₹2' }, artId: 'coin-2', isCorrect: false },
                ],
                explanation: { en: 'Look for the number 5 on the gold-colored coin.', hi: 'सुनहरे सिक्के पर 5 लिखा है।' },
              },
              {
                id: 'e2',
                type: 'pick',
                prompt: { en: 'Which coin is ₹2?', hi: '₹2 का सिक्का कौन सा है?' },
                options: [
                  { id: 'a', label: { en: '₹2', hi: '₹2' }, artId: 'coin-2', isCorrect: true },
                  { id: 'b', label: { en: '₹10', hi: '₹10' }, artId: 'coin-10', isCorrect: false },
                  { id: 'c', label: { en: '₹1', hi: '₹1' }, artId: 'coin-1', isCorrect: false },
                ],
                explanation: { en: 'The silver coin with 2 is ₹2.', hi: '2 लिखा हुआ सिक्का ₹2 का है।' },
              },
              {
                id: 'e3',
                type: 'count',
                prompt: { en: 'Count the ₹1 coins!', hi: '₹1 के सिक्के गिनो!' },
                objectId: 'coin-1',
                targetCount: 3,
                choices: [2, 3, 4],
              },
              {
                id: 'e4',
                type: 'pick',
                prompt: { en: 'Which coin buys more?', hi: 'किस सिक्के से ज़्यादा चीज़ें आ सकती हैं?' },
                options: [
                  { id: 'a', label: { en: '₹1', hi: '₹1' }, artId: 'coin-1', isCorrect: false },
                  { id: 'b', label: { en: '₹10', hi: '₹10' }, artId: 'coin-10', isCorrect: true },
                ],
                explanation: { en: '₹10 is worth more than ₹1.', hi: '₹10 की कीमत ₹1 से ज़्यादा है।' },
              },
            ],
          },
          {
            id: '4-6-s1-l3',
            streetId: '4-6-s1',
            kind: 'lesson',
            title: { en: 'Pay at the kirana', hi: 'किराना पर भुगतान' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹3 for a pencil.', hi: 'पेंसिल के लिए ₹3 दो।' },
                itemName: { en: 'Pencil', hi: 'पेंसिल' },
                itemArtId: 'pencil',
                targetAmount: 3,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e2',
                type: 'pay',
                prompt: { en: 'Pay ₹5 for a sweet mango.', hi: 'मीठे आम के लिए ₹5 दो।' },
                itemName: { en: 'Mango', hi: 'आम' },
                itemArtId: 'mango',
                targetAmount: 5,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e3',
                type: 'pay',
                prompt: { en: 'Pay ₹7 for a glass of sharbat.', hi: 'शरबत के लिए ₹7 दो।' },
                itemName: { en: 'Sharbat', hi: 'शरबत' },
                itemArtId: 'sharbat',
                targetAmount: 7,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e4',
                type: 'pay',
                prompt: { en: 'Pay ₹10 for a story book.', hi: 'कहानी की किताब के लिए ₹10 दो।' },
                itemName: { en: 'Book', hi: 'किताब' },
                itemArtId: 'book',
                targetAmount: 10,
                availableDenominations: [2, 5, 10],
              },
            ],
          },
          {
            id: '4-6-s1-story',
            streetId: '4-6-s1',
            kind: 'story',
            title: { en: "Pip's Mango Morning", hi: 'पिप की आम वाली सुबह' },
            artId: 'book',
            exercises: [
              {
                id: 's1',
                type: 'story',
                title: { en: "Pip's Mango Morning", hi: 'पिप की आम वाली सुबह' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'mango',
                    text: {
                      en: 'Pip wakes up early in the morning and spots a cart of bright yellow mangoes in the neighbourhood.',
                      hi: 'पिप सुबह जल्दी उठता है और मोहल्ले में पीले आमों का ठेला देखता है।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'coin-5',
                    text: {
                      en: 'Pip checks his pocket and finds a ₹5 coin. One sweet mango costs ₹5!',
                      hi: 'पिप अपनी जेब में देखता है और उसे ₹5 का एक सिक्का मिलता है। एक आम ₹5 का है!',
                    },
                  },
                  {
                    id: 'p3',
                    artId: 'kirana',
                    text: {
                      en: 'Pip happily pays ₹5 and shares the sweet mango with his friends.',
                      hi: 'पिप प्यार से ₹5 देता है और अपने दोस्तों के साथ मीठा आम बाँटता है।',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much did one mango cost?', hi: 'एक आम कितने का था?' },
                    options: [
                      { id: 'a', label: { en: '₹5', hi: '₹5' }, isCorrect: true },
                      { id: 'b', label: { en: '₹20', hi: '₹20' }, isCorrect: false },
                    ],
                    explanation: { en: 'The mango cost ₹5.', hi: 'एक आम ₹5 का था।' },
                  },
                  {
                    id: 'q2',
                    prompt: { en: 'What did Pip do with the mango?', hi: 'पिप ने आम का क्या किया?' },
                    options: [
                      { id: 'a', label: { en: 'Shared with friends', hi: 'दोस्तों के साथ बाँटा' }, isCorrect: true },
                      { id: 'b', label: { en: 'Hid it away', hi: 'छुपा दिया' }, isCorrect: false },
                    ],
                    explanation: { en: 'Pip shared the sweet mango with his friends!', hi: 'पिप ने अपने दोस्तों के साथ आम बाँटा!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s1-treasure',
            streetId: '4-6-s1',
            kind: 'treasure',
            title: { en: 'Mango Street Treasure', hi: 'आम गली का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-mango',
            stickerName: { en: 'Golden Mango', hi: 'सुनहरा आम' },
            exercises: [],
          },
        ],
      },
      {
        id: '4-6-s2',
        unitNumber: 2,
        tone: 'parrot',
        eyebrow: { en: "PIP'S LITTLE TOWN", hi: 'पिप का छोटा शहर' },
        title: { en: 'Need or want?', hi: 'ज़रूरत या चाहत?' },
        subtitle: { en: 'Choosing well, and the gullak.', hi: 'सही चुनाव, और गुल्लक।' },
        nodes: [
          {
            id: '4-6-s2-l1',
            streetId: '4-6-s2',
            kind: 'lesson',
            title: { en: 'What do we need?', hi: 'हमें क्या चाहिए?' },
            artId: 'milk',
            exercises: [
              {
                id: 'e1',
                type: 'sort',
                prompt: { en: 'Is it a Need or a Want?', hi: 'यह ज़रूरत है या चाहत?' },
                leftBin: { id: 'need', label: { en: 'Need', hi: 'ज़रूरत' } },
                rightBin: { id: 'want', label: { en: 'Want', hi: 'चाहत' } },
                items: [
                  {
                    id: 'i1',
                    label: { en: 'Milk', hi: 'दूध' },
                    artId: 'milk',
                    category: 'need',
                    note: { en: 'Healthy food helps us grow strong.', hi: 'सेहतमंद खाना हमें मजबूत बनाता है।' },
                  },
                  {
                    id: 'i2',
                    label: { en: 'Balloon', hi: 'गुब्बारा' },
                    artId: 'balloon',
                    category: 'want',
                    note: { en: 'Balloons are fun, but we do not need them every day.', hi: 'गुब्बारे मज़ेदार हैं, पर रोज़ ज़रूरी नहीं।' },
                  },
                  {
                    id: 'i3',
                    label: { en: 'Pencil', hi: 'पेंसिल' },
                    artId: 'pencil',
                    category: 'need',
                    note: { en: 'We need a pencil for school work.', hi: 'स्कूल के काम के लिए पेंसिल ज़रूरी है।' },
                  },
                  {
                    id: 'i4',
                    label: { en: 'Ice cream', hi: 'आइसक्रीम' },
                    artId: 'icecream',
                    category: 'want',
                    note: { en: 'Ice cream is a tasty treat!', hi: 'आइसक्रीम एक मज़ेदार ट्रीट है!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-l2',
            streetId: '4-6-s2',
            kind: 'lesson',
            title: { en: 'The gullak', hi: 'गुल्लक' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Where can we keep coins safe to save?', hi: 'हम सिक्के बचाकर कहाँ रख सकते हैं?' },
                options: [
                  { id: 'a', label: { en: 'Gullak', hi: 'गुल्लक' }, artId: 'gullak', isCorrect: true },
                  { id: 'b', label: { en: 'Balloon', hi: 'गुब्बारा' }, artId: 'balloon', isCorrect: false },
                ],
                explanation: { en: 'A gullak keeps our saved coins safe!', hi: 'गुल्लक हमारे बचाए हुए सिक्के सुरक्षित रखती है!' },
              },
              {
                id: 'e2',
                type: 'pay',
                prompt: { en: 'Put ₹5 into the gullak!', hi: 'गुल्लक में ₹5 डालो!' },
                itemName: { en: 'Gullak', hi: 'गुल्लक' },
                itemArtId: 'gullak',
                targetAmount: 5,
                availableDenominations: [1, 2, 5],
              },
            ],
          },
          {
            id: '4-6-s2-l3',
            streetId: '4-6-s2',
            kind: 'lesson',
            title: { en: 'Shopping for Nani', hi: 'नानी के लिए खरीदारी' },
            artId: 'apple',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Pick 2 items for Nani within ₹10.', hi: 'नानी के लिए ₹10 के अंदर 2 चीज़ें चुनो।' },
                budget: 10,
                requiredCount: 2,
                items: [
                  { id: 'm1', label: { en: 'Milk', hi: 'दूध' }, artId: 'milk', price: 5 },
                  { id: 'a1', label: { en: 'Apple', hi: 'सेब' }, artId: 'apple', price: 4 },
                  { id: 't1', label: { en: 'Toy Car', hi: 'खिलौना कार' }, artId: 'toy', price: 9 },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-story',
            streetId: '4-6-s2',
            kind: 'story',
            title: { en: "Golu's Gullak", hi: 'गोलू की गुल्लक' },
            artId: 'gullak',
            exercises: [
              {
                id: 's2',
                type: 'story',
                title: { en: "Golu's Gullak", hi: 'गोलू की गुल्लक' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'gullak',
                    text: {
                      en: 'Golu drops a ₹2 coin into his clay gullak every Sunday.',
                      hi: 'गोलू हर रविवार अपनी मिट्टी की गुल्लक में ₹2 का सिक्का डालता है।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'book',
                    text: {
                      en: 'Soon he has enough coins to buy a colorful picture book!',
                      hi: 'जल्द ही उसके पास एक रंगीन किताब खरीदने लायक सिक्के जमा हो जाते हैं!',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What did Golu save for?', hi: 'गोलू ने किस चीज़ के लिए पैसे बचाए?' },
                    options: [
                      { id: 'a', label: { en: 'Picture book', hi: 'रंगीन किताब' }, isCorrect: true },
                      { id: 'b', label: { en: 'Balloon', hi: 'गुब्बारा' }, isCorrect: false },
                    ],
                    explanation: { en: 'Golu saved his coins for a picture book!', hi: 'गोलू ने किताब के लिए सिक्के बचाए!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-treasure',
            streetId: '4-6-s2',
            kind: 'treasure',
            title: { en: 'Gullak Treasure', hi: 'गुल्लक का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-gullak',
            stickerName: { en: 'Lucky Gullak', hi: 'शुभ गुल्लक' },
            exercises: [],
          },
        ],
      },
    ],
  },

  '7-8': {
    ageBand: '7-8',
    worldTitle: { en: "Meera's Market", hi: 'मीरा का बाज़ार' },
    streets: [
      {
        id: '7-8-s1',
        unitNumber: 1,
        tone: 'peacock',
        eyebrow: { en: "MEERA'S MARKET", hi: 'मीरा का बाज़ार' },
        title: { en: "Meera's sharbat stall", hi: 'मीरा की शरबत दुकान' },
        subtitle: { en: 'Prices, earning and change.', hi: 'कीमत, कमाई और छुट्टे।' },
        nodes: [
          {
            id: '7-8-s1-l1',
            streetId: '7-8-s1',
            kind: 'lesson',
            title: { en: 'Open the stall', hi: 'दुकान खोलो' },
            artId: 'sharbat',
            exercises: [
              {
                id: 'e1',
                type: 'sell',
                prompt: { en: 'Test each price for Meera’s sharbat!', hi: 'मीरा के शरबत की हर कीमत आज़माओ!' },
                itemName: { en: 'Sharbat', hi: 'शरबत' },
                itemArtId: 'sharbat',
                options: [
                  { price: 5, customers: 6, costPerUnit: 2 },
                  { price: 10, customers: 4, costPerUnit: 2 },
                  { price: 20, customers: 1, costPerUnit: 2 },
                ],
                question: { en: 'Which price earned the most total money?', hi: 'किस कीमत पर सबसे ज़्यादा कमाई हुई?' },
                bestPrice: 10,
                explanation: { en: '₹10 × 4 customers = ₹40, which is more than ₹30 or ₹20!', hi: '₹10 × 4 ग्राहक = ₹40, जो ₹30 और ₹20 से ज़्यादा है!' },
              },
            ],
          },
          {
            id: '7-8-s1-l2',
            streetId: '7-8-s1',
            kind: 'lesson',
            title: { en: 'Kirana run', hi: 'किराना की दौड़' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹15 for milk and apples.', hi: 'दूध और सेब के लिए ₹15 दो।' },
                itemName: { en: 'Groceries', hi: 'राशन' },
                itemArtId: 'kirana',
                targetAmount: 15,
                availableDenominations: [5, 10],
              },
            ],
          },
          {
            id: '7-8-s1-l3',
            streetId: '7-8-s1',
            kind: 'lesson',
            title: { en: 'Change, please!', hi: 'छुट्टे दीजिए!' },
            artId: 'note-20',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'A kite costs ₹12. You give ₹20. How much change?', hi: 'पतंग ₹12 की है। आपने ₹20 दिए। कितने पैसे वापस मिलेंगे?' },
                options: [
                  { id: 'a', label: { en: '₹8', hi: '₹8' }, artId: 'coin-5', isCorrect: true },
                  { id: 'b', label: { en: '₹10', hi: '₹10' }, artId: 'coin-10', isCorrect: false },
                  { id: 'c', label: { en: '₹5', hi: '₹5' }, artId: 'coin-5', isCorrect: false },
                ],
                explanation: { en: '₹20 minus ₹12 equals ₹8 change.', hi: '₹20 में से ₹12 घटाने पर ₹8 बचते हैं।' },
              },
            ],
          },
          {
            id: '7-8-s1-story',
            streetId: '7-8-s1',
            kind: 'story',
            title: { en: "Meera's Kite", hi: 'मीरा की पतंग' },
            artId: 'kite',
            exercises: [
              {
                id: 's3',
                type: 'story',
                title: { en: "Meera's Kite", hi: 'मीरा की पतंग' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'kite',
                    text: {
                      en: 'Meera counts her sharbat earnings and sees she has ₹25.',
                      hi: 'मीरा अपनी शरबत की कमाई गिनती है—उसके पास ₹25 हैं।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'note-10',
                    text: {
                      en: 'She buys a ₹15 kite and checks her ₹10 change carefully.',
                      hi: 'वह ₹15 की पतंग खरीदती है और ₹10 के छुट्टे ध्यान से गिनती है।',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much change did Meera get from ₹25?', hi: '₹25 में से मीरा को कितने पैसे वापस मिले?' },
                    options: [
                      { id: 'a', label: { en: '₹10', hi: '₹10' }, isCorrect: true },
                      { id: 'b', label: { en: '₹15', hi: '₹15' }, isCorrect: false },
                    ],
                    explanation: { en: '₹25 - ₹15 = ₹10.', hi: '₹25 - ₹15 = ₹10।' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s1-treasure',
            streetId: '7-8-s1',
            kind: 'treasure',
            title: { en: 'Sharbat Stall Treasure', hi: 'शरबत दुकान का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-sharbat',
            stickerName: { en: 'Rose Sharbat', hi: 'गुलाब शरबत' },
            exercises: [],
          },
        ],
      },
      {
        id: '7-8-s2',
        unitNumber: 2,
        tone: 'gulabi',
        eyebrow: { en: "MEERA'S MARKET", hi: 'मीरा का बाज़ार' },
        title: { en: 'Save or spend?', hi: 'बचाएं या खर्च करें?' },
        subtitle: { en: 'Saving up and smart shopping.', hi: 'बचत और समझदारी से खरीदारी।' },
        nodes: [
          {
            id: '7-8-s2-l1',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Save or buy now?', hi: 'बचाएं या अभी खरीदें?' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'sort',
                prompt: { en: 'Sort Needs and Wants!', hi: 'ज़रूरत और चाहत को अलग करो!' },
                leftBin: { id: 'need', label: { en: 'Need', hi: 'ज़रूरत' } },
                rightBin: { id: 'want', label: { en: 'Want', hi: 'चाहत' } },
                items: [
                  {
                    id: 'i1',
                    label: { en: 'School Book', hi: 'स्कूल की किताब' },
                    artId: 'book',
                    category: 'need',
                    note: { en: 'Books help us learn every day.', hi: 'किताबें हमें रोज़ सीखने में मदद करती हैं।' },
                  },
                  {
                    id: 'i2',
                    label: { en: 'Toy Car', hi: 'खिलौना कार' },
                    artId: 'toy',
                    category: 'want',
                    note: { en: 'Toys are fun to save up for!', hi: 'खिलौनों के लिए बचत करना मज़ेदार है!' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-l2',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Smart shopper', hi: 'समझदार खरीदार' },
            artId: 'apple',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Buy 2 items within ₹20.', hi: '₹20 के अंदर 2 चीज़ें खरीदो।' },
                budget: 20,
                requiredCount: 2,
                items: [
                  { id: 'b1', label: { en: 'Book', hi: 'किताब' }, artId: 'book', price: 12 },
                  { id: 'p1', label: { en: 'Pencil', hi: 'पेंसिल' }, artId: 'pencil', price: 5 },
                  { id: 't1', label: { en: 'Toy', hi: 'खिलौना' }, artId: 'toy', price: 18 },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-l3',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Mela day', hi: 'मेला का दिन' },
            artId: 'balloon',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹30 for mela tickets.', hi: 'मेले के टिकट के लिए ₹30 दो।' },
                itemName: { en: 'Mela Ticket', hi: 'मेला टिकट' },
                itemArtId: 'kite',
                targetAmount: 30,
                availableDenominations: [10, 20],
              },
            ],
          },
          {
            id: '7-8-s2-story',
            streetId: '7-8-s2',
            kind: 'story',
            title: { en: 'The Lost ₹10 Note', hi: 'खोया हुआ ₹10 का नोट' },
            artId: 'note-10',
            exercises: [
              {
                id: 's4',
                type: 'story',
                title: { en: 'The Lost ₹10 Note', hi: 'खोया हुआ ₹10 का नोट' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'note-10',
                    text: {
                      en: 'Meera finds a ₹10 note near the neem tree and asks whose it is.',
                      hi: 'मीरा को नीम के पेड़ के पास ₹10 का नोट मिलता है और वह पूछती है कि यह किसका है।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'tea',
                    text: {
                      en: 'Chai uncle dropped it! He thanks Meera with a warm smile.',
                      hi: 'चाय वाले चाचा का नोट गिरा था! वे मीरा को मुस्कुराकर धन्यवाद देते हैं।',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What did Meera do with the ₹10 note?', hi: 'मीरा ने ₹10 के नोट का क्या किया?' },
                    options: [
                      { id: 'a', label: { en: 'Returned it', hi: 'वापस कर दिया' }, isCorrect: true },
                      { id: 'b', label: { en: 'Spent it', hi: 'खर्च कर दिया' }, isCorrect: false },
                    ],
                    explanation: { en: 'Meera returned the lost note to Chai uncle.', hi: 'मीरा ने खोया हुआ नोट वापस कर दिया।' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-treasure',
            streetId: '7-8-s2',
            kind: 'treasure',
            title: { en: 'Mela Treasure', hi: 'मेले का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-kite',
            stickerName: { en: 'Festival Kite', hi: 'त्योहार की पतंग' },
            exercises: [],
          },
        ],
      },
    ],
  },

  '9-10': {
    ageBand: '9-10',
    worldTitle: { en: "Riya's Business", hi: 'रिया का बिज़नेस' },
    streets: [
      {
        id: '9-10-s1',
        unitNumber: 1,
        tone: 'mango',
        eyebrow: { en: "RIYA'S BUSINESS", hi: 'रिया का बिज़नेस' },
        title: { en: 'Run a business', hi: 'बिज़नेस चलाओ' },
        subtitle: { en: 'Costs, profit and fast change.', hi: 'लागत, मुनाफ़ा और तेज़ छुट्टे।' },
        nodes: [
          {
            id: '9-10-s1-l1',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Costs and profit', hi: 'लागत और मुनाफ़ा' },
            artId: 'tea',
            exercises: [
              {
                id: 'e1',
                type: 'sell',
                prompt: { en: 'Check revenue minus cost (₹4 per cup)!', hi: 'कमाई में से लागत (₹4 प्रति कप) घटाकर देखो!' },
                itemName: { en: 'Masala Chai', hi: 'मसाला चाय' },
                itemArtId: 'tea',
                options: [
                  { price: 6, customers: 5, costPerUnit: 4 },
                  { price: 10, customers: 4, costPerUnit: 4 },
                  { price: 15, customers: 1, costPerUnit: 4 },
                ],
                question: { en: 'Which price gives the highest profit?', hi: 'किस कीमत पर सबसे ज़्यादा मुनाफ़ा होता है?' },
                bestPrice: 10,
                explanation: { en: 'At ₹10, profit is (₹10 - ₹4) × 4 = ₹24!', hi: '₹10 पर मुनाफ़ा (₹10 - ₹4) × 4 = ₹24 है!' },
              },
            ],
          },
          {
            id: '9-10-s1-l2',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Fast change', hi: 'तेज़ छुट्टे' },
            artId: 'note-50',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'A customer pays ₹50 for a ₹32 order. Change?', hi: 'ग्राहक ₹32 के लिए ₹50 देता है। कितने वापस दें?' },
                options: [
                  { id: 'a', label: { en: '₹18', hi: '₹18' }, artId: 'note-10', isCorrect: true },
                  { id: 'b', label: { en: '₹22', hi: '₹22' }, artId: 'note-20', isCorrect: false },
                  { id: 'c', label: { en: '₹12', hi: '₹12' }, artId: 'note-10', isCorrect: false },
                ],
                explanation: { en: '₹50 - ₹32 = ₹18.', hi: '₹50 - ₹32 = ₹18।' },
              },
            ],
          },
          {
            id: '9-10-s1-l3',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Best deal', hi: 'सबसे अच्छा सौदा' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Which is cheaper per mango: 2 for ₹18 or 1 for ₹10?', hi: 'कौन सा सस्ता है: ₹18 में 2 आम या ₹10 में 1 आम?' },
                options: [
                  { id: 'a', label: { en: '2 for ₹18 (₹9 each)', hi: '₹18 में 2 (₹9 प्रति आम)' }, artId: 'mango', isCorrect: true },
                  { id: 'b', label: { en: '1 for ₹10', hi: '₹10 में 1' }, artId: 'mango', isCorrect: false },
                ],
                explanation: { en: '₹18 ÷ 2 = ₹9 per mango, which saves ₹1 each!', hi: '₹18 ÷ 2 = ₹9 प्रति आम, जो सस्ता है!' },
              },
            ],
          },
          {
            id: '9-10-s1-story',
            streetId: '9-10-s1',
            kind: 'story',
            title: { en: 'The Too-Good Offer', hi: 'बहुत अच्छा ऑफ़र' },
            artId: 'book',
            exercises: [
              {
                id: 's5',
                type: 'story',
                title: { en: 'The Too-Good Offer', hi: 'बहुत अच्छा ऑफ़र' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'toy',
                    text: {
                      en: 'Riya sees a poster promising a free toy if she shares her home address.',
                      hi: 'रिया एक पोस्टर देखती है जिसमें घर का पता देने पर मुफ़्त खिलौने का वादा है।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'book',
                    text: {
                      en: 'She asks her parents first—if an offer sounds too good to be true, pause and check!',
                      hi: 'वह पहले माता-पिता से पूछती है—अगर कोई ऑफ़र सच होने से ज़्यादा अच्छा लगे, तो रुककर जांचें!',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What should you do when an offer asks for private info?', hi: 'जब कोई ऑफ़र निजी जानकारी मांगे तो क्या करें?' },
                    options: [
                      { id: 'a', label: { en: 'Ask a grown-up', hi: 'बड़ों से पूछें' }, isCorrect: true },
                      { id: 'b', label: { en: 'Share immediately', hi: 'तुरंत बता दें' }, isCorrect: false },
                    ],
                    explanation: { en: 'Always check with a trusted grown-up first.', hi: 'हमेशा पहले किसी बड़े से पूछें।' },
                  },
                ],
              },
            ],
          },
          {
            id: '9-10-s1-treasure',
            streetId: '9-10-s1',
            kind: 'treasure',
            title: { en: 'Business Treasure', hi: 'बिज़नेस का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-chai',
            stickerName: { en: 'Chai Kettle', hi: 'चाय की केतली' },
            exercises: [],
          },
        ],
      },
      {
        id: '9-10-s2',
        unitNumber: 2,
        tone: 'peacock',
        eyebrow: { en: "RIYA'S BUSINESS", hi: 'रिया का बिज़नेस' },
        title: { en: 'Plan your money', hi: 'पैसों की योजना' },
        subtitle: { en: 'Budgets, goals and the bank.', hi: 'बजट, लक्ष्य और बैंक।' },
        nodes: [
          {
            id: '9-10-s2-l1',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'Goals', hi: 'लक्ष्य' },
            artId: 'star',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'You save ₹10 a week. How many weeks to save ₹50?', hi: 'आप हर हफ़्ते ₹10 बचाते हैं। ₹50 बचाने में कितने हफ़्ते लगेंगे?' },
                options: [
                  { id: 'a', label: { en: '5 weeks', hi: '5 हफ़्ते' }, artId: 'note-50', isCorrect: true },
                  { id: 'b', label: { en: '2 weeks', hi: '2 हफ़्ते' }, artId: 'note-20', isCorrect: false },
                ],
                explanation: { en: '5 × ₹10 = ₹50.', hi: '5 × ₹10 = ₹50।' },
              },
            ],
          },
          {
            id: '9-10-s2-l2',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'Budget the picnic', hi: 'पिकनिक का बजट' },
            artId: 'mango',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Pick 3 picnic items within ₹50.', hi: '₹50 के अंदर 3 पिकनिक की चीज़ें चुनो।' },
                budget: 50,
                requiredCount: 3,
                items: [
                  { id: 'p1', label: { en: 'Mangoes', hi: 'आम' }, artId: 'mango', price: 15 },
                  { id: 'p2', label: { en: 'Sharbat', hi: 'शरबत' }, artId: 'sharbat', price: 15 },
                  { id: 'p3', label: { en: 'Apples', hi: 'सेब' }, artId: 'apple', price: 15 },
                  { id: 'p4', label: { en: 'Toy', hi: 'खिलौना' }, artId: 'toy', price: 30 },
                ],
              },
            ],
          },
          {
            id: '9-10-s2-l3',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'The bank', hi: 'बैंक' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Deposit ₹50 into your savings.', hi: 'अपनी बचत में ₹50 जमा करो।' },
                itemName: { en: 'Savings', hi: 'बचत' },
                itemArtId: 'gullak',
                targetAmount: 50,
                availableDenominations: [10, 20, 50],
              },
            ],
          },
          {
            id: '9-10-s2-story',
            streetId: '9-10-s2',
            kind: 'story',
            title: { en: "Riya's Diwali Money", hi: 'रिया के दिवाली के पैसे' },
            artId: 'star',
            exercises: [
              {
                id: 's6',
                type: 'story',
                title: { en: "Riya's Diwali Money", hi: 'रिया के दिवाली के पैसे' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'note-50',
                    text: {
                      en: 'Riya receives ₹50 as a Diwali gift from Dadi.',
                      hi: 'रिया को दादी से दिवाली पर ₹50 मिलते हैं।',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'gullak',
                    text: {
                      en: 'She saves ₹30 in her gullak and spends ₹20 on sweets to share.',
                      hi: 'वह ₹30 गुल्लक में बचाती है और ₹20 की मिठाई सबके साथ बाँटने के लिए लेती है।',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much did Riya save?', hi: 'रिया ने कितने पैसे बचाए?' },
                    options: [
                      { id: 'a', label: { en: '₹30', hi: '₹30' }, isCorrect: true },
                      { id: 'b', label: { en: '₹50', hi: '₹50' }, isCorrect: false },
                    ],
                    explanation: { en: 'Riya saved ₹30 in her gullak.', hi: 'रिया ने गुल्लक में ₹30 बचाए।' },
                  },
                ],
              },
            ],
          },
          {
            id: '9-10-s2-treasure',
            streetId: '9-10-s2',
            kind: 'treasure',
            title: { en: 'Banker Treasure', hi: 'बैंकर का खज़ाना' },
            artId: 'treasure',
            stickerId: 'sticker-star',
            stickerName: { en: 'Gold Star', hi: 'सुनहरा सितारा' },
            exercises: [],
          },
        ],
      },
    ],
  },
};

export const ALL_STICKERS = [
  { id: 'sticker-mango', name: { en: 'Golden Mango', hi: 'सुनहरा आम' }, artId: 'mango' },
  { id: 'sticker-gullak', name: { en: 'Lucky Gullak', hi: 'शुभ गुल्लक' }, artId: 'gullak' },
  { id: 'sticker-sharbat', name: { en: 'Rose Sharbat', hi: 'गुलाब शरबत' }, artId: 'sharbat' },
  { id: 'sticker-kite', name: { en: 'Festival Kite', hi: 'त्योहार की पतंग' }, artId: 'kite' },
  { id: 'sticker-chai', name: { en: 'Chai Kettle', hi: 'चाय की केतली' }, artId: 'tea' },
  { id: 'sticker-star', name: { en: 'Gold Star', hi: 'सुनहरा सितारा' }, artId: 'star' },
];
