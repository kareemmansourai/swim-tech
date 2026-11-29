import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import StartsGuide from "@/components/StartsGuide";

export const metadata: Metadata = {
  title: "بدايات السباحة | SWIMTECH",
};

export default function StartsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <StartsGuide />
      <Footer />
    </div>
  );
}
