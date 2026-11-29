import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative bg-royal-navy text-white">
      <div className="-mt-px bg-ice">
        <svg aria-hidden="true" viewBox="0 0 1280 120" preserveAspectRatio="none" className="block h-[90px] w-full">
          <path d="M0 60c200-60 380 50 640 0s440-60 640 0v60H0z" fill="var(--color-royal-navy)" />
        </svg>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-8 pb-10 pt-3 text-center">
        <Logo tagline size={30} />
        <p className="font-script text-[28px] text-sky">غوصي أعمق... تعلّمي أكثر</p>
        <p className="text-sm text-ice-soft">جميع الحقوق محفوظة لمنصة SWIMTECH</p>
      </div>
    </footer>
  );
}
