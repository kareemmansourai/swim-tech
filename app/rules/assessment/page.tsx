import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import AssessmentGuide from "@/components/AssessmentGuide";

export const metadata: Metadata = {
  title: "تقييم السباحات | SWIMTECH",
};

export default function AssessmentPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <AssessmentGuide />
      <Footer />
    </div>
  );
}
