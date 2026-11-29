/**
 * Disqualification (DQ) page content. Source of truth for /rules/disqualification.
 * Edit the text here. Check the wording against the World Aquatics rulebook before submitting.
 */
export type StrokeRules = {
  ar: string;
  en: string;
  touch: string;
  legal: string[];
  /** Violations grouped under small headings */
  violations: { group: string; items: string[] }[];
};

export const dqConcept = {
  whatTitle: "ما هو الاستبعاد؟",
  whatEn: "Disqualification (DQ)",
  whatText:
    "الاستبعاد (Disqualification – DQ) هو إلغاء نتيجة السباحة في السباق بسبب مخالفة لقواعد البداية أو الأداء الفني أو اللوائح، وفق World Aquatics.",
  whoTitle: "من يراقب؟",
  whoText:
    "يتابع الحكام، وخاصة حكام الدوران (Inspectors of Turns)، التزام السباحات أثناء البداية والدوران والانتقال والنهاية.",
};

export const falseStart = {
  title: "الانطلاق الخاطئ",
  en: "False Start",
  text: "يحدث الانطلاق الخاطئ (False Start) عندما تتحرك السباحة أو تغادر مكانها قبل إشارة البدء الرسمية. وهو من أكثر أسباب الاستبعاد حساسية لأنه يمس عدالة السباق مباشرة.",
  forms: [
    { title: "التحرك قبل الإشارة", text: "القفز أو الاندفاع قبل صدور إشارة البدء." },
    { title: "عدم الثبات", text: "حركة واضحة بعد أمر الاستعداد وقبل الإشارة." },
    { title: "انطلاق مبكر في التتابع", text: "قفز التالية قبل أن تلمس زميلتها الحافة." },
    { title: "بداية الظهر", text: "وضعية غير قانونية قبل الإشارة، أو انزلاق القدمين." },
  ],
  startPlaces: [
    { title: "من المنصة", text: "الحرة، الصدر، الفراشة، الفردي المتنوع" },
    { title: "من داخل الماء", text: "الظهر، وأول سباحة في تتابع المتنوع" },
  ],
  casesTitle: "الحالات المرتبطة بالبداية التي تؤدي إلى الاستبعاد",
  cases: [
    { title: "الانطلاق قبل الإشارة", text: "يُسجَّل خطأ بداية وفق لوائح البطولة." },
    { title: "مخالفة وضعية البدء", text: "القدمان أو اليدان أو الجسم في غير الوضع المحدد، خاصة في الظهر." },
    { title: "خطأ التبديل في التتابع", text: "مغادرة المنصة قبل ملامسة الزميلة للحائط." },
    { title: "عدم إكمال السباق", text: "توقف أو انطلاق غير مكتمل ثم استئناف مخالف." },
    { title: "تجاهل تعليمات الحكم", text: "عدم الالتزام بالإرشادات قبل البداية." },
  ],
};

