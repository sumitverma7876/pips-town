export interface BilingualText {
  en: string;
  hi: string;
  hinglish?: string;
}

export interface ExploreFactCard {
  id: string;
  artId: string;
  category: BilingualText;
  title: BilingualText;
  fact: BilingualText;
  funDetail: BilingualText;
  parentTip: BilingualText;
}

export interface ExploreStoryPanel {
  id: string;
  artId: string;
  text: BilingualText;
}

export interface ExploreStory {
  id: string;
  artId: string;
  title: BilingualText;
  moral: BilingualText;
  panels: ExploreStoryPanel[];
}

export interface ExploreQuizOption {
  id: string;
  label: BilingualText;
  isCorrect: boolean;
}

export interface ExploreQuizQuestion {
  id: string;
  artId: string;
  question: BilingualText;
  options: ExploreQuizOption[];
  explanation: BilingualText;
}

export const EXPLORE_FACT_CARDS: ExploreFactCard[] = [
  {
    id: 'gk-peacock',
    artId: 'peacock',
    category: { en: 'India & Nature', hi: 'भारत और प्रकृति' },
    title: { en: "India's National Bird: Peacock", hi: 'भारत का राष्ट्रीय पक्षी: मोर' },
    fact: {
      en: 'The Indian Peacock is famous for its bright blue neck and colourful tail feathers.',
      hi: 'भारतीय मोर अपनी चमकदार नीली गर्दन और रंग-बिरंगे पंखों के लिए जाना जाता है।',
    },
    funDetail: {
      en: 'When it rains, peacocks often spread their feathers like a giant fan and dance!',
      hi: 'बारिश होने पर मोर अक्सर अपने पंख बड़े पंखे की तरह फैलाकर नाचते हैं!',
    },
    parentTip: {
      en: 'Ask your child to count the colours they can spot on a peacock feather.',
      hi: 'बच्चे से पूछें कि वह मोर के पंख में कितने रंग देख सकता है।',
    },
  },
  {
    id: 'gk-trees-oxygen',
    artId: 'tree',
    category: { en: 'Science Around Us', hi: 'हमारे आस-पास विज्ञान' },
    title: { en: 'Why Trees Give Oxygen', hi: 'पेड़ ऑक्सीजन क्यों देते हैं' },
    fact: {
      en: 'Trees drink water through their roots and use sunlight to make their own food in their leaves.',
      hi: 'पेड़ अपनी जड़ों से पानी पीते हैं और धूप की मदद से पत्तियों में अपना खाना बनाते हैं।',
    },
    funDetail: {
      en: 'While making food, trees release fresh oxygen into the air—the exact air we breathe!',
      hi: 'खाना बनाते समय पेड़ हवा में ताज़ी ऑक्सीजन छोड़ते हैं—यही हवा हम सांस में लेते हैं!',
    },
    parentTip: {
      en: 'Take a deep breath together near a neem or mango tree and thank the leaves.',
      hi: 'नीम या आम के पेड़ के पास साथ में गहरी सांस लें और पत्तियों को धन्यवाद कहें।',
    },
  },
  {
    id: 'gk-rain',
    artId: 'rain',
    category: { en: 'Weather & Earth', hi: 'मौसम और धरती' },
    title: { en: 'How Rain Forms', hi: 'बारिश कैसे होती है' },
    fact: {
      en: 'The warm sun heats up water in rivers and ponds, turning it into invisible mist that floats up.',
      hi: 'गर्म सूरज नदियों और तालाबों के पानी को भाप बनाकर ऊपर आकाश में भेजता है।',
    },
    funDetail: {
      en: 'High in the cool sky, the mist joins together into heavy clouds and falls back down as rain!',
      hi: 'ऊपर ठंडे आकाश में यह भाप बादल बन जाती है और फिर बारिश की बूंदों के रूप में बरसती है!',
    },
    parentTip: {
      en: 'Watch steam rising from warm water at home to show how water floats up.',
      hi: 'घर पर गर्म पानी से उठती भाप दिखाकर समझाएं कि पानी ऊपर कैसे जाता है।',
    },
  },
  {
    id: 'gk-solar-system',
    artId: 'solar-system',
    category: { en: 'Space', hi: 'अंतरिक्ष' },
    title: { en: 'Our Solar System', hi: 'हमारा सौर मंडल' },
    fact: {
      en: 'The Sun sits at the centre like a giant glowing lamp, and eight planets travel around it.',
      hi: 'सूरज बीच में एक बड़े चमकते दीपक की तरह है, और आठ ग्रह इसके चारों ओर घूमते हैं।',
    },
    funDetail: {
      en: 'Earth is the third planet from the Sun—just the right distance for water, trees, and us!',
      hi: 'पृथ्वी सूरज से तीसरा ग्रह है—पानी, पेड़ों और हमारे रहने के लिए बिल्कुल सही जगह!',
    },
    parentTip: {
      en: 'Use a round fruit like an orange for the Sun and a small grape for Earth.',
      hi: 'सूरज के लिए संतरा और पृथ्वी के लिए एक छोटा अंगूर दिखाकर समझाएं।',
    },
  },
];

