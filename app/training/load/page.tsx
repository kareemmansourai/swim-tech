import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import TrainingLoadGuide from "@/components/TrainingLoadGuide";

export const metadata: Metadata = {
  title: "الحمل التدريبي | SWIMTECH",
};

export default function TrainingLoadPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <TrainingLoadGuide />
      <Footer />
    </div>
  );
}
