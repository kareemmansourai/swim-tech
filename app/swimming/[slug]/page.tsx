import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import StrokeGuide from "@/components/StrokeGuide";
import { getStroke, strokes } from "@/lib/strokes";

// Every stroke page is built ahead of time (the project uses output: "export")
export const dynamicParams = false;

export function generateStaticParams() {
  return strokes.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const stroke = getStroke(slug);
  return { title: stroke ? `${stroke.nameAr} | SWIMTECH` : "SWIMTECH" };
}

export default async function StrokePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stroke = getStroke(slug);
  if (!stroke) notFound();

  return (
    <div className="bg-ice text-royal-navy">
      <NavBar />
      <StrokeGuide stroke={stroke} />
      <Footer />
    </div>
  );
}
