import Link from "next/link";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import { HandNote } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
      <MochiSvg pose="sleep" mood="sleep" className="w-[220px]" aria-hidden />
      <p className="label mt-6 !text-pink-text">404 — page not found</p>
      <h1 className="mt-4">
        <span className="caps block text-[clamp(48px,8vw,110px)]">Lost?</span>
        <span className="serif-it block text-[clamp(40px,6vw,84px)] leading-none text-pink">This page doesn&apos;t exist.</span>
      </h1>
      <HandNote className="mt-6">The link may be old or mistyped.</HandNote>
      <Link href="/" className="mt-10 rounded-full bg-pink-text px-7 py-4 text-[15px] font-bold text-bg">
        Back to the portfolio →
      </Link>
    </section>
  );
}
