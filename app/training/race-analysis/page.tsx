import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RaceAnalysisGuide from "@/components/RaceAnalysisGuide";

export const metadata: Metadata = {
  title: "تحليل السباقات | SWIMTECH",
};

export default function RaceAnalysisPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <RaceAnalysisGuide />
      <Footer />
    </div>
  );
}
