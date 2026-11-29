import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RacesGuide from "@/components/RacesGuide";

export const metadata: Metadata = {
  title: "السباقات والمسافات والفئات | SWIMTECH",
};

export default function RacesPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <RacesGuide />
      <Footer />
    </div>
  );
}