export const strokeRules: StrokeRules[] = [
  {
    ar: "السباحة الحرة",
    en: "Freestyle",
    touch: "بأي جزء من الجسم",
    legal: ["لمس الحائط بأي جزء من الجسم", "دوران أمامي أو مفتوح", "لا تزيد على 15 مترًا تحت الماء"],
    violations: [
      { group: "الغطس والدوران", items: ["تجاوز 15 مترًا تحت الماء بعد البداية أو الدوران", "الدوران أو الانتهاء دون لمس الحائط"] },
      { group: "القاع والحبل", items: ["المشي على القاع أو الدفع منه (الوقوف وحده مسموح في الحرة)", "شد الحبل الفاصل للتقدم"] },
    ],
  },
  {
    ar: "سباحة الظهر",
    en: "Backstroke",
    touch: "بأي جزء من الجسم",
    legal: ["لمس الحائط بأي جزء عند الدوران", "التحول للبطن كحركة مستمرة للدوران فقط", "العودة للظهر عند مغادرة الحائط"],
    violations: [
      { group: "وضع الجسم", items: ["الانقلاب على البطن أثناء السباحة أو قبل اللمس عند النهاية", "مغادرة الحائط في وضع غير قانوني"] },
      { group: "الغطس واللمس", items: ["أكثر من 15 مترًا تحت الماء", "عدم اللمس أثناء الدوران، أو اللمس عند النهاية والجسم ليس على الظهر"] },
    ],
  },
  {
    ar: "سباحة الصدر",
    en: "Breaststroke",
    touch: "بكلتا اليدين معًا",
    legal: ["لمس الحائط بكلتا اليدين في نفس الوقت", "اليدان منفصلتان", "اللمس عند سطح الماء أو فوقه أو تحته"],
    violations: [
      { group: "الذراعان", items: ["سحب اليدين للخلف بعد خط الوركين (عدا الضربة الأولى)", "خروج المرفقين فوق الماء أثناء التقدم"] },
      { group: "الرجلان", items: ["ركلة دولفين أو مقصية غير متماثلة", "عدم الدفع بباطن القدمين للخارج"] },
      { group: "التماثل والتنفس", items: ["حركة غير متماثلة في المستوى الأفقي", "عدم كسر الرأس لسطح الماء في كل دورة"] },
      { group: "اللمس", items: ["لمس بيد واحدة أو بيدين غير متزامنتين أو على مستويين", "وضع يد فوق الأخرى"] },
    ],
  },
  {
    ar: "سباحة الفراشة",
    en: "Butterfly",
    touch: "بكلتا اليدين معًا",
    legal: ["لمس الحائط بكلتا اليدين في نفس الوقت", "اليدان منفصلتان", "اللمس فوق الماء أو عنده أو تحته"],
    violations: [
      { group: "الذراعان", items: ["سحب أو إرجاع الذراعين بشكل متبادل أو تحت الماء"] },
      { group: "الرجلان", items: ["حركة متبادلة كالحرة، أو ركلة صدرية"] },
      { group: "اللمس والغطس", items: ["لمس بيد واحدة أو بيدين غير متزامنتين", "أكثر من 15 مترًا تحت الماء"] },
    ],
  },
];

export const medleyOrder = [
  { ar: "الفراشة", en: "Butterfly" },
  { ar: "الظهر", en: "Backstroke" },
  { ar: "الصدر", en: "Breaststroke" },
  { ar: "الحرة", en: "Freestyle" },
];

export const transitions = [
  { title: "من الفراشة إلى الظهر", legal: ["اللمس بكلتا اليدين معًا وفق قواعد الفراشة", "مغادرة الحائط على الظهر"], violation: "لمس بيد واحدة أو عدم تزامن، أو مغادرة بوضع غير قانوني." },
  { title: "من الظهر إلى الصدر", legal: ["اللمس وفق قواعد الظهر", "وضع الجسم القانوني للصدر عند البدء"], violation: "لمس غير قانوني أو مخالفة قواعد الانتقال." },
  { title: "من الصدر إلى الحرة", legal: ["اللمس بكلتا اليدين معًا وفق قواعد الصدر", "ثم بدء السباحة الحرة"], violation: "لمس بيد واحدة أو عدم تزامن، أو مخالفة الانتقال." },
];

export const generalViolations: { title: string; en?: string; text: string }[] = [
  { title: "عدم لمس الحائط", en: "Missed Wall", text: "عند نهاية المسافة أو أثناء الدوران." },
  { title: "الاستعانة بالقاع", text: "المشي على القاع أو الدفع منه، مع مراعاة الاستثناءات." },
  { title: "شد حبل الحارة", en: "Lane Rope Violation", text: "شد الحبل أو سحبه للتقدم، في الأساليب الأربعة." },
  { title: "إعاقة المنافسات", text: "السباحة في حارة أخرى أو عرقلة سباحة عمدًا." },
  { title: "عدم إكمال المسافة", text: "الخروج من المسبح قبل انتهاء السباق." },
];

export const touchSummary = [
  { label: "السباحة الحرة", text: "بأي جزء من الجسم" },
  { label: "سباحة الظهر", text: "بأي جزء من الجسم" },
  { label: "سباحة الصدر", text: "بكلتا اليدين في نفس الوقت" },
  { label: "سباحة الفراشة", text: "بكلتا اليدين في نفس الوقت" },
];

export const dqReferences = [
  { text: "World Aquatics – Competition Regulations, Swimming Rules.", url: "https://www.worldaquatics.com/" },
  { text: "USA Swimming – Rules & Regulations.", url: "https://www.usaswimming.org/about-usas/governance/rules-policies" },
  {
    text: "USA Swimming – Situations and Resolutions: Stroke and Turn.",
    url: "https://www.usaswimming.org/docs/default-source/officialsdocuments/officials-training-resources/situations-and-resolutions/situations-and-resolutions-stroke-and-turn.pdf",
  },
  { text: "U.S. Masters Swimming – Swimming Turns.", url: "https://www.usms.org/turns" },
];
