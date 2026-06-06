export type LandingPage = {
  slug: string;
  title: string;
  eyebrow: string;
  keyword: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  prayer?: string;
  verse?: string;
  reference?: string;
  sections: Array<{
    heading: string;
    body: string;
  }>;
  related: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
};

export const landingPages: LandingPage[] = [
  {
    slug: "prayer-for-anxiety",
    title: "Prayer for Anxiety",
    eyebrow: "Peace when your mind feels loud",
    keyword: "prayer for anxiety",
    description:
      "A gentle prayer for anxiety with Scripture, encouragement, and quiet next steps for finding peace with God.",
    intro:
      "Anxiety can make even ordinary moments feel heavy. This page offers a short prayer, a grounding Bible verse, and gentle encouragement for returning to peace one breath at a time.",
    image: "/images/morning-window.png",
    imageAlt: "Soft morning window scene for a prayer for anxiety",
    prayer:
      "Lord, quiet the thoughts that keep circling. Help me breathe slowly, receive Your care, and remember that I am not alone in this moment.",
    verse: "Cast all your anxiety on him because he cares for you.",
    reference: "1 Peter 5:7",
    sections: [
      {
        heading: "How to pray when anxiety rises",
        body:
          "Start with honesty instead of polished words. Tell God what feels tense, name what you cannot control, and ask for peace for the next small step.",
      },
      {
        heading: "A calming faith practice",
        body:
          "Read one verse slowly, place a hand over your heart, and repeat a simple breath prayer: Lord, I receive Your peace.",
      },
    ],
    related: ["morning-prayer", "bible-verses-for-stress", "christian-encouragement"],
    faq: [
      {
        question: "What is a simple prayer for anxiety?",
        answer:
          "A simple prayer for anxiety asks God for calm, presence, and trust: Lord, steady my heart and help me rest in Your care.",
      },
      {
        question: "What Bible verse helps with anxiety?",
        answer:
          "1 Peter 5:7 is a helpful verse because it reminds you to cast anxiety on God because He cares for you.",
      },
    ],
  },
  {
    slug: "prayer-before-sleep",
    title: "Prayer Before Sleep",
    eyebrow: "Release the day gently",
    keyword: "prayer before sleep",
    description:
      "A peaceful prayer before sleep with Scripture and a simple bedtime reflection for ending the day with God.",
    intro:
      "Evening prayer can help your mind soften after a full day. Use this quiet rhythm to release what is unfinished and rest in God's care.",
    image: "/images/bedside-candle.png",
    imageAlt: "Bedside candle scene for a prayer before sleep",
    prayer:
      "God, I give this day back to You. Hold what I cannot finish, settle my thoughts, and cover my sleep with Your peace.",
    verse: "In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.",
    reference: "Psalm 4:8",
    sections: [
      {
        heading: "A quiet way to end the day",
        body:
          "Name one gratitude, one worry you are releasing, and one place where you noticed grace. Keep it simple enough to repeat nightly.",
      },
      {
        heading: "When sleep feels difficult",
        body:
          "Turn your attention from the full day to the faithful presence of God. Rest does not require every problem to be solved first.",
      },
    ],
    related: ["prayer-for-anxiety", "christian-encouragement", "bible-verses-for-stress"],
    faq: [
      {
        question: "What should I pray before sleep?",
        answer:
          "Pray with gratitude, release, and trust. Thank God for the day, give Him your concerns, and ask for peaceful rest.",
      },
      {
        question: "What Psalm is good before bed?",
        answer:
          "Psalm 4:8 is often comforting before sleep because it speaks of lying down in peace and safety with the Lord.",
      },
    ],
  },
  {
    slug: "morning-prayer",
    title: "Morning Prayer",
    eyebrow: "Begin with God, not pressure",
    keyword: "morning prayer",
    description:
      "A gentle morning prayer for peace, focus, gratitude, and a faithful start to your day.",
    intro:
      "Morning prayer does not have to be long to be meaningful. A few quiet minutes can help you begin the day with peace instead of pressure.",
    image: "/images/morning-window.png",
    imageAlt: "Warm morning light image for a Christian morning prayer",
    prayer:
      "Lord, meet me at the beginning of this day. Give me peace for my thoughts, wisdom for my choices, and a gentle heart toward others.",
    verse: "Let the morning bring me word of your unfailing love, for I have put my trust in you.",
    reference: "Psalm 143:8",
    sections: [
      {
        heading: "A simple morning prayer rhythm",
        body:
          "Begin with gratitude, read one verse, pray one honest sentence, and choose one intention for how you want to move through the day.",
      },
      {
        heading: "Why morning prayer helps",
        body:
          "Prayer helps you start from a place of trust. It turns your attention toward God before your calendar, messages, or worries take over.",
      },
    ],
    related: ["christian-morning-routine", "prayer-for-anxiety", "christian-encouragement"],
    faq: [
      {
        question: "How do I start a morning prayer?",
        answer:
          "Start by thanking God for the day, asking for guidance, and naming one area where you need peace or wisdom.",
      },
      {
        question: "How long should morning prayer be?",
        answer:
          "Morning prayer can be a few minutes. Consistency and honesty matter more than length.",
      },
    ],
  },
  {
    slug: "bible-verses-for-stress",
    title: "Bible Verses for Stress",
    eyebrow: "Scripture for a crowded mind",
    keyword: "Bible verses for stress",
    description:
      "Comforting Bible verses for stress with short reflections and peaceful Christian encouragement.",
    intro:
      "When stress makes your thoughts feel crowded, Scripture can give you a steadier place to stand. These verses offer rest, courage, and perspective.",
    image: "/images/open-bible.png",
    imageAlt: "Open Bible image for Bible verses for stress",
    verse: "Come to me, all you who are weary and burdened, and I will give you rest.",
    reference: "Matthew 11:28",
    sections: [
      {
        heading: "Verses to return to when stress feels heavy",
        body:
          "Matthew 11:28, 1 Peter 5:7, Psalm 4:8, and Isaiah 41:10 are grounding passages for weary, anxious, or overwhelmed moments.",
      },
      {
        heading: "How to use Scripture when stressed",
        body:
          "Choose one verse and read it slowly three times. Let one phrase become your prayer for the next hour.",
      },
    ],
    related: ["prayer-for-anxiety", "prayer-before-sleep", "christian-encouragement"],
    faq: [
      {
        question: "What Bible verse is best for stress?",
        answer:
          "Matthew 11:28 is a comforting verse for stress because Jesus invites the weary and burdened to come to Him for rest.",
      },
      {
        question: "How can Scripture calm stress?",
        answer:
          "Scripture helps redirect attention from pressure to God's presence, promises, and care.",
      },
    ],
  },
  {
    slug: "prayer-for-family",
    title: "Prayer for Family",
    eyebrow: "Gentleness for home and relationships",
    keyword: "prayer for family",
    description:
      "A warm prayer for family, peace at home, patience, forgiveness, and loving Christian encouragement.",
    intro:
      "Family life can be beautiful and tender, but it can also feel complicated. This prayer asks God for patience, wisdom, forgiveness, and peace at home.",
    image: "/images/linen-journal.png",
    imageAlt: "Journal image for writing a prayer for family",
    prayer:
      "Lord, bless my family with patience, honesty, and tenderness. Help us listen well, forgive quickly, and choose love in ordinary moments.",
    verse: "Above all, love each other deeply, because love covers over a multitude of sins.",
    reference: "1 Peter 4:8",
    sections: [
      {
        heading: "A prayer for peace at home",
        body:
          "Ask God to shape the tone of your words, soften defensive places, and help each person feel seen and loved.",
      },
      {
        heading: "Small ways to practice faith in family life",
        body:
          "Speak one kind sentence, pause before responding, and pray for the person who feels hardest to understand today.",
      },
    ],
    related: ["christian-encouragement", "morning-prayer", "prayer-for-anxiety"],
    faq: [
      {
        question: "How do I pray for my family?",
        answer:
          "Pray for protection, patience, healing, honest communication, and love that reflects the heart of Christ.",
      },
      {
        question: "What verse can I pray over my family?",
        answer:
          "1 Peter 4:8 is a meaningful verse to pray because it points your family toward deep, forgiving love.",
      },
    ],
  },
  {
    slug: "christian-morning-routine",
    title: "Christian Morning Routine",
    eyebrow: "A quiet rhythm for daily peace",
    keyword: "Christian morning routine",
    description:
      "Build a simple Christian morning routine with prayer, gratitude, Scripture, quiet time, and journaling.",
    intro:
      "A Christian morning routine should feel supportive, not performative. The goal is to begin with God in a way that is peaceful enough to repeat.",
    image: "/images/linen-journal.png",
    imageAlt: "Journal and Bible-inspired image for a Christian morning routine",
    sections: [
      {
        heading: "A simple four-step rhythm",
        body:
          "Pray briefly, write three lines of gratitude, read a short passage of Scripture, and journal one honest sentence about the day ahead.",
      },
      {
        heading: "Keep it small and sustainable",
        body:
          "A routine that takes five to ten minutes can still change the emotional tone of your morning.",
      },
    ],
    related: ["morning-prayer", "prayer-for-anxiety", "christian-encouragement"],
    faq: [
      {
        question: "What should be in a Christian morning routine?",
        answer:
          "A simple Christian morning routine can include prayer, gratitude, Scripture reading, quiet time, and journaling.",
      },
      {
        question: "How do I stay consistent?",
        answer:
          "Keep the routine short, place your Bible or journal where you will see it, and start again gently when you miss a day.",
      },
    ],
  },
  {
    slug: "christian-encouragement",
    title: "Christian Encouragement",
    eyebrow: "Hope for tender days",
    keyword: "Christian encouragement",
    description:
      "Gentle Christian encouragement for difficult days, stress, anxiety, family life, and peaceful daily routines.",
    intro:
      "Christian encouragement is not about pretending life is easy. It is about remembering that God is near, grace is real, and one gentle step still matters.",
    image: "/images/open-bible.png",
    imageAlt: "Open Bible image for Christian encouragement and peaceful reflection",
    sections: [
      {
        heading: "A reminder for difficult days",
        body:
          "You are allowed to need rest, support, and prayer. God's kindness does not disappear when you feel tired or uncertain.",
      },
      {
        heading: "How to encourage your heart",
        body:
          "Choose one Scripture, pray one honest prayer, and let one small act of care be enough for this moment.",
      },
    ],
    related: ["prayer-for-anxiety", "prayer-before-sleep", "prayer-for-family"],
    faq: [
      {
        question: "What is Christian encouragement?",
        answer:
          "Christian encouragement points your heart back to God's presence, truth, grace, and steady love.",
      },
      {
        question: "How can I feel encouraged when life is hard?",
        answer:
          "Start small: read one verse, pray honestly, rest your body, and reach out to someone safe when you need support.",
      },
    ],
  },
];

