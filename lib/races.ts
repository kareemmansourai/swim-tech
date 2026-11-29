/**
 * Races, distances and age categories page content. Source of truth for /rules/races.
 * Edit the text here. Check distances against the current World Aquatics rules.
 */
export const racesIntro =
  "تُقام منافسات السباحة المعتمدة دوليًا وفق لوائح الاتحاد الدولي للألعاب المائية (World Aquatics) في أحواض أولمبية بطول 50 مترًا أو أحواض قصيرة بطول 25 مترًا.";

export const pools = [
  { size: "50", ar: "حوض أولمبي", en: "Long Course", text: "للبطولات الأولمبية والعالمية" },
  { size: "25", ar: "حوض قصير", en: "Short Course", text: "لبطولات الأحواض القصيرة والمحلية" },
];

export const raceKindsTitle = "تشمل السباقات";
export const raceKinds = [
  { title: "الأساليب الأربعة", text: "الحرة والظهر والصدر والفراشة" },
  { title: "الفردي المتنوع", text: "الأساليب الأربعة بالترتيب" },
  { title: "سباقات التتابع", text: "فريق من 4 سباحات" },
];

export const individualIntro = "تختلف المسافات المعتمدة حسب نوع السباحة والبطولة (أولمبية أو عالمية أو محلية).";
export type RaceRow = { ar: string; en: string; distances: string[]; note: string };
export const individualRaces: RaceRow[] = [
  { ar: "السباحة الحرة", en: "Freestyle", distances: ["50م", "100م", "200م", "400م", "800م", "1500م"], note: "حرية اختيار الأسلوب، مع لمس الحائط عند كل دورة والنهاية." },
  { ar: "سباحة الظهر", en: "Backstroke", distances: ["50م", "100م", "200م"], note: "الانطلاق من الماء، والبقاء على الظهر طوال السباق والوصول." },
  { ar: "سباحة الصدر", en: "Breaststroke", distances: ["50م", "100م", "200م"], note: "السباحة على الصدر بحركات متزامنة ولمس الحائط بكلتا اليدين." },
  { ar: "سباحة الفراشة", en: "Butterfly", distances: ["50م", "100م", "200م"], note: "حركة الذراعين والرجلين متزامنة مع البقاء على الصدر." },
  { ar: "الفردي المتنوع", en: "Individual Medley", distances: ["200م", "400م"], note: "تسبح السباحة الأساليب الأربعة بالترتيب: فراشة، ظهر، صدر، حرة." },
];

export const relayIntro =
  "يتكون فريق التتابع من 4 سباحات، وتبدأ السباحة التالية بعد لمس زميلتها السابقة للحائط، دون تجاوز توقيت الانطلاق القانوني.";
export const relayRaces: RaceRow[] = [
  { ar: "التتابع الحر", en: "Freestyle Relay", distances: ["4 × 100م", "4 × 200م", "4 × 50م"], note: "كل سباحة تؤدي المسافة المقررة بالسباحة الحرة. و4 × 50م في أحواض 25م أو بطولات محددة." },
  { ar: "التتابع المتنوع", en: "Medley Relay", distances: ["4 × 100م", "4 × 50م"], note: "يُسبح بالترتيب: ظهر، صدر، فراشة، حرة. و4 × 50م في بطولات محددة." },
  { ar: "التتابع المختلط", en: "Mixed Relay", distances: ["4 × 100م متنوع", "4 × 100م حر"], note: "يضم فرقًا مشتركة من الجنسين وفق لوائح البطولة." },
];

export const agesIntro = "تُصنف الفئات العمرية وفق لوائح الاتحاد الدولي والاتحادات الوطنية في مصر والمنطقة العربية:";
export const ageCategories = [
  { ar: "الناشئات والمرحلة السنية", en: "Age Groups", text: "تقسيمات عمرية متدرجة (مثل 12 إلى 13 سنة، و14 إلى 15، و16 إلى 17)، أو فئات سنوية محددة في البطولات المحلية." },
  { ar: "العموم (الكبيرات)", en: "Open", text: "الفئة المفتوحة للمنافسات الدولية والأولمبية والبطولات العامة." },
  { ar: "الأساتذة", en: "Masters", text: "فئات عمرية مخصصة لكبار السن والهواة فوق سن معينة وفق كل بطولة." },
];
