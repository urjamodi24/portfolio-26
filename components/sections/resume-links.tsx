// Current résumé (Dec 2026). Older versions are kept at /urja-modi-resume-sde1.html and /urja-modi-resume.html (plus their PDFs).
const SRC = "/urja-modi-resume-dec2026.html";
const PDF = "/Urja-Modi-Resume-Dec2026.pdf";

/** Résumé row: view the HTML version or download the PDF. */
export function ResumeLinks() {
  return (
    <div id="resume" className="mt-20 scroll-mt-24">
      <div className="card flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
        <div>
          <p className="label">
            <span className="mr-6 text-pink-text">N°03.1</span>Résumé
          </p>
          <h3 className="mt-3 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.02em]">The one-page version</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={SRC}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full border border-line2 px-5 text-[14px] font-semibold transition-colors hover:border-fg/60"
          >
            View résumé ↗
          </a>
          {/* Real file download — works on phones, unlike window.print(). Regenerate the PDF whenever the HTML résumé changes. */}
          <a
            href={PDF}
            download="Urja-Modi-Resume-Dec2026.pdf"
            className="inline-flex min-h-[44px] items-center rounded-full bg-pink-text px-5 text-[14px] font-bold text-bg transition-colors hover:bg-neon"
          >
            Download PDF
          </a>
        </div>
      </div>
    </div>
  );
}
