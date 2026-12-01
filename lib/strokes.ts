/**
 * Swimming stroke guides. One entry per stroke page (/swimming/<slug>).
 * To add a stroke: copy the freestyle entry, change the text, video and image links.
 */
export type Point = { title: string; en?: string; text: string };
export type Mistake = { title: string; /** Optional consequence line shown under the mistake */ effect?: string; fix: string };

type Common = { id: string; title: string; en: string; chip: string; /** Optional line shown under the section title */ note?: string };
export type Section =
  | (Common & { kind: "cards"; points: Point[] })
  | (Common & { kind: "steps"; points: Point[] })
  | (Common & { kind: "table"; /** Column headings, e.g. muscle and its role */ head: [string, string]; points: Point[] })
  | (Common & { kind: "mistakes"; mistakes: Mistake[] });

export type Stroke = {
  slug: string;
  nameAr: string;
  nameEn: string;
  subtitle: string;
  videoUrl: string;
  /** Photo used on the home page card (optional) */
  imageUrl?: string;
  sections: Section[];
  references: string[];
};

export const strokes: Stroke[] = [
  {
    slug: "freestyle",
    nameAr: "السباحة الحرة",
    nameEn: "Freestyle / Front Crawl",
    subtitle: "دليل الأداء الفني المختصر",
    videoUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/videos/freestyle.mp4",
    imageUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/freestyle.jpg",
    sections: [
      {
        id: "body",
        kind: "cards",
        title: "الوضع الصحيح للجسم",
        en: "Body Position",
        chip: "قواعد للجسم",
        points: [
          { title: "الاستقامة الأفقية", text: "الحفاظ على الجسم مسطحًا وأفقيًا قدر الإمكان قرب سطح الماء لتقليل مقاومة الماء الأمامية." },
          { title: "وضع الرأس", text: "النظر للأسفل نحو قاع الحوض أو للأمام بزاوية طفيفة، والحفاظ على الرقبة محايدة دون رفع الرأس، لأن رفعه يُسقط الحوض والرجلين للأسفل." },
          { title: "الدوران المحوري", en: "Body Rotation", text: "دوران الجسم حول محوره الطولي (من الكتفين إلى الحوض) بنحو 30 إلى 45 درجة مع كل ذراع، لزيادة مدى الوصول وتقوية الشد." },
        ],
      },
      {
        id: "stroke",
        kind: "steps",
        title: "مراحل الحركة",
        en: "Stroke Mechanics",
        chip: "مراحل حركة",
        points: [
          { title: "الدخول", en: "Entry", text: "دخول كف اليد الماء أمام الكتف والرقبة (وليس أمام الرأس مباشرة)، مع توجيه أطراف الأصابع للأسفل وإبقاء الكوع أعلى قليلًا من الرسغ." },
          { title: "الشد", en: "Catch & Pull", text: "التقاط الماء بثني المرفق قليلًا (High Elbow) وسحب الماء للخلف تحت الجسم مع الحفاظ على ثبات وضع الكف." },
          { title: "الدفع", en: "Push", text: "إكمال دفع الماء للخلف حتى يخرج الكف من الماء بجانب الفخذ مع فرد الذراع تدريجيًا." },
          { title: "الرجوع", en: "Recovery", text: "رفع الكوع أولًا فوق سطح الماء مع إرخاء الذراع واليد ونقلها للأمام دون إجهاد أو تأرجح جانبي زائد." },
          { title: "ضربات الرجلين", en: "Flutter Kick", text: "حركة تبادلية سريعة ومستمرة من مفصل الفخذ، بركبتين شبه مستقيمتين (ثني طفيف طبيعي) وأمشاط قدم مرنة وممتدة." },
        ],
      },
      {
        id: "timing",
        kind: "cards",
        title: "التوقيت والتنسيق",
        en: "Timing & Coordination",
        chip: "قواعد للتوقيت",
        points: [
          { title: "تنسيق الذراعين", text: "تبدأ ذراع مرحلة الشد والدفع بينما تكون الذراع الأخرى في مرحلة الدخول أو الرجوع، بحيث يكون هناك ارتباط مستمر بين السحب والدفع لضمان استمرارية السرعة." },
          { title: "ربط الذراعين بالرجلين", text: "تناسق ضربات الرجلين (مثل إيقاع 6 ضربات أو ضربتين لكل دورة ذراع كاملة) للحفاظ على توازن الحوض ومنع غرقه." },
          { title: "توقيت الشهيق والزفير", text: "أخذ الشهيق عبر الفم جانبيًا أثناء دوران الجسم مع نهاية الدفع وبداية رجوع الذراع، وإخراج الزفير مستمرًا تحت الماء (من الأنف والفم) أثناء وجود الوجه في الماء." },
        ],
      },
      {
        id: "muscles",
        kind: "table",
        title: "العضلات العاملة",
        en: "Working Muscles",
        chip: "عضلات",
        head: ["العضلة", "دورها"],
        points: [
          { title: "العضلة الظهرية العريضة", en: "Latissimus Dorsi", text: "سحب الماء ودفع الجسم للأمام" },
          { title: "العضلة الدالية", en: "Deltoid", text: "رفع وتحريك الذراع" },
          { title: "العضلة ثلاثية الرؤوس", en: "Triceps", text: "مد الكوع أثناء الدفع" },
          { title: "العضلة الصدرية الكبرى", en: "Pectoralis Major", text: "المساعدة في السحب" },
          { title: "عضلات البطن", en: "Abdominals", text: "تثبيت الجذع" },
          { title: "عضلات الألوية", en: "Gluteals", text: "تثبيت الحوض والمساعدة في حركة الرجلين" },
        ],
      },
      {
        id: "errors",
        kind: "mistakes",
        title: "الأخطاء الشائعة وطرق التصحيح",
        en: "Common Errors & Corrections",
        chip: "أخطاء وتصحيحها",
        mistakes: [
          { title: "رفع الرأس للأمام", effect: "يؤدي إلى هبوط الوركين والرجلين وزيادة مقاومة الماء.", fix: "تثبيت النظر للأسفل وتدريب السباحة مع التركيز على بقاء خط الماء عند الجبهة." },
          { title: "سقوط المرفق أثناء الشد", effect: "يؤدي إلى فقدان القوة والقدرة على الإمساك بالماء.", fix: "تمرين سحب الكوع عاليًا (High-Elbow Catch) والتركيز على الحفاظ على زاوية الكوع." },
          { title: "عبور اليد لخط المنتصف", effect: "يؤدي إلى تذبذب المسار واهتزاز الحوض يمينًا ويسارًا.", fix: "الحفاظ على دخول اليد في خط امتداد الكتف واستخدام علامة بصرية لتتبع المسار." },
          { title: "الركل من الركبة فقط", effect: "يؤدي إلى بطء الدفع وزيادة استهلاك الطاقة.", fix: "التركيز على بدء الحركة من مفصل الفخذ مع إبقاء الركبتين مرنتين لا متصلبتين." },
          { title: "تأخير أو حبس النفس", effect: "يؤدي إلى توتر العضلات وتقطع الإيقاع الحركي.", fix: "تدريب الزفير المستمر تحت الماء والتنفس الجانبي المتزامن مع دوران الجسم." },
        ],
      },
    ],
    references: [
      "Maglischo, E. W. (2003). Swimming Fastest (3rd ed.). Human Kinetics.",
      "Counsilman, J. E., & Counsilman, B. E. (1994). The New Science of Swimming. Prentice Hall.",
      "Colwin, C. M. (2002). Breakthrough Swimming. Human Kinetics.",
      "American Red Cross. (2014). Swimming and Water Safety. Krames StayWell.",
    ],
  },
  {
    slug: "breaststroke",
    nameAr: "سباحة الصدر",
    nameEn: "Breaststroke",
    subtitle: "دليل الأداء الفني المختصر",
    videoUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/videos/Breast%20storke.mp4",
    imageUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/sedr.jpeg",
    sections: [
      {
        id: "body",
        kind: "cards",
        title: "الوضع الصحيح للجسم",
        en: "Body Position",
        chip: "قواعد للجسم",
        points: [
          { title: "الوضع الأفقي", text: "الجسم في وضع أفقي وانسيابي." },
          { title: "وضع الرأس", text: "الرأس في امتداد الجذع والنظر لأسفل قليلًا." },
          { title: "الذراعان والرجلان", text: "الذراعان ممدودتان للأمام والرجلان متجاورتان." },
        ],
      },
      {
        id: "stroke",
        kind: "steps",
        title: "مراحل الحركة",
        en: "Stroke Mechanics",
        chip: "مراحل حركة",
        points: [
          { title: "حركة الذراعين", text: "تبدأ الذراعان بالامتداد للأمام، ثم سحب الماء للخارج وللداخل في مسار نصف دائري، والعودة بمد الذراعين للأمام استعدادًا للانزلاق." },
          { title: "حركة الرجلين", text: "ثني الركبتين وتقريب الكعبين من المقعدة، وتوجيه القدمين للخارج، ثم دفع الماء للخلف والخارج، وضم الرجلين ومدهما." },
          { title: "التنفس", text: "أخذ الشهيق أثناء سحب الذراعين وارتفاع الرأس، وإخراج الزفير داخل الماء أثناء مد الذراعين والانزلاق." },
        ],
      },
      {
        id: "timing",
        kind: "steps",
        title: "التوافق بين الذراعين والرجلين",
        en: "Timing & Coordination",
        chip: "خطوات التوافق",
        note: "الهدف: تحقيق أكبر قوة دفع مع تقليل مقاومة الماء.",
        points: [
          { title: "سحب الذراعين", text: "سحب الذراعين مع رفع الرأس لأخذ الشهيق." },
          { title: "تجهيز الرجلين", text: "ثني الرجلين وتجهيزهما للدفع أثناء نهاية سحب الذراعين." },
          { title: "مد الذراعين", text: "مد الذراعين للأمام." },
          { title: "دفع الرجلين", text: "دفع الرجلين للخلف والخارج." },
          { title: "الانزلاق", text: "انزلاق الجسم في وضع ممدود وانسيابي." },
        ],
      },
      {
        id: "muscles",
        kind: "table",
        title: "العضلات العاملة",
        en: "Working Muscles",
        chip: "عضلات",
        head: ["العضلة", "دورها"],
        points: [
          { title: "العضلة الصدرية الكبرى", en: "Pectoralis Major", text: "تقريب الذراعين أثناء السحب" },
          { title: "العضلة الظهرية العريضة", en: "Latissimus Dorsi", text: "المساعدة في سحب الماء" },
          { title: "العضلات المقربة للفخذ", en: "Hip Adductors", text: "تقريب الرجلين أثناء ضربة الرجل" },
          { title: "العضلة رباعية الرؤوس", en: "Quadriceps", text: "مد الركبة" },
          { title: "عضلات الفخذ الخلفية", en: "Hamstrings", text: "المساعدة في ثني الركبة" },
          { title: "عضلات الألوية", en: "Gluteals", text: "المساعدة في حركة مفصل الفخذ" },
        ],
      },
      {
        id: "errors",
        kind: "mistakes",
        title: "الأخطاء الشائعة وطرق التصحيح",
        en: "Common Errors & Corrections",
        chip: "أخطاء وتصحيحها",
        mistakes: [
          { title: "المبالغة في ثني الركبتين", effect: "ثني زائد للركبتين يضعف الدفع ويزيد المقاومة.", fix: "تقريب الكعبين من المقعدة دون مبالغة." },
          { title: "عدم توجيه القدمين للخارج", effect: "ضعف دفع الماء للخلف والخارج.", fix: "التدريب على ثني الكاحلين وتوجيه القدمين للخارج." },
          { title: "دفع الماء لأسفل بدلًا من الخلف", effect: "فقدان قوة الدفع للأمام.", fix: "التدريب باستخدام لوح الطفو لتصحيح اتجاه الدفع." },
          { title: "عدم ضم الرجلين بعد الضربة", effect: "زيادة مقاومة الماء وضعف الانسيابية.", fix: "التدريب على مد الرجلين وضم القدمين بعد الدفع." },
          { title: "زيادة اتساع سحب الذراعين", effect: "فقدان السرعة وزيادة استهلاك الطاقة.", fix: "التدريب على السحب في مسار مناسب دون مبالغة." },
          { title: "رفع الرأس بشكل مبالغ فيه أثناء التنفس", effect: "هبوط الجسم وزيادة مقاومة الماء.", fix: "رفع الرأس مع الكتفين بصورة طبيعية." },
          { title: "عدم التوافق بين الذراعين والرجلين", effect: "تقطع الإيقاع الحركي وفقدان السرعة.", fix: "أداء تدريبات منفصلة ثم دمج الحركتين تدريجيًا." },
          { title: "عدم تحقيق الانزلاق", effect: "ضياع قوة الدفع قبل السحبة التالية.", fix: "مد الجسم بالكامل بعد ضربة الرجلين." },
        ],
      },
    ],
    references: [
      "FINA (2021). Swimming for All, Swimming for Life – Reference Manual.",
      "American Red Cross. Swimming and Water Safety Manual.",
      "Discovery Vitality. Swimming Coaching Manual.",
      "U.S. Masters Swimming. Improving Breaststroke Technique.",
      "USA Swimming. Entry Level Coaches Manual – Stroke Analysis Chart.",
    ],
  },
  {
    slug: "backstroke",
    nameAr: "سباحة الظهر",
    nameEn: "Backstroke",
    subtitle: "دليل الأداء الفني المختصر",
    videoUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/videos/backstroke.mp4",
    imageUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/dahr.jpeg",
    sections: [
      {
        id: "body",
        kind: "cards",
        title: "وضع الجسم",
        en: "Body Position",
        chip: "قواعد للجسم",
        points: [
          { title: "الوضع الأفقي", text: "يأخذ الجسم وضعًا أفقيًا على سطح الماء، ويكون الظهر في مواجهة قاع حوض السباحة." },
          { title: "الانسيابية", text: "يكون الجسم في وضع انسيابي مستقيم لتقليل مقاومة الماء." },
          { title: "وضع الرأس", text: "تكون الرأس ثابتة في وضع طبيعي، والأذنان داخل الماء تقريبًا." },
          { title: "الذقن", text: "يكون الذقن مرفوعًا قليلًا دون المبالغة في رفع الرأس." },
          { title: "مستوى الماء", text: "يكون مستوى الماء عند الأذنين والجزء الخلفي من الرأس." },
          { title: "الحوض", text: "يكون الحوض قريبًا من سطح الماء." },
          { title: "الاسترخاء", text: "المحافظة على استرخاء الجسم مع شد بسيط في عضلات الجذع." },
        ],
      },
      {
        id: "arms",
        kind: "steps",
        title: "حركة الذراعين",
        en: "Arm Movement",
        chip: "مراحل حركة",
        note: "تتم حركة الذراعين بالتبادل، بحيث تعمل كل ذراع عكس الأخرى، وتنقسم إلى مرحلتين: المرحلة المائية والمرحلة الرجوعية.",
        points: [
          { title: "دخول اليد", en: "Underwater Phase", text: "تدخل اليد الماء بجانب الرأس، ويكون الخنصر أول جزء يلامس الماء." },
          { title: "امتداد الذراع", en: "Underwater Phase", text: "تمتد الذراع داخل الماء مع دوران بسيط للكتف." },
          { title: "مسك الماء", en: "Underwater Phase", text: "تبدأ مرحلة مسك الماء بثني المرفق قليلًا." },
          { title: "السحب", en: "Underwater Phase", text: "تسحب الذراع الماء باتجاه القدمين." },
          { title: "الدفع", en: "Underwater Phase", text: "تنتهي الحركة بدفع الماء حتى تصل اليد بجانب الفخذ." },
          { title: "خروج الذراع", en: "Recovery Phase", text: "تخرج الذراع من الماء بجانب الفخذ." },
          { title: "المسار الدائري", en: "Recovery Phase", text: "تتحرك الذراع مفرودة خارج الماء في مسار دائري." },
          { title: "المرور بجانب الأذن", en: "Recovery Phase", text: "تمر الذراع بجانب الأذن أثناء الرجوع." },
          { title: "الدخول من جديد", en: "Recovery Phase", text: "تدخل اليد الماء بالخنصر أولًا لاستكمال الدورة الحركية." },
        ],
      },
      {
        id: "legs",
        kind: "cards",
        title: "حركة الرجلين",
        en: "Leg Movement",
        chip: "قواعد للرجلين",
        points: [
          { title: "الاتجاه", text: "تؤدى حركة الرجلين بالتبادل إلى أعلى وإلى أسفل." },
          { title: "مصدر الحركة", text: "تبدأ الحركة من مفصل الفخذ وليس من الركبة." },
          { title: "الركبتان", text: "تكون الركبتان في حالة انثناء بسيط وطبيعي." },
          { title: "القدمان", text: "تتحرك القدمان حركة مستمرة ومتبادلة." },
          { title: "مشط القدم", text: "يكون مشط القدم ممدودًا." },
          { title: "مستوى الجسم", text: "تكون الركبتان والقدمان داخل مستوى الجسم تقريبًا." },
          { title: "سرعة الحركة", text: "يجب أن تكون الحركة سريعة ومنتظمة، مع عدم خروج القدمين بشكل مبالغ فيه من الماء." },
        ],
      },
      {
        id: "muscles",
        kind: "table",
        title: "العضلات العاملة",
        en: "Working Muscles",
        chip: "عضلات",
        head: ["العضلة", "دورها"],
        points: [
          { title: "العضلة الظهرية العريضة", en: "Latissimus Dorsi", text: "سحب الماء" },
          { title: "العضلة شبه المنحرفة", en: "Trapezius", text: "تثبيت وتحريك لوح الكتف" },
          { title: "العضلة الدالية", en: "Deltoid", text: "حركة الذراع خلال مرحلة الاسترجاع" },
          { title: "العضلة ثلاثية الرؤوس", en: "Triceps", text: "مد الذراع" },
          { title: "عضلات البطن", text: "تثبيت الجسم" },
          { title: "عضلات الألوية", text: "المحافظة على وضع الحوض" },
        ],
      },
      {
        id: "mistakes",
        kind: "mistakes",
        title: "الأخطاء الشائعة",
        en: "Common Mistakes",
        chip: "أخطاء وتصحيح",
        mistakes: [
          { title: "انخفاض مستوى الحوض في الماء", fix: "التدريب على الطفو على الظهر مع شد عضلات البطن ورفع الحوض ليقترب من سطح الماء." },
          { title: "رفع الرأس بصورة مبالغ فيها", fix: "تثبيت الرأس في وضع طبيعي والنظر إلى أعلى مع بقاء الأذنين داخل الماء." },
          { title: "ثني الركبتين بدرجة كبيرة أثناء ضربات الرجلين", fix: "التدريب على أداء ضربات الرجلين من مفصل الفخذ مع ثني بسيط للركبة." },
          { title: "خروج القدمين بالكامل من الماء أثناء الحركة", fix: "أداء ضربات رجلين صغيرة ومنتظمة مع بقاء معظم القدم داخل الماء." },
          { title: "ثني الذراع أثناء المرحلة الرجوعية خارج الماء", fix: "التدريب على تحريك الذراع مفرودة خارج الماء في مسار دائري منتظم." },
          { title: "دخول اليد الماء براحة اليد أولًا", fix: "التدريب على دخول اليد الماء بالخنصر أولًا بجانب الرأس." },
        ],
      },
      {
        id: "drills",
        kind: "cards",
        title: "تدريبات تصحيح الأخطاء",
        en: "Corrective Drills",
        chip: "تدريبات",
        points: [
          { title: "الطفو على الظهر", text: "لتحسين وضع الجسم والاتزان." },
          { title: "ضربات الرجلين بلوحة الطفو", text: "لتحسين حركة الرجلين، باستخدام لوحة الطفو." },
          { title: "السباحة بذراع واحدة", text: "لتحسين المسار الحركي للذراع." },
          { title: "حركة الذراعين خارج الماء", text: "لتحسين المرحلة الرجوعية." },
          { title: "الانزلاق على الظهر", text: "لتحسين الوضع الانسيابي للجسم." },
          { title: "السباحة الكاملة", text: "لربط حركات الذراعين والرجلين معًا." },
        ],
      },
      {
        id: "breathing",
        kind: "cards",
        title: "التنفس",
        en: "Breathing",
        chip: "قواعد للتنفس",
        points: [
          { title: "الوجه", text: "يكون الوجه خارج الماء طوال فترة السباحة." },
          { title: "انتظام التنفس", text: "يتم التنفس بصورة منتظمة وطبيعية." },
          { title: "التوافق مع الذراعين", text: "يُفضل تنظيم الشهيق والزفير مع حركة الذراعين." },
          { title: "حبس النفس", text: "تجنب حبس النفس أثناء الأداء." },
        ],
      },
    ],
    references: [],
  },
  {
    slug: "butterfly",
    nameAr: "سباحة الفراشة",
    nameEn: "Butterfly",
    subtitle: "تُعد سباحة الفراشة من أصعب أساليب السباحة من الناحية الفنية، وتعتمد على تحريك الذراعين معًا في وقت واحد، مع أداء ضربتين متزامنتين بالرجلين وحركة تموجية مستمرة للجسم لتحقيق الدفع إلى الأمام.",
    videoUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/videos/butterfly.mp4",
    imageUrl: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/frasha.jpeg",
    sections: [
      {
        id: "body",
        kind: "cards",
        title: "وضع الجسم والتموج",
        en: "Body Position & Undulation",
        chip: "قواعد للجسم",
        points: [
          { title: "الوضع الأفقي", text: "يكون الجسم في وضع أفقي قريب من سطح الماء مع المحافظة على الانسيابية." },
          { title: "بداية التموج", text: "تبدأ الحركة التموجية من الصدر والجذع، ثم تنتقل إلى الحوض والرجلين." },
          { title: "حركة الحوض", text: "يرتفع الحوض وينخفض بصورة متتابعة مع حركة الجسم." },
          { title: "التناسق", text: "يجب أن تكون حركة التموج طبيعية ومتناسقة دون مبالغة." },
        ],
      },
      {
        id: "arms",
        kind: "steps",
        title: "حركة الذراعين",
        en: "Arm Movement",
        chip: "مراحل حركة",
        points: [
          { title: "الدخول", en: "Entry", text: "تدخل الذراعان الماء معًا أمام الكتفين أو باتساع أكبر قليلًا من الكتفين." },
          { title: "مسك الماء", en: "Catch", text: "تبدأ مرحلة مسك الماء، ثم تسحب الذراعان الماء إلى أسفل وخلف الجسم." },
          { title: "الدفع", en: "Push", text: "تستمر الحركة بالدفع حتى تصل اليدان إلى جانبي الفخذين." },
          { title: "الخروج والرجوع", en: "Recovery", text: "تخرج الذراعان من الماء معًا، وتتحركان إلى الأمام فوق سطح الماء استعدادًا للدخول مرة أخرى." },
        ],
      },
      {
        id: "legs",
        kind: "cards",
        title: "حركة الرجلين",
        en: "Dolphin Kick",
        chip: "قواعد للرجلين",
        points: [
          { title: "التزامن", text: "تتحرك الرجلان معًا في وقت واحد دون تبادل بينهما." },
          { title: "مصدر الحركة", text: "تبدأ الحركة من الحوض، مع ثني بسيط للركبتين." },
          { title: "اتجاه الضربة", text: "تتحرك القدمان إلى أسفل بقوة، مع توجيه مشط القدم إلى الخلف." },
          { title: "عدد الضربات", text: "تؤدى ضربتان بالرجلين مع كل دورة كاملة للذراعين." },
        ],
      },
      {
        id: "breathing",
        kind: "cards",
        title: "التنفس والتوافق",
        en: "Breathing & Coordination",
        chip: "قواعد للتوافق",
        points: [
          { title: "رفع الرأس", text: "يرتفع الرأس إلى الأمام أثناء مرحلة دفع الذراعين للماء وقبل خروجهما." },
          { title: "الشهيق", text: "يتم أخذ الشهيق بسرعة، ثم يعود الوجه إلى الماء قبل دخول الذراعين." },
          { title: "الضربة الأولى", text: "تكون الضربة الأولى للرجلين مع دخول الذراعين وبداية السحب." },
          { title: "الضربة الثانية", text: "تكون الضربة الثانية أثناء دفع الذراعين للماء وقبل خروجهما." },
          { title: "التوافق العام", text: "يجب تحقيق التوافق بين حركة الذراعين والرجلين والتنفس والتموج." },
        ],
      },
      {
        id: "muscles",
        kind: "table",
        title: "العضلات العاملة",
        en: "Working Muscles",
        chip: "عضلات",
        head: ["العضلة", "دورها"],
        points: [
          { title: "العضلة الظهرية العريضة", en: "Latissimus Dorsi", text: "سحب الماء بقوة" },
          { title: "العضلة الصدرية الكبرى", en: "Pectoralis Major", text: "المساعدة في الدفع والسحب" },
          { title: "العضلة الدالية", en: "Deltoid", text: "تحريك الذراعين واسترجاعهما" },
          { title: "العضلة ثلاثية الرؤوس", en: "Triceps", text: "مد الذراعين" },
          { title: "عضلات البطن", en: "Abdominals", text: "التحكم في تموج الجسم" },
          { title: "عضلات الألوية", en: "Gluteals", text: "المساعدة في حركة الدولفين" },
          { title: "العضلة رباعية الرؤوس", en: "Quadriceps", text: "المساعدة في حركة الرجلين" },
        ],
      },
      {
        id: "mistakes",
        kind: "mistakes",
        title: "الأخطاء الشائعة",
        en: "Common Mistakes",
        chip: "أخطاء وتصحيح",
        mistakes: [
          { title: "ثني الركبتين بدرجة كبيرة", fix: "التركيز على بدء الحركة من الحوض مع ثني بسيط للركبتين." },
          { title: "تحريك الرجلين بالتبادل", fix: "أداء ركلات الدولفين مع ضم الرجلين والقدمين معًا." },
          { title: "عدم تحريك الحوض", fix: "أداء تمارين التموج مع مسك حافة حوض السباحة." },
          { title: "المبالغة في التموج", fix: "تقليل عمق الحركة والمحافظة على قرب الجسم من سطح الماء." },
          { title: "رفع الرأس إلى أعلى بدرجة كبيرة", fix: "التدريب على رفع الرأس بسرعة وإعادته إلى الماء في التوقيت الصحيح." },
          { title: "تصلب مفصل الكاحل", fix: "أداء تدريبات مرونة الكاحل واستخدام الزعانف." },
          { title: "عدم انتظام التوافق بين الذراعين والرجلين", fix: "التدريب على توقيت ضربتي الدولفين مع حركة الذراعين." },
          { title: "اتساع المسافة بين الرجلين", fix: "أداء الركلات مع المحافظة على تقارب الرجلين." },
        ],
      },
      {
        id: "drills",
        kind: "cards",
        title: "التدريبات التصحيحية",
        en: "Corrective Drills",
        chip: "تدريبات",
        points: [
          { title: "تمرين التموج على اليابسة", text: "أداء حركة موجية متتابعة بالجسم لتعلم تسلسل الحركة." },
          { title: "تمرين مسك حافة حوض السباحة", text: "أداء ركلات الدولفين مع التركيز على حركة الحوض." },
          { title: "تمرين الدولفين بلوح الطفو", text: "لتحسين حركة الرجلين والتموج." },
          { title: "تمرين الانزلاق تحت الماء", text: "أداء ركلات الدولفين في وضع الانسياب لمسافة قصيرة." },
          { title: "تمرين الذراع الواحدة", en: "Single Arm", text: "التركيز على التوافق والتموج أثناء أداء حركة الذراع." },
          { title: "تمرين الزعانف", en: "Fins", text: "لتحسين مرونة الكاحل والإحساس بضربة الدولفين." },
        ],
      },
      {
        id: "key",
        kind: "cards",
        title: "أهم النقاط الفنية للأداء الصحيح",
        en: "Key Technical Points",
        chip: "نقاط فنية",
        points: [
          { title: "تزامن الحركة", text: "المحافظة على تحريك الذراعين والرجلين معًا." },
          { title: "مصدر التموج", text: "بدء التموج من الجذع والحوض." },
          { title: "التوافق", text: "تحقيق التوافق بين ضربتي الرجلين وحركة الذراعين والتنفس." },
          { title: "الانسيابية", text: "الحفاظ على انسيابية الجسم وتقليل مقاومة الماء." },
        ],
      },
    ],
    references: [],
  },
];

export function getStroke(slug: string) {
  return strokes.find((s) => s.slug === slug);
}
