import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RelayGuide from "@/components/RelayGuide";

export const metadata: Metadata = {
  title: "سباقات التتابع | SWIMTECH",
};

export default function RelayPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <RelayGuide />
      <Footer />
    </div>
  );
}
