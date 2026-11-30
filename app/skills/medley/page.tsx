import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MedleyGuide from "@/components/MedleyGuide";

export const metadata: Metadata = {
  title: "السباحة الفردية المتنوعة | SWIMTECH",
};

export default function MedleyPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <MedleyGuide />
      <Footer />
    </div>
  );
}
