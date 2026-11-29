import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import MethodsExplorer from "@/components/MethodsExplorer";

export const metadata: Metadata = {
  title: "طرق التدريب | SWIMTECH",
};

export default function MethodsPage() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <MethodsExplorer />
      <Footer />
    </div>
  );
}
