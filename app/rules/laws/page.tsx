import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import LawsGuide from "@/components/LawsGuide";

export const metadata: Metadata = {
  title: "القواعد القانونية | SWIMTECH",
};

export default function LawsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <LawsGuide />
      <Footer />
    </div>
  );
}
