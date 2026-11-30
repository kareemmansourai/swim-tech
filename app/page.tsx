import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Arrow, Icon, SectionHeader, TopicCard, TypeCard, type Topic } from "@/components/TopicCards";

const features: { title: string; text: string; icon: React.ReactNode }[] = [
  { title: "موسوعة المهارات", text: "الأساليب والبداية والدوران والتنفس بالصور والفيديو.", icon: <Icon size={28}><path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /></Icon> },
  { title: "مساعد تدريبي ذكي", text: "تمارين مقترحة حسب مستواكِ وهدفكِ.", icon: <Icon size={28}><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></Icon> },
  { title: "بنك الاختبارات", text: "فني وقانوني وخططي وبدني مع تصحيح فوري.", icon: <Icon size={28}><path d="M4 12l5 5L20 6" /></Icon> },
  { title: "مكتبة الفيديو", text: "شروحات بتعليق صوتي وتوضيحات مرئية.", icon: <Icon size={28}><path d="M8 5v14l11-7z" /></Icon> },
];

const strokeCards = [
  { title: "السباحة الحرة", href: "/swimming/freestyle", image: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/freestyle.jpg" },
  { title: "سباحة الظهر", href: "/swimming/backstroke", image: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/dahr.jpeg" },
  { title: "سباحة الصدر", href: "/swimming/breaststroke", image: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/sedr.jpeg" },
  { title: "سباحة الفراشة", href: "/swimming/butterfly", image: "https://kjkvzobrqwrunptujygl.supabase.co/storage/v1/object/public/images/frasha.jpeg" },
];

// The links are "#" until each page is built. Replace them as the pages are added.
const skills: Topic[] = [
  { title: "البدايات", text: "أنواع البدايات، الوضع الصحيح، ورد الفعل والأخطاء الفنية.", href: "/skills/starts", icon: <Icon><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></Icon> },
  { title: "الدورانات", text: "طريقة الدوران الصحيحة في الأساليب الأربعة وأخطائها الشائعة.", href: "/skills/turns", icon: <Icon><path d="M4 12a8 8 0 0 1 14-5M20 4v4h-4M20 12a8 8 0 0 1-14 5M4 20v-4h4" /></Icon> },
  { title: "النهايات واللمس", text: "طرق إنهاء السباق ولمس الحائط في كل أسلوب.", href: "#", icon: <Icon><path d="M4 12l5 5L20 6" /></Icon> },
  { title: "الفردي المتنوع", text: "ترتيب الأساليب الأربعة والانتقال بينها وقواعده.", href: "#", icon: <Icon><path d="M3 9c3-4 5-4 8 0s5 4 8 0M3 15c3-4 5-4 8 0s5 4 8 0" /></Icon> },
  { title: "سباقات التتابع", text: "أنواع التتابع وترتيب السباحات والتبادل بينهن.", href: "#", icon: <Icon><path d="M4 8h12M12 4l4 4-4 4M20 16H8M12 12l-4 4 4 4" /></Icon> },
];

const rules: Topic[] = [  { title: "القواعد القانونية", text: "قوانين الأساليب الأربعة، وقواعد البداية والدوران واللمس والسباحة تحت الماء.", href: "/rules/laws", icon: <Icon><path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /></Icon> },
  { title: "الاستبعاد وأخطاؤه", text: "أخطاء البداية والدوران واللمس، ومخالفات الأساليب والفردي المتنوع والتتابع.", href: "/rules/disqualification", icon: <Icon><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM6 6l12 12" /></Icon> },
  { title: "المراحل السنية", text: "تقسيم السباحات حسب السن ومراحل التعليم والتدريب.", href: "/rules/assessment", icon: <Icon><path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 8a3 3 0 0 1 0 6M21 20c0-2-1-4-3-5" /></Icon> },
  { title: "المسابقات", text: "أنواع السباقات والمسافات القانونية والفئات العمرية.", href: "/rules/races", icon: <Icon><path d="M8 4h8v5a4 4 0 0 1-8 0zM5 5H3v2a3 3 0 0 0 3 3M19 5h2v2a3 3 0 0 1-3 3M12 13v4M8 21h8" /></Icon> },
  { title: "انتقاء السباحات", text: "اختبارات الانتقاء ومعايير اكتشاف المواهب.", href: "/rules/selection", icon: <Icon><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" /></Icon> },
];

const training: Topic[] = [
  { title: "اللياقة والاختبارات البدنية", text: "القوة والسرعة والتحمل والمرونة والتوافق، وكيف تُقاس.", href: "/training/fitness", icon: <Icon><path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12" /></Icon> },
  { title: "المهارات الحركية", text: "Streamline وDolphin Kick وFlutter Kick وSculling وغيرها.", href: "/training/motor-skills", icon: <Icon><path d="M13 3L5 14h6l-1 7 8-11h-6z" /></Icon> },
  { title: "طرق التدريب", text: "سبع عشرة طريقة، لكل منها شدتها وحجمها وراحتها ومثالها في السباحة.", href: "/training/methods", icon: <Icon><path d="M4 6h16M4 12h10M4 18h6" /></Icon> },
  { title: "التمارين التطبيقية", text: "تدريبات داخل الماء للسرعة والتحمل والتصحيح الفني.", href: "/training/drills", icon: <Icon><path d="M8 5v14l11-7z" /></Icon> },
  { title: "البرامج التدريبية", text: "برامج للمبتدئات والمتقدمات والاستعداد للبطولات.", href: "/training/programs", icon: <Icon><path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></Icon> },
  { title: "الحمل التدريبي", text: "الحجم والشدة والراحة ومقياس RPE.", href: "#", icon: <Icon><path d="M4 18a8 8 0 1 1 16 0M12 18l4-6" /></Icon> },
  { title: "تحليل السباقات", text: "Split Times وStroke Rate وتوزيع السرعة في 50 و100 و200 متر.", href: "#", icon: <Icon><path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3" /></Icon> },
];

const health: Topic[] = [
  { title: "فسيولوجيا السباحة", text: "معدل ضربات القلب وVO2 Max واللاكتات والقدرة الهوائية واللاهوائية.", href: "/health/physiology", icon: <Icon><path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2 4.5 4.5 0 0 1 8 2c0 6-8 11-8 11z" /></Icon> },
  { title: "الإصابات والوقاية", text: "إصابات الكتف والركبة والظهر وأسبابها وطرق الوقاية والتأهيل.", href: "/health/injuries", icon: <Icon><path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" /></Icon> },
  { title: "التغذية الرياضية", text: "التغذية قبل التدريب وبعده، والترطيب، ويوم البطولة.", href: "/health/nutrition", icon: <Icon><path d="M12 7c-3-3-8-1-8 4 0 5 4 9 8 9s8-4 8-9c0-5-5-7-8-4zM12 7c0-2 1-3 3-4" /></Icon> },
  { title: "الاستشفاء وتطوير الأداء", text: "النوم والاستشفاء النشط وتسجيل الأزمنة والأرقام الشخصية.", href: "/health/recovery", icon: <Icon><path d="M20 14a8 8 0 1 1-10-10 6 6 0 0 0 10 10z" /></Icon> },
];

// Fill these in with the real platform details
const contact = [
  { label: "البريد الإلكتروني", value: "[بريد المنصة]" },
  { label: "الهاتف", value: "[رقم الهاتف]" },
  { label: "العنوان", value: "[عنوان المنصة]" },
  { label: "حسابات التواصل", value: "[روابط الحسابات]" },
];

/** One topic section. Section and card colours alternate: ice/white, white/ice. */
function TopicSection({
  id,
  label,
  title,
  text,
  items,
  minCard,
  tone,
}: {
  id: string;
  label: string;
  title: string;
  text: string;
  items: Topic[];
  minCard: number;
  tone: "ice" | "white";
}) {
  return (
    <section id={id} className={"scroll-mt-4 " + (tone === "ice" ? "bg-ice" : "bg-white")}>
      <div className="mx-auto max-w-[1200px] px-8 pb-[88px] pt-20">
        <SectionHeader label={label} title={title} text={text} />
        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${minCard}px, 100%), 1fr))` }}
        >
          {items.map((t) => (
            <TopicCard key={t.title} {...t} tone={tone === "ice" ? "white" : "ice"} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-water px-10 pb-[170px] pt-14">
        <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-10">
          <div className="flex flex-[1_1_420px] flex-col gap-[18px] text-white">
            <span className="self-start rounded-full bg-white/15 px-[18px] py-2 text-sm font-bold">منصة السباحة الذكية</span>
            <h1 className="text-[40px] font-bold leading-[1.2] sm:text-[58px]">
              أتقني كل أسلوب،
              <br />
              <span className="text-sky">خطوة بعد خطوة</span>
            </h1>
            <p className="max-w-[520px] text-lg leading-[1.9] text-ice-soft">
              منصة رقمية لتعلّم السباحة وتطوير الأداء. تعرّفي على مهارات كل أسلوب، وتدرّبي بخطة تناسب مستواكِ، واختبري
              نفسكِ بتصحيح فوري.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="inline-flex h-[54px] items-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-royal-navy no-underline hover:bg-royal hover:text-white"
              >
                ابدئي الآن
                <Arrow size={20} />
              </Link>
              <Link
                href="/#types"
                className="inline-flex h-[54px] items-center rounded-full border-[1.5px] border-white/60 px-7 text-[17px] font-bold text-white no-underline hover:bg-white/15"
              >
                أنواع السباحة
              </Link>
            </div>
          </div>

          <div className="max-w-[520px] flex-[1_1_420px]">
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-[36px] border-2 border-dashed border-white/60 bg-white/10 text-white">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <circle cx="9" cy="10" r="2" />
                <path d="M21 16l-5-5-8 8" />
              </svg>
              <span className="text-sm font-semibold">مكان صورة السباحة</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-px">
          <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[120px] w-full">
            <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-ice)" />
          </svg>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-4 bg-ice">
        <div className="mx-auto max-w-[1200px] px-8 pb-[72px] pt-6">
          <SectionHeader label="عن المنصة" title="كل ما تحتاجينه في مكان واحد" text="أربع أدوات ذكية تجمع التعلّم والتدريب والاختبار في تجربة واحدة." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
            {features.map((f) => (
              <div key={f.title} className="flex flex-col gap-3 rounded-[28px] border border-ice-soft bg-white p-[26px] shadow-[0_12px_34px_#1457C926]">
                <span className="flex size-14 flex-none items-center justify-center rounded-2xl bg-ice text-royal">{f.icon}</span>
                <strong className="text-[19px]">{f.title}</strong>
                <span className="text-[15px] leading-[1.8] text-ink-royal-muted">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Swimming types */}
      <section id="types" className="scroll-mt-4 bg-white">
        <div className="mx-auto max-w-[1200px] px-8 pb-[88px] pt-20">
          <SectionHeader label="أنواع السباحة" title="اختاري أسلوبكِ" text="اضغطي على الأسلوب لتفتحي كل ما يخصه." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] items-start gap-[22px]">
            {strokeCards.map((s, i) => (
              <TypeCard key={s.title} title={s.title} href={s.href} image={s.image} offset={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <TopicSection id="sections" label="٠١" title="المهارات الفنية" text="من لحظة الانطلاق إلى لمس الحائط، تعرّفي على كل مهارة وأخطائها الشائعة وطرق تصحيحها." items={skills} minCard={210} tone="ice" />
      <TopicSection id="rules" label="٠٢" title="القوانين والمسابقات" text="القواعد التي تحكم السباق، وما يؤدي إلى الاستبعاد، وكيف تتدرج السباحة بين المراحل والمسابقات." items={rules} minCard={210} tone="white" />
      <TopicSection id="training" label="٠٣" title="التدريب واللياقة" text="من عناصر اللياقة إلى البرامج وتحليل السباق، كل ما يبني أداءً أقوى داخل الماء وخارجه." items={training} minCard={250} tone="ice" />
      <TopicSection id="health" label="٠٤" title="الصحة وتطوير الأداء" text="جسم سليم وتعافٍ جيد وتغذية صحيحة، هي أساس التقدم المستمر." items={health} minCard={250} tone="white" />

      {/* Contact */}
      <section id="contact" className="relative scroll-mt-4 bg-ice">
        <div className="mx-auto max-w-[1200px] px-8 py-[88px]">
          <div className="flex flex-wrap overflow-hidden rounded-[32px] bg-white shadow-[0_24px_60px_#1457C92E]">
            <div className="flex flex-[1_1_360px] flex-col gap-7 bg-water px-9 py-11 text-white">
              <div>
                <h2 className="mb-2.5 text-[38px] font-bold">تواصل معنا</h2>
                <p className="text-[17px] leading-[1.8] text-ice-soft">عندكِ سؤال أو اقتراح؟ اكتبي لنا وسنرد عليكِ في أقرب وقت.</p>
              </div>
              {contact.map((c) => (
                <div key={c.label} className="flex items-center gap-3.5">
                  <span className="flex size-11 flex-none items-center justify-center rounded-[14px] bg-white/15">
                    <span className="size-3 rounded-full bg-sky" />
                  </span>
                  <div>
                    <div className="text-[13px] text-ice-soft">{c.label}</div>
                    <div dir="auto" className="text-base font-semibold">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex-[1_1_420px] p-9">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
