import type { Metadata } from "next";
import Link from "next/link";
import { Lab } from "@/components/sections/lab";

const description = "Small interface experiments by Urja Modi: canvas, motion and AI interaction ideas.";

export const metadata: Metadata = {
  title: "Lab",
  description,
  alternates: { canonical: "/lab" },
  openGraph: { title: "Lab", description, url: "/lab" },
};

export default function LabPage() {
  return (
    <>
      <div className="container-page pt-28">
        <Link href="/" className="inline-block py-2.5 text-[14px] font-semibold hover:text-pink-text">← Home</Link>
      </div>
      <Lab />
    </>
  );
}
