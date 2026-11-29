import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import TurnsGuide from "@/components/TurnsGuide";

export const metadata: Metadata = {
  title: "الدورانات | SWIMTECH",
};

export default function TurnsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <TurnsGuide />
      <Footer />
    </div>
  );
}
