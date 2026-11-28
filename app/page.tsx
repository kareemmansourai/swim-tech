import Link from "next/link";
import NavBar from "@/components/NavBar";
import ContactForm from "@/components/ContactForm";
import { FeaturedCard, GroupCard, Icon, RowCard, SectionHeader, type Topic } from "@/components/TopicCards";

const features = [
  { n: "٠١", title: "موسوعة المهارات", text: "الأساليب والبداية والدوران والتنفس بالصور والفيديو." },
  { n: "٠٢", title: "مساعد تدريبي ذكي", text: "تمارين مقترحة حسب مستواكِ وهدفكِ." },
  { n: "٠٣", title: "بنك الاختبارات", text: "فني وقانوني وخططي وبدني مع تصحيح فوري." },
  { n: "٠٤", title: "مكتبة الفيديو", text: "شروحات بتعليق صوتي وتوضيحات مرئية." },
];

const strokes = ["السباحة الحرة", "سباحة الظهر", "سباحة الصدر", "سباحة الفراشة"];

// The links are "#" until each page is built. Replace them as the pages are added.
const skills: Topic[] = [
  { title: "البدايات", text: "أنواع البدايات، الوضع الصحيح، ورد الفعل والأخطاء الفنية.", href: "#", icon: <Icon><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></Icon> },
  { title: "الدورانات", text: "طريقة الدوران الصحيحة في الأساليب الأربعة وأخطائها الشائعة.", href: "#", icon: <Icon><path d="M4 12a8 8 0 0 1 14-5M20 4v4h-4M20 12a8 8 0 0 1-14 5M4 20v-4h4" /></Icon> },
  { title: "النهايات واللمس", text: "طرق إنهاء السباق ولمس الحائط في كل أسلوب.", href: "#", icon: <Icon><path d="M4 12l5 5L20 6" /></Icon> },
  { title: "الفردي المتنوع", text: "ترتيب الأساليب الأربعة والانتقال بينها وقواعده.", href: "#", icon: <Icon><path d="M3 9c3-4 5-4 8 0s5 4 8 0M3 15c3-4 5-4 8 0s5 4 8 0" /></Icon> },
  { title: "سباقات التتابع", text: "أنواع التتابع وترتيب السباحات والتبادل بينهن.", href: "#", icon: <Icon><path d="M4 8h12M12 4l4 4-4 4M20 16H8M12 12l-4 4 4 4" /></Icon> },
];

const legal: Topic & { note: string } = {
  title: "القواعد القانونية",
  text: "قوانين الأساليب الأربعة، وقواعد البداية والدوران واللمس والسباحة تحت الماء.",
  note: "القوانين الدولية وفق World Aquatics، وفئات ومسافات مصر وفق لائحة الاتحاد المصري للسباحة للموسم الحالي.",
  href: "#",
  icon: (
    <Icon size={28}>
      <path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
    </Icon>
  ),
};

