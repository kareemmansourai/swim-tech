/**
 * Training programs page content (6 programs, each with the points it focuses on).
 * Source of truth for /training/programs. Edit the text here.
 */
export const programsIntro =
  "ستة برامج تدريبية، لكل برنامج محاوره التي يركز عليها، من تعلم السباحة إلى الاستعداد للبطولات.";

export type Program = {
  number: number;
  nameAr: string;
  nameEn: string;
  group: string;
  points: string[];
  links?: { href: string; label: string }[];
};

export const programs: Program[] = [
  {
    number: 1,
    nameAr: "برنامج المبتدئات",
    nameEn: "Beginners Program",
    group: "حسب المستوى",
    points: [
      "التعود على الماء.",
      "التحكم في التنفس.",
      "الطفو والانزلاق.",
      "ضربات الرجلين والذراعين.",
      "تعليم الأساليب الأربعة تدريجيًا.",
      "التوافق الحركي.",
    ],
    links: [{ href: "/rules/assessment", label: "تقييم السباحات ومراحلهن" }],
  },
  {
    number: 2,
    nameAr: "برنامج المتقدمات",
    nameEn: "Advanced Program",
    group: "حسب المستوى",
    points: [
      "تطوير التكنيك (Technique).",
      "تحسين الأداء الفني.",
      "تنظيم السرعات.",
      "تطوير الكفاءة الحركية.",
      "تدريبات المسافات المختلفة.",
    ],
    links: [{ href: "/training/drills", label: "التمارين التطبيقية" }],
  },
  {
    number: 3,
    nameAr: "برنامج السرعة",
    nameEn: "Speed Training",
    group: "حسب الهدف البدني",
    points: ["السرعة القصوى.", "سرعة رد الفعل.", "سرعة الانطلاق.", "سرعة الدوران.", "Race Pace."],
    links: [{ href: "/training/methods", label: "طرق التدريب" }],
  },
  {
    number: 4,
    nameAr: "برنامج التحمل",
    nameEn: "Endurance Training",
    group: "حسب الهدف البدني",
    points: [
      "التحمل العام.",
      "التحمل الخاص.",
      "التحمل العضلي.",
      "التحمل الهوائي (Aerobic).",
      "التحمل اللاهوائي (Anaerobic).",
    ],
    links: [{ href: "/training/methods", label: "طرق التدريب" }],
  },
  {
    number: 5,
    nameAr: "برنامج القوة",
    nameEn: "Strength Training",
    group: "حسب الهدف البدني",
    points: [
      "القوة العضلية.",
      "القوة المميزة بالسرعة.",
      "قوة الذراعين والرجلين.",
      "قوة عضلات الجذع.",
      "تدريبات المقاومة داخل الماء وخارجه.",
    ],
    links: [{ href: "/training/fitness", label: "اللياقة والاختبارات البدنية" }],
  },
  {
    number: 6,
    nameAr: "برنامج الاستعداد للبطولات والاستشفاء",
    nameEn: "Competition Preparation and Recovery",
    group: "حسب موسم المنافسات",
    points: [
      "الإعداد قبل البطولة.",
      "Tapering (خفض الحمل التدريبي).",
      "تدريبات ما قبل المنافسة.",
      "الاستشفاء النشط والسلبي.",
      "المرونة والإطالات.",
      "التغذية والنوم والتعافي.",
    ],
    links: [
      { href: "/health/recovery", label: "الاستشفاء وتطوير الأداء" },
      { href: "/health/nutrition", label: "التغذية الرياضية" },
    ],
  },
];
