/**
 * Fitness components and physical tests.
 * Source of truth for /training/fitness: edit the text here.
 */
export type FitnessType = { title: string; en: string; text: string };

export type FitnessComponent = {
  number: string;
  nameAr: string;
  nameEn: string;
  /** Number of the reference in the references list below */
  ref: number;
  types: FitnessType[];
  /** Importance as one paragraph, or as a list of titled points */
  importance?: string;
  importancePoints?: { title: string; text: string }[];
  exampleTitle: string;
  examples: string[];
  note?: string;
};

export type FitnessTest = {
  number: string;
  nameAr: string;
  nameEn: string;
  /** Which fitness element the test measures */
  category: string;
  goal: string;
  tools: string;
  how: string;
  result: string;
};

export const fitnessComponents: FitnessComponent[] = [
  {
    number: "01",
    nameAr: "القوة العضلية",
    nameEn: "Strength",
    ref: 1,
    types: [
      { title: "القوة المميزة بالسرعة", en: "Strength-Speed", text: "إنتاج قوة عضلية مع سرعة في الأداء، وتظهر أثناء سحب الذراعين ودفع الماء." },
      { title: "تحمل القوة", en: "Strength Endurance", text: "قدرة العضلات على تكرار الانقباضات ومقاومة التعب طوال مسافة السباق." },
      { title: "القوة القصوى", en: "Maximum Strength", text: "القدرة على إنتاج أكبر قوة ممكنة، وتُستخدم كأساس لتطوير القوة الانفجارية." },
    ],
    importance: "تساعد على زيادة قوة الدفع والسحب ضد مقاومة الماء، وتحسين كفاءة حركة الذراعين والرجلين، والحفاظ على ثبات الجذع. كما تساهم في تحسين الانطلاق والدوران.",
    exampleTitle: "مثال داخل الماء",
    examples: ["السباحة باستخدام مجاديف اليد (Hand Paddles) لزيادة مقاومة السحب.", "السباحة باستخدام حزام مقاومة (Resistance Belt)."],
  },
  {
    number: "02",
    nameAr: "السرعة",
    nameEn: "Speed",
    ref: 7,
    types: [
      { title: "سرعة الاستجابة", en: "Reaction Speed", text: "سرعة الاستجابة لإشارة البدء عند سماع صافرة الانطلاق." },
      { title: "سرعة الحركة", en: "Movement Speed", text: "سرعة أداء حركة الذراعين والرجلين خلال دورة السباحة." },
      { title: "السرعة الانتقالية", en: "Translational Speed", text: "سرعة انتقال جسم السباحة وقطعه للمسافة داخل الماء." },
      { title: "تحمل السرعة", en: "Speed Endurance", text: "القدرة على المحافظة على سرعة مرتفعة لأطول فترة ممكنة دون انخفاض كبير في الأداء." },
    ],
    importance: "تساعد على تحقيق أقل زمن ممكن في السباق، خاصة في سباقات السرعة (50 و100 متر)، مع المحافظة على التوازن بين معدل تكرار الضربات وطول الضربة الواحدة حتى لا تفقد السباحة كفاءة الحركة.",
    exampleTitle: "مثال داخل الماء",
    examples: ["8 × 25 متر حرة بأقصى سرعة مع راحة مناسبة.", "4 × 50 متر حرة مع المحافظة على زمن ثابت وسرعة مرتفعة."],
    note: "سرعة الاستجابة مهمة في البداية، أما سرعة الحركة والسرعة الانتقالية وتحمل السرعة فتظهر خلال مراحل الأداء المختلفة.",
  },
  {
    number: "03",
    nameAr: "التحمل",
    nameEn: "Endurance",
    ref: 3,
    types: [
      { title: "التحمل الدوري التنفسي", en: "Cardiorespiratory Endurance", text: "قدرة القلب والرئتين والجهاز الدوري على إمداد العضلات بالأكسجين أثناء السباحة لفترات طويلة." },
      { title: "التحمل العضلي", en: "Muscular Endurance", text: "قدرة العضلات على الاستمرار في أداء الحركات المتكررة دون الوصول إلى التعب سريعًا." },
      { title: "التحمل الهوائي", en: "Aerobic Endurance", text: "القدرة على الاستمرار في الأداء باستخدام الطاقة الهوائية، ويظهر بوضوح في سباقات المسافات الطويلة." },
      { title: "التحمل اللاهوائي", en: "Anaerobic Endurance", text: "القدرة على الاستمرار في الأداء عالي الشدة عندما تكون مساهمة إنتاج الطاقة اللاهوائي كبيرة، ويظهر في سباقات السرعة والمسافات المتوسطة." },
    ],
    importance: "تساعد على تأخير التعب والمحافظة على التكنيك الصحيح طوال السباق، ومنع انخفاض كفاءة ضربات الذراعين والرجلين في الأمتار الأخيرة.",
    exampleTitle: "مثال داخل الماء",
    examples: ["التحمل الهوائي: 4 × 200 متر حرة بشدة متوسطة وراحة قصيرة.", "التحمل اللاهوائي: 6 × 50 متر حرة بشدة مرتفعة مع راحة مناسبة.", "التحمل العضلي: 4 × 100 متر حرة مع المحافظة على انتظام الضربات."],
  },
  {
    number: "04",
    nameAr: "المرونة",
    nameEn: "Flexibility",
    ref: 4,
    types: [
      { title: "المرونة الديناميكية", en: "Dynamic Flexibility", text: "القدرة على أداء حركات المفاصل خلال مدى حركي مناسب أثناء الحركة." },
      { title: "المرونة النشطة", en: "Active Flexibility", text: "القدرة على الوصول إلى مدى حركي باستخدام القوة العضلية الذاتية." },
      { title: "المرونة الثابتة", en: "Static Flexibility", text: "القدرة على الاحتفاظ بوضع إطالة عضلية لفترة محددة." },
    ],
    importancePoints: [
      { title: "مرونة مفصل الكتف", text: "تساعد على أداء حركات الذراعين ومدى السحب بصورة فعالة." },
      { title: "مرونة مفصل الكاحل", text: "تساعد على تحسين كفاءة ركلات الرجلين، خاصة في الحرة والظهر والفراشة." },
      { title: "مرونة العمود الفقري والصدر", text: "تساعد على دوران الجذع والانسيابية وتسهيل التنفس." },
    ],
    exampleTitle: "مثال تطبيقي",
    examples: ["تدريبات دوران الكتف وتحريك الذراعين في مدى حركي واسع.", "إطالة عضلات الكاحل وتحسين حركة مد القدم (Plantar Flexion).", "تدريبات مرونة الجذع والدوران الجانبي."],
  },
  {
    number: "05",
    nameAr: "الرشاقة",
    nameEn: "Agility",
    ref: 6,
    types: [
      { title: "الرشاقة الحركية", en: "Motor Agility", text: "القدرة على تغيير وضع الجسم وأداء الحركات بسرعة وتحكم." },
      { title: "الرشاقة التوافقية", en: "Coordinative Agility", text: "تغيير وتعديل الحركة مع الحفاظ على التوافق بين أجزاء الجسم." },
      { title: "سرعة تغيير الاتجاه", en: "Change of Direction", text: "تغيير اتجاه الجسم بسرعة ودقة، وتظهر بصورة خاصة أثناء الدوران عند الحائط." },
    ],
    importance: "تساعد على أداء الدورانات (Turns) بكفاءة، وتغيير وضع الجسم من السباحة الأفقية إلى الدوران ثم العودة إلى وضع الانزلاق، مع تقليل الوقت المفقود عند الحائط.",
    exampleTitle: "مثال داخل الماء",
    examples: ["أداء الدوران الأمامي (Flip Turn) بسرعة والعودة للدفع من الحائط.", "التدرب على الدوران وتغيير وضع الجسم من السباحة إلى الانزلاق تحت الماء."],
  },
  {
    number: "06",
    nameAr: "التوافق",
    nameEn: "Coordination",
    ref: 5,
    types: [
      { title: "التوافق العام", en: "General Coordination", text: "التنسيق بين أجزاء الجسم المختلفة لأداء الحركة بشكل متكامل." },
      { title: "التوافق العصبي العضلي", en: "Neuromuscular Coordination", text: "تنظيم الجهاز العصبي للانقباضات العضلية وتوقيت أدائها." },
      { title: "التوافق بين الذراعين والرجلين", en: "Inter-limb Coordination", text: "الربط بين حركات الذراعين والرجلين بتوقيت مناسب." },
      { title: "التوافق بين الحركة والتنفس", en: "Breathing Coordination", text: "تنظيم توقيت التنفس مع حركات السباحة." },
    ],
    importance: "تُعد من أهم العناصر الخاصة بالأداء الفني في السباحة، لأنها تحقق التزامن بين الذراعين والرجلين والتنفس ودوران الجذع، وتساعد على تقليل فقد الطاقة وتحسين الانسيابية.",
    exampleTitle: "أمثلة داخل الماء",
    examples: ["الحرة: التوافق بين حركة الذراعين ورفرفة الرجلين وتوقيت أخذ النفس.", "الظهر: التوافق بين دوران الجذع وحركة الذراعين والركل.", "الصدر: التوافق بين سحب الذراعين وركل الرجلين والانزلاق.", "الفراشة: التوافق بين حركة الذراعين وركلتي الدولفين وحركة الجذع."],
  },
  {
    number: "07",
    nameAr: "القدرة الانفجارية",
    nameEn: "Explosive Power",
    ref: 2,
    types: [
      { title: "القدرة الانفجارية للرجلين", en: "Lower Body Explosive Power", text: "إنتاج قوة كبيرة في زمن قصير، وتظهر عند الانطلاق من منصة البداية والدفع من الحائط." },
      { title: "القدرة الانفجارية للذراعين", en: "Upper Body Explosive Power", text: "إنتاج قوة سريعة أثناء السحب والدفع بالماء." },
      { title: "القدرة الانفجارية للجسم بالكامل", en: "Full Body Explosive Power", text: "التنسيق بين قوة الرجلين والجذع والذراعين لإنتاج حركة انفجارية متكاملة." },
    ],
    importance: "تساعد على تحقيق انطلاقة قوية من منصة البداية، وزيادة قوة الدفع عند الدوران، وتحقيق سرعة عالية خلال مرحلة الانزلاق والركلات تحت الماء.",
    exampleTitle: "مثال داخل الماء",
    examples: ["دفع انفجاري من الحائط مع اتخاذ وضع الانسياب (Streamline Position).", "10 إلى 15 متر ركلات دولفين تحت الماء بأقصى قوة وسرعة مع راحة كافية.", "أداء انطلاقات قصيرة من الحائط بأقصى قوة."],
  },
];

