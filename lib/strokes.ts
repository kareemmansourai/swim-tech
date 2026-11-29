/**
 * Swimming stroke guides. One entry per stroke page (/swimming/<slug>).
 * To add a stroke: copy the freestyle entry, change the text, video and image links.
 */
export type Point = { title: string; en?: string; text: string };
export type Mistake = { title: string; effect: string; fix: string };

type Common = { id: string; title: string; en: string; chip: string };
export type Section =
  | (Common & { kind: "cards"; points: Point[] })
  | (Common & { kind: "steps"; points: Point[] })
  | (Common & { kind: "mistakes"; mistakes: Mistake[] });

export type Stroke = {
  slug: string;
  nameAr: string;
  nameEn: string;
  subtitle: string;
  videoUrl: string;
  /** Photo used on the home page card */
  imageUrl: string;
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
];

export function getStroke(slug: string) {
  return strokes.find((s) => s.slug === slug);
}
