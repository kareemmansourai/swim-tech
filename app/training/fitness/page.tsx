import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FitnessExplorer from "@/components/FitnessExplorer";

export const metadata: Metadata = {
  title: "اللياقة والاختبارات البدنية | SWIMTECH",
};

export default function FitnessPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <FitnessExplorer />
      <Footer />
    </div>
  );
}
