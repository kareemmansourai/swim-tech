/**
 * Recovery and performance development page content (6 topics).
 * Source of truth for /health/recovery. Edit the text here.
 */
export const recoveryIntro =
  "الاستشفاء جزء أساسي من التدريب: به تستعيد السباحة طاقتها وتُصلح عضلاتها، فتتحسن وتتجنب الإجهاد والإصابات.";

/** A white card: text, bullet list, chips, or a mix */
export type RecoveryCard = {
  title: string;
  text?: string;
  items?: string[];
  chips?: string[];
  /** Left-to-right content such as English references */
  ltr?: boolean;
};
export type Callout = { label: string; text: string };
export type RecoveryTable = { title: string; head: string[]; rows: string[][] };

export type RecoveryTopic = {
  title: string;
  en: string;
  cards: RecoveryCard[];
  table?: RecoveryTable;
  callout?: Callout;
};

export const recoveryTopics: RecoveryTopic[] = [
  {
    title: "تعريف الاستشفاء وأهميته",
    en: "Definition and Importance",
    cards: [
      { title: "ما هو الاستشفاء؟", text: "عودة الجسم لحالته الطبيعية بعد المجهود البدني، وتعويض الطاقة وإصلاح العضلات." },
      {
        title: "أهميته",
        text: "هو جزء أساسي من التدريب؛ لأنه يساعد السباحة على تحسين مستواها وتجنب الإجهاد والإصابات.",
      },
    ],
  },
  {
    title: "ماذا يحدث للجسم بعد التدريب؟",
    en: "What Happens After Training",
    cards: [
      { title: "إجهاد العضلات", text: "تحتاج العضلات إلى الراحة لإصلاح الألياف العضلية." },
      { title: "نقص الجليكوجين", text: "يحتاج الجسم إلى الكربوهيدرات لتعويض الطاقة." },
      { title: "التعب العضلي والعصبي", text: "يحتاج الجسم إلى الاستشفاء لاستعادة القدرة على الأداء." },
    ],
  },
  {
    title: "الأخطاء الشائعة وتأثيرها",
    en: "Common Mistakes and Their Effects",
    cards: [
      {
        title: "الأخطاء الشائعة",
        items: [
          "قلة النوم والسهر.",
          "عدم تناول وجبة بعد التدريب.",
          "عدم شرب المياه الكافية.",
          "التدريب بشدة عالية يوميًا دون راحة.",
          "تجاهل آلام العضلات.",
          "عدم تسجيل الأزمنة ومتابعة التعب.",
          "أداء الاستشفاء النشط بشدة عالية.",
        ],
      },
      {
        title: "تأثيرها على السباحة",
        items: [
          "قلة النوم تقلل التركيز والأداء.",
          "سوء التغذية يؤخر إصلاح العضلات.",
          "عدم متابعة التعب يزيد احتمالية الإصابات.",
          "عدم تسجيل الأزمنة يصعّب معرفة مستوى التطور.",
        ],
      },
    ],
  },
  {
    title: "طرق الاستشفاء وتصحيح الأخطاء",
    en: "Recovery Methods",
    cards: [
      { title: "النوم", text: "من 8 إلى 9 ساعات يوميًا مع تثبيت موعد النوم." },
      {
        title: "الاستشفاء النشط (Active Recovery)",
        text: "سباحة خفيفة بسرعة منخفضة لمدة 15 إلى 20 دقيقة لتحسين تدفق الدم ومساعدة الجسم على التعافي.",
      },
      { title: "الإطالة (Stretching)", text: "تمارين إطالة الكتف والرجل والحوض بعد التدريب." },
      { title: "التغذية والمياه", text: "تناول البروتين والكربوهيدرات وشرب المياه لتعويض ما فقده الجسم." },
      { title: "وسائل مساعدة", chips: ["المساج الخفيف", "الاسترخاء", "تمارين التنفس", "الثلج عند الحاجة"] },
    ],
  },
  {
    title: "التطبيقات العملية في السباحة",
    en: "Practical Applications",
    cards: [
      {
        title: "تمرين الاستشفاء النشط",
        items: ["400 متر حرة خفيفة.", "4 × 50 متر رجلين بالبورد.", "200 متر ظهر خفيف."],
      },
      {
        title: "تمارين الإطالة",
        items: ["إطالة الكتف 20 ثانية لكل ذراع.", "إطالة العضلة الأمامية للفخذ.", "تمرين Lunge لإطالة عضلات الحوض والرجل."],
      },
      {
        title: "متابعة التعب وتسجيل الأزمنة",
        text: "تسجل السباحة بعد كل تمرين:",
        items: ["أفضل زمن (Best Time).", "زمن التمرين.", "عدد ساعات النوم.", "درجة التعب من 1 إلى 10.", "أي آلام أو إصابات."],
      },
    ],
    table: {
      title: "مثال على سجل المتابعة",
      head: ["اليوم", "زمن 100 م حرة", "النوم", "التعب من 10"],
      rows: [
        ["السبت", "1:15", "8 ساعات", "3"],
        ["الأحد", "1:18", "5 ساعات", "8"],
        ["الاثنين", "1:14", "9 ساعات", "2"],
      ],
    },
    callout: { label: "الهدف", text: "مقارنة الأزمنة ودرجات التعب لمعرفة مدى تطور الأداء واكتشاف الإجهاد مبكرًا." },
  },
  {
    title: "المراجع العلمية",
    en: "References",
    cards: [
      {
        title: "المراجع",
        ltr: true,
        items: [
          "Wilmore & Costill – Physiology of Sport and Exercise.",
          "International Society of Sports Nutrition (ISSN).",
          "American College of Sports Medicine (ACSM).",
          "World Aquatics – Swimming Training.",
          "Mujika (2017) – Training and Competition Loads in Swimming.",
        ],
      },
    ],
  },
];
