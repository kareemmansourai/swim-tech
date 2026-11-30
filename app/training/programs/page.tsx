import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ProgramsGuide from "@/components/ProgramsGuide";

export const metadata: Metadata = {
  title: "البرامج التدريبية | SWIMTECH",
};

export default function ProgramsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <ProgramsGuide />
      <Footer />
    </div>
  );
}
