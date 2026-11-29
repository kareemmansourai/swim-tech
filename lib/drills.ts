/**
 * Swimming training drills page content. Source of truth for /training/drills.
 * Edit the text here.
 */
export const drillsIntro =
  "التدريبات التطبيقية تطوّر الأداء الفني والبدني وتحسّن التوافق الحركي وكفاءة الحركة في الماء، فتحقق السباحة أفضل أداء بأقل مجهود.";

export const drillsImportanceTitle = "أهمية التدريبات التطبيقية";
export const drillsImportance = [
  "تحسين الأداء الفني للأساليب الأربعة",
  "زيادة السرعة والتحمل والقوة",
  "تحسين التوافق بين الذراعين والرجلين والتنفس",
  "تقليل مقاومة الماء وتحسين الانسيابية",
  "تصحيح الأخطاء الفنية",
];

export type Drill = { name: string; text: string; sets: string; rest: string };

export const strokeDrills: { stroke: string; drills: Drill[] }[] = [
  {
    stroke: "الحرة",
    drills: [
      { name: "Catch Up", text: "ذراع تلتقي بالأخرى أمام الجسم قبل الشدة التالية، لتحسين طول الشدة.", sets: "4 × 50م", rest: "راحة 20 ث" },
      { name: "Fist Swimming", text: "سباحة بقبضة مغلقة ثم فتحها، لتحسين الإحساس بالماء.", sets: "4 × 25م", rest: "راحة 15 ث" },
    ],
  },
  {
    stroke: "الظهر",
    drills: [
      { name: "Single Arm", text: "ذراع واحدة والأخرى بجانب الجسم، لتحسين التوازن.", sets: "4 × 50م", rest: "راحة 20 ث" },
      { name: "Six Kick Switch", text: "6 ضربات رجلين على جانب ثم التبديل، لتحسين الدوران.", sets: "4 × 50م", rest: "راحة 20 ث" },
    ],
  },
  {
    stroke: "الصدر",
    drills: [
      { name: "Two Kicks One Pull", text: "ضربتا رجلين مقابل سحبة واحدة، لتحسين قوة الرجلين.", sets: "4 × 50م", rest: "راحة 30 ث" },
      { name: "Kick on Back", text: "ضربات رجلين على الظهر، لتصحيح المسار الدائري.", sets: "4 × 25م", rest: "راحة 20 ث" },
    ],
  },
  {
    stroke: "الفراشة",
    drills: [
      { name: "One Arm Butterfly", text: "ذراع واحدة مع التموج، لتحسين التوافق.", sets: "4 × 25م", rest: "راحة 20 ث" },
      { name: "3-3-3 Drill", text: "3 يمين، 3 شمال، 3 معًا، لتحسين الإيقاع.", sets: "4 × 50م", rest: "راحة 30 ث" },
    ],
  },
];

export const boardIntro = "البورد أداة أساسية لعزل حركة الرجلين وتصحيح وضع الجسم.";
export const boardDrills = [
  { stroke: "الحرة", name: "بورد وضربات رجلين حرة", sets: "4 × 50م", rest: "راحة 20 ث", goal: "لتقوية الدفع" },
  { stroke: "الظهر", name: "بورد فوق الرأس وضربات رجلين ظهر", sets: "4 × 25م", goal: "لتحسين وضع الجسم" },
  { stroke: "الصدر", name: "بورد وضربات رجلين صدر", sets: "4 × 25م", rest: "راحة 20 ث", goal: "لتصحيح المسار الدائري" },
  { stroke: "الفراشة", name: "بورد وضربات دولفين", sets: "4 × 25م", rest: "راحة 20 ث", goal: "لتحسين التموج" },
] as { stroke: string; name: string; sets: string; rest?: string; goal: string }[];

export const conditioning = [
  { title: "تدريبات السرعة", items: ["6 × 25م بأقصى سرعة، راحة 30 ث", "4 × 15م سرعة قصوى مع التركيز على الانطلاقة"] },
  { title: "تدريبات التحمل", items: ["200م بسرعة ثابتة", "4 × 100م، راحة 15 ث"] },
  {
    title: "تدريبات القوة",
    items: ["بورد وضربات رجلين قوية", "سباحة بقبضة مغلقة لتحسين الشد", "دولفين عمودي 20 ث", "سحب بالبادلات تحت إشراف المدربة"],
  },
];

export const drillTools = [
  { ar: "بورد", en: "Kickboard", text: "مساعدة لعزل الرجلين، ومقاومة عند دفعه لأسفل." },
  { ar: "زعانف", en: "Fins", text: "مساعدة للسرعة، ومقاومة للرجلين." },
  { ar: "بول بوي", en: "Pull Buoy", text: "مساعدة لرفع الحوض، وتركيز على الذراعين." },
  { ar: "بادلات", en: "Paddles", text: "مقاومة لتقوية الشد." },
  { ar: "دمبلز الماء", en: "Water Dumbbells", text: "مساعدة للطفو، ومقاومة عند الضغط لأسفل." },
];

export const drillErrors: [string, string, string][] = [
  ["ثني الركبة في الحرة", "الحركة من الركبة", "الحركة من الفخذ"],
  ["نزول الحوض في الظهر", "ارتخاء الجذع", "شد الجذع ورفع الحوض"],
  ["اتساع الركبة في الصدر", "خطأ في المسار", "التحكم في الدائرة"],
  ["عدم التوافق في الفراشة", "خطأ في التوقيت", "تدريب التموج"],
];

export const drillsConclusion =
  "تساعد التدريبات التطبيقية على تطوير الأداء في الأساليب الأربعة، ويعتمد نجاحها على اختيار التدريب المناسب لمستوى السباحة، والتدرج في الحمل، والاستمرار في تصحيح الأخطاء.";

export const drillsReferences = [
  "USA Swimming – American Development Model.",
  "U.S. Masters Swimming – Training Guides.",
  "Swim Wales – Stroke Drill Progressions.",
  "Special Olympics – Aquatics Coaching Guide.",
];