export const EXPLORE_STORIES: ExploreStory[] = [
  {
    id: 'story-shared-tiffin',
    artId: 'tiffin',
    title: { en: 'The Shared Tiffin', hi: 'साझा टिफिन' },
    moral: {
      en: 'Sharing a little makes everyone’s day brighter.',
      hi: 'थोड़ा सा बांटने से सबका दिन खुशहाल बन जाता है।',
    },
    panels: [
      {
        id: 'p1',
        artId: 'tiffin',
        text: {
          en: 'At lunch break, Aarav opened his tiffin and saw two warm parathas and sweet mango slices.',
          hi: 'लंच ब्रेक में आरव ने अपना टिफिन खोला और उसमें दो गरम पराठे और मीठे आम के टुकड़े देखे।',
          hinglish: 'Lunch break mein Aarav ne apna tiffin khola aur usme do garam parathe aur meethe aam ke tukde dekhe.',
        },
      },
      {
        id: 'p2',
        artId: 'friends',
        text: {
          en: 'His friend Kabir looked sad—his tiffin had accidentally fallen on the bus.',
          hi: 'उसका दोस्त कबीर उदास था—उसका टिफिन गलती से बस में गिर गया था।',
        },
      },
      {
        id: 'p3',
        artId: 'mango',
        text: {
          en: 'Aarav smiled and shared one paratha and half the mangoes. Both friends ate happily together!',
          hi: 'आरव मुस्कुराया और उसने एक पराठा व आधे आम बांट लिए। दोनों दोस्तों ने खुशी-खुशी साथ खाना खाया!',
        },
      },
    ],
  },
  {
    id: 'story-honest-coin',
    artId: 'coin-5',
    title: { en: 'The Honest Coin', hi: 'ईमानदारी का सिक्का' },
    moral: {
      en: 'Being honest builds trust that is worth more than any coin.',
      hi: 'ईमानदारी से जो भरोसा बनता है, वह किसी भी सिक्के से ज़्यादा कीमती है।',
    },
    panels: [
      {
        id: 'p1',
        artId: 'kirana',
        text: {
          en: 'Meera bought a ₹5 pencil at the kirana shop and walked back home.',
          hi: 'मीरा ने किराना दुकान से ₹5 की पेंसिल खरीदी और घर लौट आई।',
        },
      },
      {
        id: 'p2',
        artId: 'coin-5',
        text: {
          en: 'At the gate, she noticed the shopkeeper had given her an extra ₹5 coin by mistake.',
          hi: 'दरवाज़े पर उसने देखा कि दुकानदार ने गलती से ₹5 का एक अतिरिक्त सिक्का दे दिया है।',
        },
      },
      {
        id: 'p3',
        artId: 'peacock',
        text: {
          en: 'Meera ran back and returned the coin. The shopkeeper smiled and thanked her for being so honest!',
          hi: 'मीरा दौड़कर वापस गई और सिक्का लौटा दिया। दुकानदार मुस्कुराया और उसकी ईमानदारी के लिए धन्यवाद कहा!',
        },
      },
    ],
  },
];