export const supportPages = [
  {
    slug: "about",
    title: "About Stillwater",
    description:
      "Stillwater is a peaceful Christian lifestyle brand offering prayers, Scripture, encouragement, and quiet routines for everyday life.",
    body:
      "Stillwater was created for people who want faith to feel tender, practical, and present in ordinary life. The site offers prayer tools, Scripture guides, quiet routines, and encouragement without clutter or pressure.",
  },
  {
    slug: "contact",
    title: "Contact",
    description: "Contact Stillwater with questions, feedback, or partnership notes.",
    body:
      "For questions, content feedback, or collaboration ideas, reach out through your preferred contact channel connected to this project. Stillwater is designed to stay simple, helpful, and grounded in care.",
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "Privacy policy for Stillwater, a Christian lifestyle and prayer tool website.",
    body:
      "Stillwater is designed to be simple and privacy-conscious. The prayer tool can use local devotional content and may use configured AI services when enabled by the site owner. Do not submit private, medical, legal, or emergency information through the tool.",
  },
  {
    slug: "terms",
    title: "Terms",
    description: "Terms for using Stillwater prayer, Scripture, and encouragement content.",
    body:
      "Stillwater provides devotional lifestyle content for encouragement and reflection. It is not a substitute for professional medical, mental health, legal, or pastoral care. If you are in crisis, contact local emergency services or a trusted professional immediately.",
  },
  {
    slug: "faq",
    title: "FAQ",
    description: "Common questions about Stillwater prayers, Bible verses, encouragement, and routines.",
    body:
      "Stillwater offers short prayers, Bible verse guides, encouragement, and simple Christian lifestyle routines. The content is meant to be gentle, practical, and easy to return to.",
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}

export function getSupportPage(slug: string) {
  return supportPages.find((page) => page.slug === slug);
}
