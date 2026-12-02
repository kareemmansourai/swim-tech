import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import TrainingPlanForm from "@/components/TrainingPlanForm";

export const metadata: Metadata = {
  title: "خطتي التدريبية | SWIMTECH",
};

export default function Page() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <TrainingPlanForm />
      <Footer />
    </div>
  );
}