export const fitnessTests: FitnessTest[] = [
  {
    number: "01",
    nameAr: "اختبار الضغط",
    nameEn: "Push-Up Test",
    category: "القوة",
    goal: "قياس قوة وتحمل عضلات الذراعين والصدر والكتفين.",
    tools: "ساعة إيقاف.",
    how: "تؤدي السباحة أكبر عدد ممكن من تمرينات الضغط خلال 60 ثانية.",
    result: "عدد التكرارات الصحيحة.",
  },
  {
    number: "02",
    nameAr: "اختبار الجلوس والانحناء للأمام",
    nameEn: "Sit and Reach Test",
    category: "المرونة",
    goal: "قياس مرونة عضلات أسفل الظهر وخلف الفخذ.",
    tools: "صندوق قياس المرونة.",
    how: "تجلس السباحة وتمد ساقيها وتحاول الوصول باليدين لأبعد نقطة للأمام.",
    result: "المسافة بالسنتيمتر.",
  },
  {
    number: "03",
    nameAr: "اختبار الجري المكوكي",
    nameEn: "Shuttle Run Test",
    category: "الرشاقة",
    goal: "قياس سرعة تغيير الاتجاه والتحكم في الجسم.",
    tools: "أقماع وساعة إيقاف.",
    how: "تجري السباحة بين خطين تفصل بينهما مسافة 10 أمتار مع تغيير الاتجاه.",
    result: "الزمن بالثواني.",
  },
  {
    number: "04",
    nameAr: "اختبار السباحة لمسافة 25 متر",
    nameEn: "25m Sprint Test",
    category: "السرعة",
    goal: "قياس السرعة الانتقالية للسباحة.",
    tools: "حمام سباحة وساعة إيقاف.",
    how: "تسبح السباحة 25 متر بأقصى سرعة ممكنة.",
    result: "الزمن بالثواني.",
  },
  {
    number: "05",
    nameAr: "اختبار السباحة لمسافة 400 متر",
    nameEn: "400m Swim Test",
    category: "التحمل",
    goal: "قياس التحمل الدوري التنفسي والتحمل الخاص بالسباحة.",
    tools: "حمام سباحة وساعة إيقاف.",
    how: "تسبح السباحة 400 متر بأفضل أداء منتظم تستطيع الحفاظ عليه.",
    result: "الزمن الكلي بالثواني.",
  },
  {
    number: "06",
    nameAr: "اختبار زمن الاستجابة لبداية السباحة",
    nameEn: "Start Reaction Test",
    category: "رد الفعل",
    goal: "قياس سرعة استجابة السباحة للإشارة الصوتية.",
    tools: "جهاز قياس زمن رد الفعل أو نظام توقيت إلكتروني.",
    how: "تستعد السباحة على منصة البداية وتنطلق عند سماع إشارة البدء.",
    result: "زمن الاستجابة بالمللي ثانية.",
  },
  {
    number: "07",
    nameAr: "اختبار الوقوف على قدم واحدة",
    nameEn: "Stork Balance Test",
    category: "التوازن",
    goal: "قياس التوازن الثابت والتحكم في وضع الجسم.",
    tools: "ساعة إيقاف.",
    how: "تقف السباحة على قدم واحدة وترفع القدم الأخرى مع الحفاظ على الاتزان.",
    result: "مدة الثبات بالثواني.",
  },
  {
    number: "08",
    nameAr: "اختبار رمي واستقبال الكرة",
    nameEn: "Wall Toss Test",
    category: "التوافق",
    goal: "قياس التوافق بين العين واليد وسرعة التحكم الحركي.",
    tools: "كرة صغيرة وحائط.",
    how: "تقف السباحة أمام الحائط وترمي الكرة بيد وتستقبلها باليد الأخرى بالتبادل لمدة 30 ثانية.",
    result: "عدد مرات الاستقبال الصحيحة.",
  },
];

