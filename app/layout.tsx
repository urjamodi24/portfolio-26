import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/content/profile";
import { MotionProvider } from "@/components/motion/motion-provider";
// Disabled for speed: Lenis smooth scroll, custom cursor (native CSS smooth scrolling is used instead — see globals.css).
// import { SmoothScroll } from "@/components/motion/smooth-scroll";
// import { LazyCursor } from "@/components/motion/cursor-lazy";
import { MochiProvider } from "@/components/mochi/mochi-provider";
// import { MochiCompanion } from "@/components/mochi/mochi-companion";
import { Nav } from "@/components/sections/nav";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Fonts trimmed for speed: Inter Tight was dropped — display text now uses Inter (variable, 300–800),
// mapped via --font-display in globals.css. Mono is only for small labels, so it is not preloaded.
// const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });

const title = `${profile.name} — ${profile.focus}`;
const description =
  "Urja Modi is a software engineer in Bengaluru building full-stack web products with React, Next.js, TypeScript and Spring Boot.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  keywords: ["Urja Modi", "Software Engineer", "SDE", "Full Stack Developer", "Frontend Engineer", "React", "Next.js", "TypeScript", "Spring Boot", "Bengaluru"],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: { title, description, type: "website", url: "/", siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0E0D10" },
    { media: "(prefers-color-scheme: light)", color: "#F6EFE6" },
  ],
};

// Runs before paint: no flash of the wrong theme/accent. Dark is the default theme.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');d.dataset.theme=(t==='light'||t==='formal')?t:'dark';var a=localStorage.getItem('accent');if(a&&/^(pink|blue|teal|violet|amber)$/.test(a))d.dataset.accent=a}catch(e){d.dataset.theme='dark'}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  alumniOf: profile.education.school,
  sameAs: [profile.socials.github, profile.socials.linkedin],
  url: profile.siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <MotionProvider>
          <MochiProvider>
            <Nav />
            <main id="main">{children}</main>
            {/* Mochi disabled — uncomment (and the import above) to bring back the floating companion + chat. */}
            {/* <MochiCompanion /> */}
            {/* <LazyCursor /> */}
            {/* <SmoothScroll /> */}
          </MochiProvider>
        </MotionProvider>
        {/* Grain texture disabled for speed — uncomment to bring it back. */}
        {/* <div className="grain" aria-hidden /> */}
      </body>
    </html>
  );
}
