import { AgeBand, WorldCurriculum } from '../types/app';

export const CURRICULUM: Record<AgeBand, WorldCurriculum> = {
  '4-6': {
    ageBand: '4-6',
    worldTitle: { en: "Pip's Little Town", hi: 'पिप का छोटा शहर', hinglish: 'Pip ka Chhota Shehar' },
    streets: [
      {
        id: '4-6-s1',
        unitNumber: 1,
        tone: 'mango',
        eyebrow: { en: "PIP'S LITTLE TOWN", hi: 'पिप का छोटा शहर', hinglish: 'PIP KA CHHOTA SHEHAR' },
        title: { en: 'Count with Pip', hi: 'पिप के साथ गिनो', hinglish: 'Pip ke saath gino' },
        subtitle: { en: 'Mangoes, coins and the kirana.', hi: 'आम, सिक्के और किराना दुकान।', hinglish: 'Aam, sikke aur kirana dukaan.' },
        nodes: [
          {
            id: '4-6-s1-l1',
            streetId: '4-6-s1',
            kind: 'lesson',
            title: { en: 'Mango cart', hi: 'आम का ठेला', hinglish: 'Aam ka thela' },
            artId: 'mango',
            exercises: [
              {
                id: 'e1',
                type: 'count',
                prompt: {
                  en: 'Tap each mango to count them!',
                  hi: 'गिनने के लिए हर आम को छुओ!',
                  hinglish: 'Har aam ko tap karke gino!',
                },
                parentTip: { en: 'Encourage your child to tap one mango at a time.', hi: 'बच्चे को एक-एक करके आम छूने को कहें।', hinglish: 'Bacche ko ek ek karke aam chhoone ko kahein.' },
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
                prompt: { en: 'Which one is a sweet mango?', hi: 'इनमें से मीठा आम कौन सा है?', hinglish: 'Inmein se meetha aam kaun sa hai?' },
                options: [
                  { id: 'a', label: { en: 'Mango', hi: 'आम', hinglish: 'Aam' }, artId: 'mango', isCorrect: true },
                  { id: 'b', label: { en: 'Milk', hi: 'दूध', hinglish: 'Doodh' }, artId: 'milk', isCorrect: false },
                  { id: 'c', label: { en: 'Book', hi: 'किताब', hinglish: 'Kitaab' }, artId: 'book', isCorrect: false },
                ],
                explanation: { en: 'A mango is a bright yellow-orange fruit!', hi: 'आम एक पीला-नारंगी फल है!', hinglish: 'Aam ek peela narangi phal hai!' },
              },
              {
                id: 'e4',
                type: 'count',
                prompt: { en: 'Count 4 apples for the basket!', hi: 'टोकरी के लिए 4 सेब गिनो!', hinglish: 'Tokri ke liye 4 seb gino!' },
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
            title: { en: 'Coins!', hi: 'सिक्के!', hinglish: 'Sikke!' },
            artId: 'coin-5',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Tap the ₹5 coin!', hi: '₹5 का सिक्का छुओ!', hinglish: '₹5 ka sikka chhuo!' },
                options: [
                  { id: 'a', label: { en: '₹1', hi: '₹1', hinglish: '₹1' }, artId: 'coin-1', isCorrect: false },
                  { id: 'b', label: { en: '₹5', hi: '₹5', hinglish: '₹5' }, artId: 'coin-5', isCorrect: true },
                  { id: 'c', label: { en: '₹2', hi: '₹2', hinglish: '₹2' }, artId: 'coin-2', isCorrect: false },
                ],
                explanation: { en: 'Look for the number 5 on the gold-colored coin.', hi: 'सुनहरे सिक्के पर 5 लिखा है।', hinglish: 'Sunehre sikke par 5 likha hai.' },
              },
              {
                id: 'e2',
                type: 'pick',
                prompt: { en: 'Which coin is ₹2?', hi: '₹2 का सिक्का कौन सा है?', hinglish: '₹2 ka sikka kaun sa hai?' },
                options: [
                  { id: 'a', label: { en: '₹2', hi: '₹2', hinglish: '₹2' }, artId: 'coin-2', isCorrect: true },
                  { id: 'b', label: { en: '₹10', hi: '₹10', hinglish: '₹10' }, artId: 'coin-10', isCorrect: false },
                  { id: 'c', label: { en: '₹1', hi: '₹1', hinglish: '₹1' }, artId: 'coin-1', isCorrect: false },
                ],
                explanation: { en: 'The silver coin with 2 is ₹2.', hi: '2 लिखा हुआ सिक्का ₹2 का है।', hinglish: '2 likha hua sikka ₹2 ka hai.' },
              },
              {
                id: 'e3',
                type: 'count',
                prompt: { en: 'Count the ₹1 coins!', hi: '₹1 के सिक्के गिनो!', hinglish: '₹1 ke sikke gino!' },
                objectId: 'coin-1',
                targetCount: 3,
                choices: [2, 3, 4],
              },
              {
                id: 'e4',
                type: 'pick',
                prompt: { en: 'Which coin buys more?', hi: 'किस सिक्के से ज़्यादा चीज़ें आ सकती हैं?', hinglish: 'Kis sikke se zyada cheezein aa sakti hain?' },
                options: [
                  { id: 'a', label: { en: '₹1', hi: '₹1', hinglish: '₹1' }, artId: 'coin-1', isCorrect: false },
                  { id: 'b', label: { en: '₹10', hi: '₹10', hinglish: '₹10' }, artId: 'coin-10', isCorrect: true },
                ],
                explanation: { en: '₹10 is worth more than ₹1.', hi: '₹10 की कीमत ₹1 से ज़्यादा है।', hinglish: '₹10 ki keemat ₹1 se zyada hai.' },
              },
            ],
          },
          {
            id: '4-6-s1-l3',
            streetId: '4-6-s1',
            kind: 'lesson',
            title: { en: 'Pay at the kirana', hi: 'किराना पर भुगतान', hinglish: 'Kirana par bhugtan' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹3 for a pencil.', hi: 'पेंसिल के लिए ₹3 दो।', hinglish: 'Pencil ke liye ₹3 do.' },
                itemName: { en: 'Pencil', hi: 'पेंसिल', hinglish: 'Pencil' },
                itemArtId: 'pencil',
                targetAmount: 3,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e2',
                type: 'pay',
                prompt: { en: 'Pay ₹5 for a sweet mango.', hi: 'मीठे आम के लिए ₹5 दो।', hinglish: 'Meethe aam ke liye ₹5 do.' },
                itemName: { en: 'Mango', hi: 'आम', hinglish: 'Aam' },
                itemArtId: 'mango',
                targetAmount: 5,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e3',
                type: 'pay',
                prompt: { en: 'Pay ₹7 for a glass of sharbat.', hi: 'शरबत के लिए ₹7 दो।', hinglish: 'Sharbat ke liye ₹7 do.' },
                itemName: { en: 'Sharbat', hi: 'शरबत', hinglish: 'Sharbat' },
                itemArtId: 'sharbat',
                targetAmount: 7,
                availableDenominations: [1, 2, 5],
              },
              {
                id: 'e4',
                type: 'pay',
                prompt: { en: 'Pay ₹10 for a story book.', hi: 'कहानी की किताब के लिए ₹10 दो।', hinglish: 'Kahani ki kitaab ke liye ₹10 do.' },
                itemName: { en: 'Book', hi: 'किताब', hinglish: 'Kitaab' },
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
            title: { en: "Pip's Mango Morning", hi: 'पिप की आम वाली सुबह', hinglish: 'Pip ki Aam Wali Subah' },
            artId: 'book',
            exercises: [
              {
                id: 's1',
                type: 'story',
                title: { en: "Pip's Mango Morning", hi: 'पिप की आम वाली सुबह', hinglish: 'Pip ki Aam Wali Subah' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'mango',
                    text: {
                      en: 'Pip wakes up early in the morning and spots a cart of bright yellow mangoes in the neighbourhood.',
                      hi: 'पिप सुबह जल्दी उठता है और मोहल्ले में पीले आमों का ठेला देखता है।',
                      hinglish: 'Pip subah jaldi uthta hai aur mohalle mein peele aamon ka thela dekhta hai.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'coin-5',
                    text: {
                      en: 'Pip checks his pocket and finds a ₹5 coin. One sweet mango costs ₹5!',
                      hi: 'पिप अपनी जेब में देखता है और उसे ₹5 का एक सिक्का मिलता है। एक आम ₹5 का है!',
                      hinglish: 'Pip apni jeb mein dekhta hai aur use ₹5 ka ek sikka milta hai. Ek aam ₹5 ka hai!',
                    },
                  },
                  {
                    id: 'p3',
                    artId: 'kirana',
                    text: {
                      en: 'Pip happily pays ₹5 and shares the sweet mango with his friends.',
                      hi: 'पिप प्यार से ₹5 देता है और अपने दोस्तों के साथ मीठा आम बाँटता है।',
                      hinglish: 'Pip pyaar se ₹5 deta hai aur apne doston ke saath meetha aam baantta hai.',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much did one mango cost?', hi: 'एक आम कितने का था?', hinglish: 'Ek aam kitne ka tha?' },
                    options: [
                      { id: 'a', label: { en: '₹5', hi: '₹5', hinglish: '₹5' }, isCorrect: true },
                      { id: 'b', label: { en: '₹20', hi: '₹20', hinglish: '₹20' }, isCorrect: false },
                    ],
                    explanation: { en: 'The mango cost ₹5.', hi: 'एक आम ₹5 का था।', hinglish: 'Ek aam ₹5 ka tha.' },
                  },
                  {
                    id: 'q2',
                    prompt: { en: 'What did Pip do with the mango?', hi: 'पिप ने आम का क्या किया?', hinglish: 'Pip ne aam ka kya kiya?' },
                    options: [
                      { id: 'a', label: { en: 'Shared with friends', hi: 'दोस्तों के साथ बाँटा', hinglish: 'Doston ke saath baanta' }, isCorrect: true },
                      { id: 'b', label: { en: 'Hid it away', hi: 'छुपा दिया', hinglish: 'Chhupa diya' }, isCorrect: false },
                    ],
                    explanation: { en: 'Pip shared the sweet mango with his friends!', hi: 'पिप ने अपने दोस्तों के साथ आम बाँटा!', hinglish: 'Pip ne apne doston ke saath aam baanta!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s1-treasure',
            streetId: '4-6-s1',
            kind: 'treasure',
            title: { en: 'Mango Street Treasure', hi: 'आम गली का खज़ाना', hinglish: 'Aam Gali ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-mango',
            stickerName: { en: 'Golden Mango', hi: 'सुनहरा आम', hinglish: 'Sunehra Aam' },
            exercises: [],
          },
        ],
      },
      {
        id: '4-6-s2',
        unitNumber: 2,
        tone: 'parrot',
        eyebrow: { en: "PIP'S LITTLE TOWN", hi: 'पिप का छोटा शहर', hinglish: 'PIP KA CHHOTA SHEHAR' },
        title: { en: 'Need or want?', hi: 'ज़रूरत या चाहत?', hinglish: 'Zaroorat ya chahat?' },
        subtitle: { en: 'Choosing well, and the gullak.', hi: 'सही चुनाव, और गुल्लक।', hinglish: 'Sahi chunaav, aur gullak.' },
        nodes: [
          {
            id: '4-6-s2-l1',
            streetId: '4-6-s2',
            kind: 'lesson',
            title: { en: 'What do we need?', hi: 'हमें क्या चाहिए?', hinglish: 'Humein kya chahiye?' },
            artId: 'milk',
            exercises: [
              {
                id: 'e1',
                type: 'sort',
                prompt: { en: 'Is it a Need or a Want?', hi: 'यह ज़रूरत है या चाहत?', hinglish: 'Yeh zaroorat hai ya chahat?' },
                leftBin: { id: 'need', label: { en: 'Need', hi: 'ज़रूरत', hinglish: 'Zaroorat' } },
                rightBin: { id: 'want', label: { en: 'Want', hi: 'चाहत', hinglish: 'Chahat' } },
                items: [
                  {
                    id: 'i1',
                    label: { en: 'Milk', hi: 'दूध', hinglish: 'Doodh' },
                    artId: 'milk',
                    category: 'need',
                    note: { en: 'Healthy food helps us grow strong.', hi: 'सेहतमंद खाना हमें मजबूत बनाता है।', hinglish: 'Sehatmand khana humein mazboot banata hai.' },
                  },
                  {
                    id: 'i2',
                    label: { en: 'Balloon', hi: 'गुब्बारा', hinglish: 'Gubbara' },
                    artId: 'balloon',
                    category: 'want',
                    note: { en: 'Balloons are fun, but we do not need them every day.', hi: 'गुब्बारे मज़ेदार हैं, पर रोज़ ज़रूरी नहीं।', hinglish: 'Gubbare mazedar hain, par roz zaroori nahi.' },
                  },
                  {
                    id: 'i3',
                    label: { en: 'Pencil', hi: 'पेंसिल', hinglish: 'Pencil' },
                    artId: 'pencil',
                    category: 'need',
                    note: { en: 'We need a pencil for school work.', hi: 'स्कूल के काम के लिए पेंसिल ज़रूरी है।', hinglish: 'School ke kaam ke liye pencil zaroori hai.' },
                  },
                  {
                    id: 'i4',
                    label: { en: 'Ice cream', hi: 'आइसक्रीम', hinglish: 'Ice cream' },
                    artId: 'icecream',
                    category: 'want',
                    note: { en: 'Ice cream is a tasty treat!', hi: 'आइसक्रीम एक मज़ेदार ट्रीट है!', hinglish: 'Ice cream ek mazedar treat hai!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-l2',
            streetId: '4-6-s2',
            kind: 'lesson',
            title: { en: 'The gullak', hi: 'गुल्लक', hinglish: 'Gullak' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Where can we keep coins safe to save?', hi: 'हम सिक्के बचाकर कहाँ रख सकते हैं?', hinglish: 'Hum sikke bachakar kahan rakh sakte hain?' },
                options: [
                  { id: 'a', label: { en: 'Gullak', hi: 'गुल्लक', hinglish: 'Gullak' }, artId: 'gullak', isCorrect: true },
                  { id: 'b', label: { en: 'Balloon', hi: 'गुब्बारा', hinglish: 'Gubbara' }, artId: 'balloon', isCorrect: false },
                ],
                explanation: { en: 'A gullak keeps our saved coins safe!', hi: 'गुल्लक हमारे बचाए हुए सिक्के सुरक्षित रखती है!', hinglish: 'Gullak humare bachaye hue sikke surakshit rakhti hai!' },
              },
              {
                id: 'e2',
                type: 'pay',
                prompt: { en: 'Put ₹5 into the gullak!', hi: 'गुल्लक में ₹5 डालो!', hinglish: 'Gullak mein ₹5 daalo!' },
                itemName: { en: 'Gullak', hi: 'गुल्लक', hinglish: 'Gullak' },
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
            title: { en: 'Shopping for Nani', hi: 'नानी के लिए खरीदारी', hinglish: 'Nani ke liye kharidari' },
            artId: 'apple',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Pick 2 items for Nani within ₹10.', hi: 'नानी के लिए ₹10 के अंदर 2 चीज़ें चुनो।', hinglish: 'Nani ke liye ₹10 ke andar 2 cheezein chuno.' },
                budget: 10,
                requiredCount: 2,
                items: [
                  { id: 'm1', label: { en: 'Milk', hi: 'दूध', hinglish: 'Doodh' }, artId: 'milk', price: 5 },
                  { id: 'a1', label: { en: 'Apple', hi: 'सेब', hinglish: 'Seb' }, artId: 'apple', price: 4 },
                  { id: 't1', label: { en: 'Toy Car', hi: 'खिलौना कार', hinglish: 'Khilona Car' }, artId: 'toy', price: 9 },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-story',
            streetId: '4-6-s2',
            kind: 'story',
            title: { en: "Golu's Gullak", hi: 'गोलू की गुल्लक', hinglish: 'Golu ki Gullak' },
            artId: 'gullak',
            exercises: [
              {
                id: 's2',
                type: 'story',
                title: { en: "Golu's Gullak", hi: 'गोलू की गुल्लक', hinglish: 'Golu ki Gullak' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'gullak',
                    text: {
                      en: 'Golu drops a ₹2 coin into his clay gullak every Sunday.',
                      hi: 'गोलू हर रविवार अपनी मिट्टी की गुल्लक में ₹2 का सिक्का डालता है।',
                      hinglish: 'Golu har Sunday apni mitti ki gullak mein ₹2 ka sikka daalta hai.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'book',
                    text: {
                      en: 'Soon he has enough coins to buy a colorful picture book!',
                      hi: 'जल्द ही उसके पास एक रंगीन किताब खरीदने लायक सिक्के जमा हो जाते हैं!',
                      hinglish: 'Jald hi uske paas ek rangeen kitaab kharidne layak sikke jama ho jaate hain!',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What did Golu save for?', hi: 'गोलू ने किस चीज़ के लिए पैसे बचाए?', hinglish: 'Golu ne kis cheez ke liye paise bachaye?' },
                    options: [
                      { id: 'a', label: { en: 'Picture book', hi: 'रंगीन किताब', hinglish: 'Rangeen kitaab' }, isCorrect: true },
                      { id: 'b', label: { en: 'Balloon', hi: 'गुब्बारा', hinglish: 'Gubbara' }, isCorrect: false },
                    ],
                    explanation: { en: 'Golu saved his coins for a picture book!', hi: 'गोलू ने किताब के लिए सिक्के बचाए!', hinglish: 'Golu ne kitaab ke liye sikke bachaye!' },
                  },
                ],
              },
            ],
          },
          {
            id: '4-6-s2-treasure',
            streetId: '4-6-s2',
            kind: 'treasure',
            title: { en: 'Gullak Treasure', hi: 'गुल्लक का खज़ाना', hinglish: 'Gullak ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-gullak',
            stickerName: { en: 'Lucky Gullak', hi: 'शुभ गुल्लक', hinglish: 'Shubh Gullak' },
            exercises: [],
          },
        ],
      },
    ],
  },

  '7-8': {
    ageBand: '7-8',
    worldTitle: { en: "Meera's Market", hi: 'मीरा का बाज़ार', hinglish: 'Meera ka Bazaar' },
    streets: [
      {
        id: '7-8-s1',
        unitNumber: 1,
        tone: 'peacock',
        eyebrow: { en: "MEERA'S MARKET", hi: 'मीरा का बाज़ार', hinglish: 'MEERA KA BAZAAR' },
        title: { en: "Meera's sharbat stall", hi: 'मीरा की शरबत दुकान', hinglish: 'Meera ki sharbat dukaan' },
        subtitle: { en: 'Prices, earning and change.', hi: 'कीमत, कमाई और छुट्टे।', hinglish: 'Keemat, kamai aur chhutte.' },
        nodes: [
          {
            id: '7-8-s1-l1',
            streetId: '7-8-s1',
            kind: 'lesson',
            title: { en: 'Open the stall', hi: 'दुकान खोलो', hinglish: 'Dukaan kholo' },
            artId: 'sharbat',
            exercises: [
              {
                id: 'e1',
                type: 'sell',
                prompt: { en: 'Test each price for Meera’s sharbat!', hi: 'मीरा के शरबत की हर कीमत आज़माओ!', hinglish: 'Meera ke sharbat ki har keemat aazmao!' },
                itemName: { en: 'Sharbat', hi: 'शरबत', hinglish: 'Sharbat' },
                itemArtId: 'sharbat',
                options: [
                  { price: 5, customers: 6, costPerUnit: 2 },
                  { price: 10, customers: 4, costPerUnit: 2 },
                  { price: 20, customers: 1, costPerUnit: 2 },
                ],
                question: { en: 'Which price earned the most total money?', hi: 'किस कीमत पर सबसे ज़्यादा कमाई हुई?', hinglish: 'Kis keemat par sabse zyada kamai hui?' },
                bestPrice: 10,
                explanation: { en: '₹10 × 4 customers = ₹40, which is more than ₹30 or ₹20!', hi: '₹10 × 4 ग्राहक = ₹40, जो ₹30 और ₹20 से ज़्यादा है!', hinglish: '₹10 × 4 grahak = ₹40, jo ₹30 aur ₹20 se zyada hai!' },
              },
            ],
          },
          {
            id: '7-8-s1-l2',
            streetId: '7-8-s1',
            kind: 'lesson',
            title: { en: 'Kirana run', hi: 'किराना की दौड़', hinglish: 'Kirana ki daud' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹15 for milk and apples.', hi: 'दूध और सेब के लिए ₹15 दो।', hinglish: 'Doodh aur seb ke liye ₹15 do.' },
                itemName: { en: 'Groceries', hi: 'राशन', hinglish: 'Rashan' },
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
            title: { en: 'Change, please!', hi: 'छुट्टे दीजिए!', hinglish: 'Chhutte dijiye!' },
            artId: 'note-20',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'A kite costs ₹12. You give ₹20. How much change?', hi: 'पतंग ₹12 की है। आपने ₹20 दिए। कितने पैसे वापस मिलेंगे?', hinglish: 'Patang ₹12 ki hai. Aapne ₹20 diye. Kitne paise wapas milenge?' },
                options: [
                  { id: 'a', label: { en: '₹8', hi: '₹8', hinglish: '₹8' }, artId: 'coin-5', isCorrect: true },
                  { id: 'b', label: { en: '₹10', hi: '₹10', hinglish: '₹10' }, artId: 'coin-10', isCorrect: false },
                  { id: 'c', label: { en: '₹5', hi: '₹5', hinglish: '₹5' }, artId: 'coin-5', isCorrect: false },
                ],
                explanation: { en: '₹20 minus ₹12 equals ₹8 change.', hi: '₹20 में से ₹12 घटाने पर ₹8 बचते हैं।', hinglish: '₹20 mein se ₹12 ghatane par ₹8 bachte hain.' },
              },
            ],
          },
          {
            id: '7-8-s1-story',
            streetId: '7-8-s1',
            kind: 'story',
            title: { en: "Meera's Kite", hi: 'मीरा की पतंग', hinglish: 'Meera ki Patang' },
            artId: 'kite',
            exercises: [
              {
                id: 's3',
                type: 'story',
                title: { en: "Meera's Kite", hi: 'मीरा की पतंग', hinglish: 'Meera ki Patang' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'kite',
                    text: {
                      en: 'Meera counts her sharbat earnings and sees she has ₹25.',
                      hi: 'मीरा अपनी शरबत की कमाई गिनती है—उसके पास ₹25 हैं।',
                      hinglish: 'Meera apni sharbat ki kamai ginti hai aur dekhti hai ki uske paas ₹25 hain.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'note-10',
                    text: {
                      en: 'She buys a ₹15 kite and checks her ₹10 change carefully.',
                      hi: 'वह ₹15 की पतंग खरीदती है और ₹10 के छुट्टे ध्यान से गिनती है।',
                      hinglish: 'Woh ₹15 ki patang kharidti hai aur ₹10 ke chhutte dhyaan se ginti hai.',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much change did Meera get from ₹25?', hi: '₹25 में से मीरा को कितने पैसे वापस मिले?', hinglish: '₹25 mein se Meera ko kitne paise wapas mile?' },
                    options: [
                      { id: 'a', label: { en: '₹10', hi: '₹10', hinglish: '₹10' }, isCorrect: true },
                      { id: 'b', label: { en: '₹15', hi: '₹15', hinglish: '₹15' }, isCorrect: false },
                    ],
                    explanation: { en: '₹25 - ₹15 = ₹10.', hi: '₹25 - ₹15 = ₹10।', hinglish: '₹25 - ₹15 = ₹10.' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s1-treasure',
            streetId: '7-8-s1',
            kind: 'treasure',
            title: { en: 'Sharbat Stall Treasure', hi: 'शरबत दुकान का खज़ाना', hinglish: 'Sharbat Dukaan ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-sharbat',
            stickerName: { en: 'Rose Sharbat', hi: 'गुलाब शरबत', hinglish: 'Gulab Sharbat' },
            exercises: [],
          },
        ],
      },
      {
        id: '7-8-s2',
        unitNumber: 2,
        tone: 'gulabi',
        eyebrow: { en: "MEERA'S MARKET", hi: 'मीरा का बाज़ार', hinglish: 'MEERA KA BAZAAR' },
        title: { en: 'Save or spend?', hi: 'बचाएं या खर्च करें?', hinglish: 'Bachayein ya kharch karein?' },
        subtitle: { en: 'Saving up and smart shopping.', hi: 'बचत और समझदारी से खरीदारी।', hinglish: 'Bachat aur samajhdari se kharidari.' },
        nodes: [
          {
            id: '7-8-s2-l1',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Save or buy now?', hi: 'बचाएं या अभी खरीदें?', hinglish: 'Bachayein ya abhi kharidein?' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'sort',
                prompt: { en: 'Sort Needs and Wants!', hi: 'ज़रूरत और चाहत को अलग करो!', hinglish: 'Zaroorat aur chahat ko alag karo!' },
                leftBin: { id: 'need', label: { en: 'Need', hi: 'ज़रूरत', hinglish: 'Zaroorat' } },
                rightBin: { id: 'want', label: { en: 'Want', hi: 'चाहत', hinglish: 'Chahat' } },
                items: [
                  {
                    id: 'i1',
                    label: { en: 'School Book', hi: 'स्कूल की किताब', hinglish: 'School ki kitaab' },
                    artId: 'book',
                    category: 'need',
                    note: { en: 'Books help us learn every day.', hi: 'किताबें हमें रोज़ सीखने में मदद करती हैं।', hinglish: 'Kitaabein humein roz seekhne mein madad karti hain.' },
                  },
                  {
                    id: 'i2',
                    label: { en: 'Toy Car', hi: 'खिलौना कार', hinglish: 'Khilona Car' },
                    artId: 'toy',
                    category: 'want',
                    note: { en: 'Toys are fun to save up for!', hi: 'खिलौनों के लिए बचत करना मज़ेदार है!', hinglish: 'Khilonon ke liye bachat karna mazedar hai!' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-l2',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Smart shopper', hi: 'समझदार खरीदार', hinglish: 'Samajhdar kharidar' },
            artId: 'apple',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Buy 2 items within ₹20.', hi: '₹20 के अंदर 2 चीज़ें खरीदो।', hinglish: '₹20 ke andar 2 cheezein kharido.' },
                budget: 20,
                requiredCount: 2,
                items: [
                  { id: 'b1', label: { en: 'Book', hi: 'किताब', hinglish: 'Kitaab' }, artId: 'book', price: 12 },
                  { id: 'p1', label: { en: 'Pencil', hi: 'पेंसिल', hinglish: 'Pencil' }, artId: 'pencil', price: 5 },
                  { id: 't1', label: { en: 'Toy', hi: 'खिलौना', hinglish: 'Khilona' }, artId: 'toy', price: 18 },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-l3',
            streetId: '7-8-s2',
            kind: 'lesson',
            title: { en: 'Mela day', hi: 'मेला का दिन', hinglish: 'Mele ka din' },
            artId: 'balloon',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Pay ₹30 for mela tickets.', hi: 'मेले के टिकट के लिए ₹30 दो।', hinglish: 'Mele ke ticket ke liye ₹30 do.' },
                itemName: { en: 'Mela Ticket', hi: 'मेला टिकट', hinglish: 'Mela Ticket' },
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
            title: { en: 'The Lost ₹10 Note', hi: 'खोया हुआ ₹10 का नोट', hinglish: 'Khoya Hua ₹10 ka Note' },
            artId: 'note-10',
            exercises: [
              {
                id: 's4',
                type: 'story',
                title: { en: 'The Lost ₹10 Note', hi: 'खोया हुआ ₹10 का नोट', hinglish: 'Khoya Hua ₹10 ka Note' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'note-10',
                    text: {
                      en: 'Meera finds a ₹10 note near the neem tree and asks whose it is.',
                      hi: 'मीरा को नीम के पेड़ के पास ₹10 का नोट मिलता है और वह पूछती है कि यह किसका है।',
                      hinglish: 'Meera ko neem ke ped ke paas ₹10 ka note milta hai aur woh poochti hai ki yeh kiska hai.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'tea',
                    text: {
                      en: 'Chai uncle dropped it! He thanks Meera with a warm smile.',
                      hi: 'चाय वाले चाचा का नोट गिरा था! वे मीरा को मुस्कुराकर धन्यवाद देते हैं।',
                      hinglish: 'Chai wale chacha ka note gira tha! Woh Meera ko muskurakar thank you kehte hain.',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What did Meera do with the ₹10 note?', hi: 'मीरा ने ₹10 के नोट का क्या किया?', hinglish: 'Meera ne ₹10 ke note ka kya kiya?' },
                    options: [
                      { id: 'a', label: { en: 'Returned it', hi: 'वापस कर दिया', hinglish: 'Wapas kar diya' }, isCorrect: true },
                      { id: 'b', label: { en: 'Spent it', hi: 'खर्च कर दिया', hinglish: 'Kharch kar diya' }, isCorrect: false },
                    ],
                    explanation: { en: 'Meera returned the lost note to Chai uncle.', hi: 'मीरा ने खोया हुआ नोट वापस कर दिया।', hinglish: 'Meera ne khoya hua note wapas kar diya.' },
                  },
                ],
              },
            ],
          },
          {
            id: '7-8-s2-treasure',
            streetId: '7-8-s2',
            kind: 'treasure',
            title: { en: 'Mela Treasure', hi: 'मेले का खज़ाना', hinglish: 'Mele ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-kite',
            stickerName: { en: 'Festival Kite', hi: 'त्योहार की पतंग', hinglish: 'Tyohar ki Patang' },
            exercises: [],
          },
        ],
      },
    ],
  },

  '9-10': {
    ageBand: '9-10',
    worldTitle: { en: "Riya's Business", hi: 'रिया का बिज़नेस', hinglish: 'Riya ka Business' },
    streets: [
      {
        id: '9-10-s1',
        unitNumber: 1,
        tone: 'mango',
        eyebrow: { en: "RIYA'S BUSINESS", hi: 'रिया का बिज़नेस', hinglish: 'RIYA KA BUSINESS' },
        title: { en: 'Run a business', hi: 'बिज़नेस चलाओ', hinglish: 'Business chalao' },
        subtitle: { en: 'Costs, profit and fast change.', hi: 'लागत, मुनाफ़ा और तेज़ छुट्टे।', hinglish: 'Laagat, munafa aur tez chhutte.' },
        nodes: [
          {
            id: '9-10-s1-l1',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Costs and profit', hi: 'लागत और मुनाफ़ा', hinglish: 'Laagat aur munafa' },
            artId: 'tea',
            exercises: [
              {
                id: 'e1',
                type: 'sell',
                prompt: { en: 'Check revenue minus cost (₹4 per cup)!', hi: 'कमाई में से लागत (₹4 प्रति कप) घटाकर देखो!', hinglish: 'Kamai mein se laagat (₹4 per cup) ghatakar dekho!' },
                itemName: { en: 'Masala Chai', hi: 'मसाला चाय', hinglish: 'Masala Chai' },
                itemArtId: 'tea',
                options: [
                  { price: 6, customers: 5, costPerUnit: 4 },
                  { price: 10, customers: 4, costPerUnit: 4 },
                  { price: 15, customers: 1, costPerUnit: 4 },
                ],
                question: { en: 'Which price gives the highest profit?', hi: 'किस कीमत पर सबसे ज़्यादा मुनाफ़ा होता है?', hinglish: 'Kis keemat par sabse zyada munafa hota hai?' },
                bestPrice: 10,
                explanation: { en: 'At ₹10, profit is (₹10 - ₹4) × 4 = ₹24!', hi: '₹10 पर मुनाफ़ा (₹10 - ₹4) × 4 = ₹24 है!', hinglish: '₹10 par munafa (₹10 - ₹4) × 4 = ₹24 hai!' },
              },
            ],
          },
          {
            id: '9-10-s1-l2',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Fast change', hi: 'तेज़ छुट्टे', hinglish: 'Tez chhutte' },
            artId: 'note-50',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'A customer pays ₹50 for a ₹32 order. Change?', hi: 'ग्राहक ₹32 के लिए ₹50 देता है। कितने वापस दें?', hinglish: 'Grahak ₹32 ke liye ₹50 deta hai. Kitne wapas dein?' },
                options: [
                  { id: 'a', label: { en: '₹18', hi: '₹18', hinglish: '₹18' }, artId: 'note-10', isCorrect: true },
                  { id: 'b', label: { en: '₹22', hi: '₹22', hinglish: '₹22' }, artId: 'note-20', isCorrect: false },
                  { id: 'c', label: { en: '₹12', hi: '₹12', hinglish: '₹12' }, artId: 'note-10', isCorrect: false },
                ],
                explanation: { en: '₹50 - ₹32 = ₹18.', hi: '₹50 - ₹32 = ₹18।', hinglish: '₹50 - ₹32 = ₹18.' },
              },
            ],
          },
          {
            id: '9-10-s1-l3',
            streetId: '9-10-s1',
            kind: 'lesson',
            title: { en: 'Best deal', hi: 'सबसे अच्छा सौदा', hinglish: 'Sabse achha sauda' },
            artId: 'kirana',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'Which is cheaper per mango: 2 for ₹18 or 1 for ₹10?', hi: 'कौन सा सस्ता है: ₹18 में 2 आम या ₹10 में 1 आम?', hinglish: 'Kaun sa sasta hai: ₹18 mein 2 aam ya ₹10 mein 1 aam?' },
                options: [
                  { id: 'a', label: { en: '2 for ₹18 (₹9 each)', hi: '₹18 में 2 (₹9 प्रति आम)', hinglish: '₹18 mein 2 (₹9 ek aam)' }, artId: 'mango', isCorrect: true },
                  { id: 'b', label: { en: '1 for ₹10', hi: '₹10 में 1', hinglish: '₹10 mein 1' }, artId: 'mango', isCorrect: false },
                ],
                explanation: { en: '₹18 ÷ 2 = ₹9 per mango, which saves ₹1 each!', hi: '₹18 ÷ 2 = ₹9 प्रति आम, जो सस्ता है!', hinglish: '₹18 ÷ 2 = ₹9 ek aam, jo sasta hai!' },
              },
            ],
          },
          {
            id: '9-10-s1-story',
            streetId: '9-10-s1',
            kind: 'story',
            title: { en: 'The Too-Good Offer', hi: 'बहुत अच्छा ऑफ़र', hinglish: 'Bahut Achha Offer' },
            artId: 'book',
            exercises: [
              {
                id: 's5',
                type: 'story',
                title: { en: 'The Too-Good Offer', hi: 'बहुत अच्छा ऑफ़र', hinglish: 'Bahut Achha Offer' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'toy',
                    text: {
                      en: 'Riya sees a poster promising a free toy if she shares her home address.',
                      hi: 'रिया एक पोस्टर देखती है जिसमें घर का पता देने पर मुफ़्त खिलौने का वादा है।',
                      hinglish: 'Riya ek poster dekhti hai jismein ghar ka pata dene par muft khilone ka waada hai.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'book',
                    text: {
                      en: 'She asks her parents first—if an offer sounds too good to be true, pause and check!',
                      hi: 'वह पहले माता-पिता से पूछती है—अगर कोई ऑफ़र सच होने से ज़्यादा अच्छा लगे, तो रुककर जांचें!',
                      hinglish: 'Woh pehle mummy papa se poochti hai. Agar koi offer sach hone se zyada achha lage, toh ruk kar check karein!',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'What should you do when an offer asks for private info?', hi: 'जब कोई ऑफ़र निजी जानकारी मांगे तो क्या करें?', hinglish: 'Jab koi offer personal jaankari maange toh kya karein?' },
                    options: [
                      { id: 'a', label: { en: 'Ask a grown-up', hi: 'बड़ों से पूछें', hinglish: 'Badon se poochein' }, isCorrect: true },
                      { id: 'b', label: { en: 'Share immediately', hi: 'तुरंत बता दें', hinglish: 'Turant bata dein' }, isCorrect: false },
                    ],
                    explanation: { en: 'Always check with a trusted grown-up first.', hi: 'हमेशा पहले किसी बड़े से पूछें।', hinglish: 'Hamesha pehle kisi bade se poochein.' },
                  },
                ],
              },
            ],
          },
          {
            id: '9-10-s1-treasure',
            streetId: '9-10-s1',
            kind: 'treasure',
            title: { en: 'Business Treasure', hi: 'बिज़नेस का खज़ाना', hinglish: 'Business ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-chai',
            stickerName: { en: 'Chai Kettle', hi: 'चाय की केतली', hinglish: 'Chai ki Ketli' },
            exercises: [],
          },
        ],
      },
      {
        id: '9-10-s2',
        unitNumber: 2,
        tone: 'peacock',
        eyebrow: { en: "RIYA'S BUSINESS", hi: 'रिया का बिज़नेस', hinglish: 'RIYA KA BUSINESS' },
        title: { en: 'Plan your money', hi: 'पैसों की योजना', hinglish: 'Paison ki yojana' },
        subtitle: { en: 'Budgets, goals and the bank.', hi: 'बजट, लक्ष्य और बैंक।', hinglish: 'Budget, lakshya aur bank.' },
        nodes: [
          {
            id: '9-10-s2-l1',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'Goals', hi: 'लक्ष्य', hinglish: 'Lakshya' },
            artId: 'star',
            exercises: [
              {
                id: 'e1',
                type: 'pick',
                prompt: { en: 'You save ₹10 a week. How many weeks to save ₹50?', hi: 'आप हर हफ़्ते ₹10 बचाते हैं। ₹50 बचाने में कितने हफ़्ते लगेंगे?', hinglish: 'Aap har hafte ₹10 bachate hain. ₹50 bachane mein kitne hafte lagenge?' },
                options: [
                  { id: 'a', label: { en: '5 weeks', hi: '5 हफ़्ते', hinglish: '5 hafte' }, artId: 'note-50', isCorrect: true },
                  { id: 'b', label: { en: '2 weeks', hi: '2 हफ़्ते', hinglish: '2 hafte' }, artId: 'note-20', isCorrect: false },
                ],
                explanation: { en: '5 × ₹10 = ₹50.', hi: '5 × ₹10 = ₹50।', hinglish: '5 × ₹10 = ₹50.' },
              },
            ],
          },
          {
            id: '9-10-s2-l2',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'Budget the picnic', hi: 'पिकनिक का बजट', hinglish: 'Picnic ka budget' },
            artId: 'mango',
            exercises: [
              {
                id: 'e1',
                type: 'budget',
                prompt: { en: 'Pick 3 picnic items within ₹50.', hi: '₹50 के अंदर 3 पिकनिक की चीज़ें चुनो।', hinglish: '₹50 ke andar 3 picnic ki cheezein chuno.' },
                budget: 50,
                requiredCount: 3,
                items: [
                  { id: 'p1', label: { en: 'Mangoes', hi: 'आम', hinglish: 'Aam' }, artId: 'mango', price: 15 },
                  { id: 'p2', label: { en: 'Sharbat', hi: 'शरबत', hinglish: 'Sharbat' }, artId: 'sharbat', price: 15 },
                  { id: 'p3', label: { en: 'Apples', hi: 'सेब', hinglish: 'Seb' }, artId: 'apple', price: 15 },
                  { id: 'p4', label: { en: 'Toy', hi: 'खिलौना', hinglish: 'Khilona' }, artId: 'toy', price: 30 },
                ],
              },
            ],
          },
          {
            id: '9-10-s2-l3',
            streetId: '9-10-s2',
            kind: 'lesson',
            title: { en: 'The bank', hi: 'बैंक', hinglish: 'Bank' },
            artId: 'gullak',
            exercises: [
              {
                id: 'e1',
                type: 'pay',
                prompt: { en: 'Deposit ₹50 into your savings.', hi: 'अपनी बचत में ₹50 जमा करो।', hinglish: 'Apni bachat mein ₹50 jama karo.' },
                itemName: { en: 'Savings', hi: 'बचत', hinglish: 'Bachat' },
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
            title: { en: "Riya's Diwali Money", hi: 'रिया के दिवाली के पैसे', hinglish: 'Riya ke Diwali ke Paise' },
            artId: 'star',
            exercises: [
              {
                id: 's6',
                type: 'story',
                title: { en: "Riya's Diwali Money", hi: 'रिया के दिवाली के पैसे', hinglish: 'Riya ke Diwali ke Paise' },
                panels: [
                  {
                    id: 'p1',
                    artId: 'note-50',
                    text: {
                      en: 'Riya receives ₹50 as a Diwali gift from Dadi.',
                      hi: 'रिया को दादी से दिवाली पर ₹50 मिलते हैं।',
                      hinglish: 'Riya ko Dadi se Diwali par ₹50 milte hain.',
                    },
                  },
                  {
                    id: 'p2',
                    artId: 'gullak',
                    text: {
                      en: 'She saves ₹30 in her gullak and spends ₹20 on sweets to share.',
                      hi: 'वह ₹30 गुल्लक में बचाती है और ₹20 की मिठाई सबके साथ बाँटने के लिए लेती है।',
                      hinglish: 'Woh ₹30 gullak mein bachati hai aur ₹20 ki mithai sabke saath baantne ke liye leti hai.',
                    },
                  },
                ],
                questions: [
                  {
                    id: 'q1',
                    prompt: { en: 'How much did Riya save?', hi: 'रिया ने कितने पैसे बचाए?', hinglish: 'Riya ne kitne paise bachaye?' },
                    options: [
                      { id: 'a', label: { en: '₹30', hi: '₹30', hinglish: '₹30' }, isCorrect: true },
                      { id: 'b', label: { en: '₹50', hi: '₹50', hinglish: '₹50' }, isCorrect: false },
                    ],
                    explanation: { en: 'Riya saved ₹30 in her gullak.', hi: 'रिया ने गुल्लक में ₹30 बचाए।', hinglish: 'Riya ne gullak mein ₹30 bachaye.' },
                  },
                ],
              },
            ],
          },
          {
            id: '9-10-s2-treasure',
            streetId: '9-10-s2',
            kind: 'treasure',
            title: { en: 'Banker Treasure', hi: 'बैंकर का खज़ाना', hinglish: 'Banker ka Khazana' },
            artId: 'treasure',
            stickerId: 'sticker-star',
            stickerName: { en: 'Gold Star', hi: 'सुनहरा सितारा', hinglish: 'Sunehra Sitara' },
            exercises: [],
          },
        ],
      },
    ],
  },
};

export const ALL_STICKERS = [
  { id: 'sticker-mango', name: { en: 'Golden Mango', hi: 'सुनहरा आम', hinglish: 'Sunehra Aam' }, artId: 'mango' },
  { id: 'sticker-gullak', name: { en: 'Lucky Gullak', hi: 'शुभ गुल्लक', hinglish: 'Shubh Gullak' }, artId: 'gullak' },
  { id: 'sticker-sharbat', name: { en: 'Rose Sharbat', hi: 'गुलाब शरबत', hinglish: 'Gulab Sharbat' }, artId: 'sharbat' },
  { id: 'sticker-kite', name: { en: 'Festival Kite', hi: 'त्योहार की पतंग', hinglish: 'Tyohar ki Patang' }, artId: 'kite' },
  { id: 'sticker-chai', name: { en: 'Chai Kettle', hi: 'चाय की केतली', hinglish: 'Chai ki Ketli' }, artId: 'tea' },
  { id: 'sticker-star', name: { en: 'Gold Star', hi: 'सुनहरा सितारा', hinglish: 'Sunehra Sitara' }, artId: 'star' },
];
