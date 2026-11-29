import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DrillsGuide from "@/components/DrillsGuide";

export const metadata: Metadata = {
  title: "التدريبات التطبيقية | SWIMTECH",
};

export default function DrillsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <DrillsGuide />
      <Footer />
    </div>
  );
}
