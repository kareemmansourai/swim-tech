import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ProfilePage from "@/components/ProfilePage";

export const metadata: Metadata = {
  title: "ملفي الشخصي | SWIMTECH",
};

export default function Page() {
  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <ProfilePage />
      <Footer />
    </div>
  );
}
