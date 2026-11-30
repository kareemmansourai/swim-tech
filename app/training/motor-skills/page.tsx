import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MotorSkillsGuide from "@/components/MotorSkillsGuide";

export const metadata: Metadata = {
  title: "المهارات الحركية | SWIMTECH",
};

export default function MotorSkillsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <MotorSkillsGuide />
      <Footer />
    </div>
  );
}