const rules: Topic[] = [
  { title: "الاستبعاد وأخطاؤه", text: "أخطاء البداية والدوران واللمس، ومخالفات الأساليب والفردي المتنوع والتتابع.", href: "#", icon: <Icon><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM6 6l12 12" /></Icon> },
  { title: "المراحل السنية", text: "تقسيم السباحات حسب السن ومراحل التعليم والتدريب.", href: "#", icon: <Icon><path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 8a3 3 0 0 1 0 6M21 20c0-2-1-4-3-5" /></Icon> },
  { title: "المسابقات", text: "أنواع السباقات والمسافات القانونية والفئات العمرية.", href: "#", icon: <Icon><path d="M8 4h8v5a4 4 0 0 1-8 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 21h8" /></Icon> },
  { title: "انتقاء السباحات", text: "اختبارات الانتقاء ومعايير اكتشاف المواهب.", href: "#", icon: <Icon><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" /></Icon> },
];

const training: Topic[] = [
  { title: "اللياقة والاختبارات البدنية", text: "القوة والسرعة والتحمل والمرونة والتوافق، وكيف تُقاس.", href: "#", icon: <Icon><path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" /></Icon> },
  { title: "المهارات الحركية", text: "Streamline وDolphin Kick وFlutter Kick وSculling وغيرها.", href: "#", icon: <Icon><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></Icon> },
  { title: "طرق التدريب", text: "المستمر والفتري والتكراري والفارتلك.", href: "#", icon: <Icon><path d="M4 6h16M4 12h10M4 18h6" /></Icon> },
  { title: "التمارين التطبيقية", text: "تدريبات داخل الماء للسرعة والتحمل والتصحيح الفني.", href: "#", icon: <Icon><path d="M8 5v14l11-7z" /></Icon> },
  { title: "البرامج التدريبية", text: "برامج للمبتدئات والمتقدمات والاستعداد للبطولات.", href: "#", icon: <Icon><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></Icon> },
  { title: "الحمل التدريبي", text: "الحجم والشدة والراحة ومقياس RPE.", href: "#", icon: <Icon><path d="M4 18a8 8 0 1 1 16 0M12 18l4-6" /></Icon> },
  { title: "تحليل السباقات", text: "Split Times وStroke Rate وتوزيع السرعة في 50 و100 و200 متر.", href: "#", icon: <Icon><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" /></Icon> },
];

const health: Topic[] = [
  { title: "فسيولوجيا السباحة", text: "معدل ضربات القلب وVO2 Max واللاكتات والقدرة الهوائية واللاهوائية.", href: "#", icon: <Icon><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6-8 11-8 11z" /></Icon> },
  { title: "الإصابات والوقاية", text: "إصابات الكتف والركبة والظهر وأسبابها وطرق الوقاية والتأهيل.", href: "#", icon: <Icon><path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" /></Icon> },
  { title: "التغذية الرياضية", text: "التغذية قبل التدريب وبعده، والترطيب، ويوم البطولة.", href: "#", icon: <Icon><path d="M12 7c-3-3-8-1-8 4 0 5 4 9 8 9s8-4 8-9c0-5-5-7-8-4zM12 7c0-2 1-3 3-4" /></Icon> },
  { title: "الاستشفاء وتطوير الأداء", text: "النوم والاستشفاء النشط وتسجيل الأزمنة والأرقام الشخصية.", href: "#", icon: <Icon><path d="M20 14a8 8 0 1 1-10-10 6 6 0 0 0 10 10z" /></Icon> },
];

// Fill these in with the real platform details
const contact = [
  {
    label: "البريد الإلكتروني",
    value: "[بريد المنصة]",
    icon: "M4 6h16v12H4zM4 7l8 6 8-6",
  },
  {
    label: "الهاتف",
    value: "[رقم الهاتف]",
    icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z",
  },
  {
    label: "العنوان",
    value: "[عنوان المنصة]",
    icon: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    label: "حسابات التواصل",
    value: "[روابط الحسابات]",
    icon: "M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0zM4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16",
  },
];

export default function Home() {
  return (
    <div className="bg-page-bg text-navy">
      <NavBar />

      {/* About */}
      <section id="about" className="mx-auto flex max-w-[1200px] scroll-mt-24 flex-wrap items-start gap-14 px-8 pb-10 pt-16">
        <div className="flex flex-[1_1_460px] flex-col gap-[22px]">
          <span className="text-sm font-bold tracking-[0.02em] text-teal">منصة السباحة الذكية</span>
          <h1 className="text-[40px] font-bold leading-[1.2] md:text-[60px]">
            أتقني كل أسلوب، <span className="text-teal">خطوة بعد خطوة</span>
          </h1>
          <p className="text-lg leading-[1.9] text-ink-muted">
            Smart Swimming منصة رقمية لتعلّم السباحة وتطوير الأداء. تعرّفي على مهارات كل أسلوب، وتدرّبي بخطة تناسب
            مستواكِ، واختبري نفسكِ بتصحيح فوري.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="flex h-14 items-center rounded-full bg-teal px-7 text-[17px] font-bold text-white no-underline hover:bg-teal-deep"
            >
              ابدئي الآن
            </Link>
            <a
              href="#types"
              className="flex h-14 items-center rounded-full border-[1.5px] border-border bg-white px-7 text-[17px] font-bold text-navy no-underline hover:bg-aqua-tint"
            >
              أنواع السباحة
            </a>
          </div>
        </div>

        <ol className="m-0 flex flex-[1_1_440px] list-none flex-col rounded-[24px] bg-white px-7 py-2">
          {features.map((f, i) => (
            <li key={f.n} className={"flex items-start gap-[18px] py-[22px] " + (i > 0 ? "border-t border-aqua-tint" : "")}>
              <span className="flex size-11 flex-none items-center justify-center rounded-full bg-teal text-base font-bold text-white">
                {f.n}
              </span>
              <span className="flex flex-col gap-1">
                <strong className="text-lg">{f.title}</strong>
                <span className="text-[15px] leading-[1.7] text-ink-muted">{f.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Swimming types */}
      <section id="types" className="scroll-mt-24 bg-aqua-tint">
        <div className="mx-auto max-w-[1200px] px-8 pb-24 pt-20">
          <div className="mb-9 flex flex-col gap-2.5 text-right">
            <h2 className="text-[38px] font-bold leading-[1.3]">أنواع السباحة</h2>
            <p className="text-[17px] leading-[1.7] text-ink-muted">اضغطي على الأسلوب لتفتحي كل ما يخصه.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] items-start gap-5">
            {strokes.map((s, i) => (
              <a
                key={s}
                href="#"
                className={
                  "group block text-navy no-underline transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_#0A2E4A1F] focus-visible:-translate-y-1 " +
                  (i % 2 === 1 ? "min-[900px]:mt-12" : "")
                }
              >
                <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-[22px] bg-aqua-tint text-teal">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="3" />
                    <circle cx="9" cy="10" r="2" />
                    <path d="M21 16l-5-5-8 8" />
                  </svg>
                  <span className="text-[13px] font-semibold text-ink-muted">مكان الصورة</span>
                </div>
                <span className="flex items-center justify-between gap-2.5 px-1 pt-3.5">
                  <strong className="text-[21px]">{s}</strong>
                  <span className="flex text-teal">
                    <svg className="transition-transform duration-200 group-hover:-translate-x-1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M19 12H5M11 6l-6 6 6 6" />
                    </svg>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 01 Technical skills */}
      <section id="sections" className="scroll-mt-24 bg-page-bg">
        <div className="mx-auto max-w-[1200px] px-8 py-20">
          <SectionHeader
            n="٠١"
            title="المهارات الفنية"
            text="من لحظة الانطلاق إلى لمس الحائط، تعرّفي على كل مهارة وأخطائها الشائعة وطرق تصحيحها."
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] gap-[18px]">
            {skills.map((t) => (
              <GroupCard key={t.title} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* 02 Rules and competitions */}
      <section id="rules" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-8 py-20">
          <SectionHeader
            n="٠٢"
            title="القوانين والمسابقات"
            text="القواعد التي تحكم السباق، وما يؤدي إلى الاستبعاد، وكيف تتدرج السباحة بين المراحل والمسابقات."
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] items-stretch gap-5">
            <FeaturedCard {...legal} />
            <div className="flex flex-col gap-3.5">
              {rules.map((t) => (
                <RowCard key={t.title} {...t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 Training and fitness */}
      <section id="training" className="scroll-mt-24 bg-aqua-tint">
        <div className="mx-auto max-w-[1200px] px-8 py-20">
          <SectionHeader
            n="٠٣"
            title="التدريب واللياقة"
            text="من عناصر اللياقة إلى البرامج وتحليل السباق، كل ما يبني أداءً أقوى داخل الماء وخارجه."
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-[18px]">
            {training.map((t) => (
              <GroupCard key={t.title} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 Health and performance */}
      <section id="health" className="scroll-mt-24 bg-page-bg">
        <div className="mx-auto max-w-[1200px] px-8 py-20">
          <SectionHeader
            n="٠٤"
            title="الصحة وتطوير الأداء"
            text="جسم سليم وتعافٍ جيد وتغذية صحيحة، هي أساس التقدم المستمر."
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-[18px]">
            {health.map((t) => (
              <GroupCard key={t.title} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-[1200px] scroll-mt-24 px-8 py-[88px]">
        <div className="flex flex-wrap overflow-hidden rounded-[28px] bg-white">
          <div className="flex flex-[1_1_360px] flex-col gap-7 bg-teal px-9 py-11 text-white">
            <div>
              <h2 className="mb-2.5 text-[38px] font-bold">تواصل معنا</h2>
              <p className="text-[17px] leading-[1.8]">عندكِ سؤال أو اقتراح؟ اكتبي لنا وسنرد عليكِ في أقرب وقت.</p>
            </div>
            <div className="flex flex-col gap-[22px]">
              {contact.map((c) => (
                <div key={c.label} className="flex items-center gap-3.5">
                  <span className="flex size-12 flex-none items-center justify-center rounded-[14px] bg-teal-deep text-white">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={c.icon} />
                    </svg>
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-aqua-light">{c.label}</span>
                    <span className="text-[17px] font-bold">{c.value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-[1_1_420px] p-9">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white px-8 py-7">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 text-sm text-ink-muted">
          <Link href="/" aria-label="Smart Swimming" dir="ltr" className="flex items-center gap-2.5 text-base font-bold text-navy no-underline">
            <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="16" fill="#0a2e4a" />
              <path d="M5 17c3-4 5-4 8 0s5 4 8 0 4-3 6-1" fill="none" stroke="#2ed3c6" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="21" cy="10" r="2.6" fill="#ff6b57" />
            </svg>
            <span>Smart Swimming</span>
          </Link>
          <span>جميع الحقوق محفوظة لمنصة Smart Swimming</span>
        </div>
      </footer>
    </div>
  );
}
