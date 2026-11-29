import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import SelectionGuide from "@/components/SelectionGuide";

export const metadata: Metadata = {
  title: "انتقاء السباحات | SWIMTECH",
};

export default function SelectionPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <SelectionGuide />
      <Footer />
    </div>
  );
}
