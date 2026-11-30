import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RecoveryGuide from "@/components/RecoveryGuide";

export const metadata: Metadata = {
  title: "الاستشفاء وتطوير الأداء | SWIMTECH",
};

export default function RecoveryPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <RecoveryGuide />
      <Footer />
    </div>
  );
}