export const EXPLORE_QUIZZES: ExploreQuizQuestion[] = [
  {
    id: 'quiz-1',
    artId: 'peacock',
    question: {
      en: 'Which bird is the National Bird of India?',
      hi: 'भारत का राष्ट्रीय पक्षी कौन सा है?',
    },
    options: [
      { id: 'a', label: { en: 'Peacock', hi: 'मोर' }, isCorrect: true },
      { id: 'b', label: { en: 'Sparrow', hi: 'गौरैया' }, isCorrect: false },
      { id: 'c', label: { en: 'Crow', hi: 'कौआ' }, isCorrect: false },
    ],
    explanation: {
      en: 'The Indian Peacock is our National Bird, known for its colourful feathers.',
      hi: 'भारतीय मोर हमारा राष्ट्रीय पक्षी है, जो अपने रंग-बिरंगे पंखों के लिए जाना जाता है।',
    },
  },
  {
    id: 'quiz-2',
    artId: 'tree',
    question: {
      en: 'What fresh gas do trees give us to breathe?',
      hi: 'पेड़ हमें सांस लेने के लिए कौन सी ताज़ी गैस देते हैं?',
    },
    options: [
      { id: 'a', label: { en: 'Smoke', hi: 'धुआँ' }, isCorrect: false },
      { id: 'b', label: { en: 'Oxygen', hi: 'ऑक्सीजन' }, isCorrect: true },
      { id: 'c', label: { en: 'Steam', hi: 'भाप' }, isCorrect: false },
    ],
    explanation: {
      en: 'Trees release oxygen while making food in their leaves.',
      hi: 'पेड़ अपनी पत्तियों में खाना बनाते समय ऑक्सीजन छोड़ते हैं।',
    },
  },
  {
    id: 'quiz-3',
    artId: 'solar-system',
    question: {
      en: 'Which planet is our home in the Solar System?',
      hi: 'सौर मंडल में हमारा घर कौन सा ग्रह है?',
    },
    options: [
      { id: 'a', label: { en: 'Mars', hi: 'मंगल' }, isCorrect: false },
      { id: 'b', label: { en: 'Earth', hi: 'पृथ्वी' }, isCorrect: true },
      { id: 'c', label: { en: 'Saturn', hi: 'शनि' }, isCorrect: false },
    ],
    explanation: {
      en: 'Earth is the third planet from the Sun, with water, air, and life.',
      hi: 'पृथ्वी सूरज से तीसरा ग्रह है, जहाँ पानी, हवा और जीवन है।',
    },
  },
  {
    id: 'quiz-4',
    artId: 'coin-5',
    question: {
      en: 'If a shopkeeper gives you extra change by mistake, what is the kindest thing to do?',
      hi: 'अगर दुकानदार गलती से ज़्यादा पैसे दे दे, तो सबसे सही काम क्या है?',
    },
    options: [
      { id: 'a', label: { en: 'Hide it in your pocket', hi: 'जेब में छुपा लेना' }, isCorrect: false },
      { id: 'b', label: { en: 'Return the extra money', hi: 'अतिरिक्त पैसे लौटा देना' }, isCorrect: true },
      { id: 'c', label: { en: 'Spend it quickly', hi: 'जल्दी से खर्च कर देना' }, isCorrect: false },
    ],
    explanation: {
      en: 'Returning extra change is honest and helps everyone trust each other.',
      hi: 'अतिरिक्त पैसे लौटाना ईमानदारी है और इससे सबका भरोसा बढ़ता है।',
    },
  },
];
