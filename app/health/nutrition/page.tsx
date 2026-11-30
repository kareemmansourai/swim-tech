import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import NutritionGuide from "@/components/NutritionGuide";

export const metadata: Metadata = {
  title: "التغذية الرياضية | SWIMTECH",
};

export default function NutritionPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <NutritionGuide />
      <Footer />
    </div>
  );
}
