import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DisqualificationGuide from "@/components/DisqualificationGuide";

export const metadata: Metadata = {
  title: "الاستبعاد وأخطاؤه | SWIMTECH",
};

export default function DisqualificationPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <DisqualificationGuide />
      <Footer />
    </div>
  );
}
