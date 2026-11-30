/**
 * Sports nutrition page content (6 topics). Source of truth for /health/nutrition.
 * Edit the text here.
 */
export const nutritionIntro =
  "ست محطات تغذية ترافق السباحة قبل التدريب وأثناءه وبعده، ويوم البطولة، وخريطة ذهنية تلخص المحاور كلها. الكميات إرشادية وتختلف حسب الوزن وحجم التدريب.";

/** A white card: a short text, a list of chips (foods), or both */
export type NutritionCard = { title: string; text?: string; chips?: string[] };
/** The blue highlight box under the cards */
export type Callout = { label: string; text: string };
export type NutritionTable = { title: string; head: [string, string]; rows: [string, string][] };

export type NutritionTopic = {
  title: string;
  en: string;
  /** Short line under the title */
  lead?: string;
  cards: NutritionCard[];
  table?: NutritionTable;
  callout?: Callout;
};

export const nutritionTopics: NutritionTopic[] = [
  {
    title: "الكربوهيدرات",
    en: "Carbohydrates",
    lead: "الوقود الأساسي",
    cards: [
      { title: "الاحتياج اليومي", text: "من 5 إلى 10 جم لكل كجم حسب حجم التدريب (تدريب متوسط: 5 إلى 7، تدريب عالٍ: 6 إلى 10)." },
      { title: "المصادر", chips: ["أرز", "مكرونة", "شوفان", "بطاطس", "خبز أسمر", "موز", "تمر"] },
    ],
    callout: { label: "أثناء الحصص الأطول من ساعة", text: "من 30 إلى 60 جم في الساعة (مشروب رياضي أو موز)." },
  },
  {
    title: "البروتين",
    en: "Protein",
    lead: "للبناء والاستشفاء",
    cards: [
      { title: "الاحتياج اليومي", text: "من 1.4 إلى 2.0 جم لكل كجم." },
      { title: "التوزيع", text: "من 20 إلى 30 جم في كل وجبة، على 3 إلى 5 وجبات يوميًا." },
      { title: "المصادر", chips: ["دجاج", "سمك", "بيض", "حليب", "زبادي", "جبنة قريش", "بقوليات"] },
    ],
    callout: { label: "قبل النوم", text: "زبادي أو جبنة قريش." },
  },
  {
    title: "قبل التدريب",
    en: "Pre-training",
    cards: [
      {
        title: "قبله بـ 3 إلى 4 ساعات",
        text: "وجبة كاملة (من 1 إلى 4 جم كربوهيدرات لكل كجم)، مثل أرز مع دجاج، أو مكرونة بصلصة.",
      },
      { title: "قبله بـ 30 إلى 60 دقيقة", text: "وجبة خفيفة: موزة، أو توست بمربى، أو تمرات." },
    ],
    callout: { label: "تجنبي", text: "الأكل الدسم والحار والغني بالألياف، وأي طعام جديد." },
  },
  {
    title: "بعد التدريب",
    en: "Post-training",
    cards: [
      { title: "خلال 30 إلى 60 دقيقة", text: "كربوهيدرات مع 20 إلى 25 جم بروتين." },
      { title: "أمثلة", chips: ["حليب بالشوكولاتة مع موزة", "ساندويتش تونة", "زبادي مع شوفان وعسل"] },
    ],
    callout: { label: "مهم جدًا", text: "إذا كانت هناك حصة ثانية في نفس اليوم." },
  },
  {
    title: "الترطيب",
    en: "Hydration",
    cards: [
      { title: "قبل التدريب", text: "من 5 إلى 7 مل ماء لكل كجم، قبله بـ 4 ساعات." },
      { title: "أثناء التدريب", text: "زجاجة على حافة الحوض، ومن 150 إلى 250 مل كل 15 إلى 20 دقيقة." },
      { title: "بعد التدريب", text: "1.5 لتر لكل 1 كجم فاقد من الوزن." },
      { title: "مؤشر سريع", text: "لون البول أصفر فاتح." },
    ],
    callout: { label: "تنبيه", text: "فقدان 2% أو أكثر من وزن الجسم يقلل الأداء." },
  },
  {
    title: "تغذية يوم البطولة",
    en: "Competition Day Nutrition",
    cards: [
      {
        title: "قبل البطولة بيوم أو يومين",
        text: "زيادة الكربوهيدرات إلى 7 إلى 10 جم لكل كجم، وتقليل الألياف والدسم.",
      },
      {
        title: "قبل السباق بـ 3 إلى 4 ساعات",
        text: "وجبة خفيفة عالية الكربوهيدرات.",
        chips: ["شوفان بموز", "أرز أبيض مع دجاج مسلوق"],
      },
      { title: "بعد آخر سباق", text: "كربوهيدرات وبروتين خلال ساعة، مع تعويض السوائل." },
    ],
    table: {
      title: "بين السباقات",
      head: ["الفاصل", "ماذا تأكلين"],
      rows: [
        ["أقل من 30 دقيقة", "رشفات ماء أو مشروب رياضي"],
        ["من 30 إلى 90 دقيقة", "موز، تمر، عصير، بسكويت أبيض"],
        ["من 1.5 إلى 4 ساعات", "وجبة خفيفة قليلة الدسم والألياف"],
      ],
    },
    callout: { label: "قاعدة ذهبية", text: "لا تجربي أي طعام أو مكمل جديد يوم البطولة." },
  },
];

/** Mind map shown as the last step. Hydration appears once (the source map drew it twice). */
export const nutritionMap = {
  tabTitle: "الخريطة الذهنية",
  title: "الخريطة الذهنية لتغذية السباحات",
  center: ["التغذية للرياضيات", "السباحات"],
  /** side: "start" = right column, "end" = left column (RTL) */
  branches: [
    {
      title: "بناء العضلات واستشفاؤها: البروتين",
      color: "#d94f8c",
      side: "start",
      items: [
        "إصلاح الأنسجة",
        "مصادر حيوانية: دجاج، سمك، بيض، لحم، ألبان",
        "مصادر نباتية: عدس، فول، حمص، مكسرات",
        "الكمية مع كل وجبة",
      ],
    },
    {
      title: "الأداء والصحة العامة: الفيتامينات والمعادن",
      color: "#6fb83f",
      side: "start",
      items: ["المناعة: فيتامين D وفيتامين C", "الحديد والكالسيوم", "مضادات الأكسدة: التوت والخضروات الورقية"],
    },
    {
      title: "الوقود الأساسي: الكربوهيدرات",
      color: "#f0a23a",
      side: "end",
      items: ["الطاقة المستدامة", "أمثلة: شوفان، خبز، أرز، معكرونة، بطاطا", "أوقات تناولها: قبل التمرين وبعده"],
    },
    {
      title: "توقيت الوجبات قبل التمرين وبعده",
      color: "#e2703a",
      side: "end",
      items: [
        "وجبة ما قبل التمرين: سهلة الهضم، كربوهيدرات وبروتين",
        "وجبة ما بعد التمرين: تعويض الجليكوجين وبناء العضلات",
        "الوجبات الخفيفة",
      ],
    },
    {
      title: "ترطيب الجسم: السوائل والأملاح",
      color: "#1f4fa8",
      side: "end",
      items: [
        "تعويض المفقود",
        "الماء بكميات كافية",
        "مشروبات رياضية",
        "عند الجهد العالي",
        "سوائل ما بعد التدريب",
      ],
    },
  ],
};
