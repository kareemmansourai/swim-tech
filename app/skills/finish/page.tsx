import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FinishGuide from "@/components/FinishGuide";

export const metadata: Metadata = {
  title: "النهايات واللمس | SWIMTECH",
};

export default function FinishPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <FinishGuide />
      <Footer />
    </div>
  );
}
