import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import PhysiologyGuide from "@/components/PhysiologyGuide";

export const metadata: Metadata = {
  title: "فسيولوجيا السباحة | SWIMTECH",
};

export default function PhysiologyPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <PhysiologyGuide />
      <Footer />
    </div>
  );
}