/** Quick summary table: element and its main types */
export const fitnessSummary = [
  { label: "القوة", text: "القوة المميزة بالسرعة، تحمل القوة، القوة القصوى" },
  { label: "السرعة", text: "سرعة الاستجابة، سرعة الحركة، السرعة الانتقالية، تحمل السرعة" },
  { label: "التحمل", text: "التحمل الهوائي، التحمل اللاهوائي، التحمل العضلي" },
  { label: "المرونة", text: "المرونة الديناميكية، النشطة، الثابتة" },
  { label: "الرشاقة", text: "الرشاقة الحركية، التوافقية، سرعة تغيير الاتجاه" },
  { label: "التوافق", text: "التوافق العصبي العضلي، التوافق بين الذراعين والرجلين، توافق الحركة والتنفس" },
  { label: "القدرة الانفجارية", text: "قدرة الرجلين، قدرة الذراعين، القدرة الانفجارية للجسم بالكامل" },
];

/** Important scientific notes */
export const fitnessNotes = [
  { label: "السرعة", text: "لا تعتمد على زيادة تكرار ضربات الذراعين فقط، بل يجب تحقيق التوازن بين معدل الضربات وطول الضربة." },
  { label: "التحمل", text: "تختلف أهميته حسب المسافة، فالسباقات الطويلة تعتمد بدرجة أكبر على النظام الهوائي، بينما تزداد أهمية المساهمة اللاهوائية في سباقات السرعة." },
  { label: "المرونة", text: "مرونة الكاحل مهمة جدًا لركلات الدولفين والسباحة تحت الماء، وقد أثبتت دراسة منشورة عام 2022 تأثير محدودية حركة الكاحل على سرعة السباحة تحت الماء." },
  { label: "الرشاقة", text: "لا تُعد بنفس طبيعة أهميتها في ألعاب تغيير الاتجاه مثل كرة اليد، لكنها تظهر بصورة تطبيقية في سرعة وكفاءة الدوران عند الحائط." },
  { label: "القدرة الانفجارية", text: "ترتبط بصورة مباشرة بالانطلاق والدفع من الحائط، وتحتاج إلى إنتاج القوة في أقل زمن ممكن." },
];

export const fitnessReferences = [
  "Kwok, W. Y., et al. (2022). Strength Training in Swimming.",
  "Kwok, W. Y., et al. (2021). A Systematic Review and Meta-Analysis: Biomechanical Evaluation of the Effectiveness of Strength and Conditioning Training Programs on Front Crawl Swimming Performance.",
  "Fernandes, R. J., et al. (2024). Training Zones in Competitive Swimming: A Biophysical Approach.",
  "Kuhn, J., & Legerlotz, K. (2022). Ankle Joint Flexibility Affects Undulatory Underwater Swimming Speed.",
  "Seifert, L., & Carmigniani, R. (2023). Coordination and Stroking Parameters in the Four Swimming Techniques: A Narrative Review.",
  "Pereira, et al. (2021). Effects of Dry-Land Training Programs on Swimming Turn Performance: A Systematic Review.",
  "Factors Relating to Sprint Swimming Performance: A Systematic Review (2025).",
];
