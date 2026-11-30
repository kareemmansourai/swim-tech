import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import InjuriesGuide from "@/components/InjuriesGuide";

export const metadata: Metadata = {
  title: "الإصابات والوقاية | SWIMTECH",
};

export default function InjuriesPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <InjuriesGuide />
      <Footer />
    </div>
  );
}
