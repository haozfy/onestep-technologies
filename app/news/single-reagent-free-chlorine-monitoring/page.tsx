import Link from "next/link";

const doi = "10.1007/s10661-026-15979-7";
const articleUrl = `https://doi.org/${doi}`;

const linkStyle =
  "inline-flex items-center gap-2 text-sm font-semibold text-[#123E63] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function EnvironmentalMonitoringNewsPage() {
  return (
    <article className="max-w-4xl bg-white text-slate-800">

      {/* Back to News */}

      <Link href="/news" className={linkStyle}>
        <span aria-hidden="true">←</span>
        Back to News
      </Link>

      {/* News header */}

      <header className="mt-10">

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">

          <span className="font-semibold text-[#123E63]">
            Publication
          </span>

          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>

          <time dateTime="2026-10" className="text-slate-500">
            October 2026
          </time>

        </div>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          New Publication on Single-Reagent Free Chlorine Monitoring
        </h1>

      </header>

      {/* News content */}

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 text-slate-700 md:text-lg md:leading-8">

        <p>
          Can a single liquid reagent simplify free chlorine testing while
          giving results consistent with the conventional DPD method?
        </p>

        <p>
          A study in <em>Environmental Monitoring and Assessment</em> compared
          a stabilized tetramethylbenzidine (TMB) reagent with the DPD method.
          The tests included tap water, treated drinking water, and laboratory
          samples with different mineral compositions.
        </p>

        <p>
          The two methods gave closely matching results across the samples
          tested. Using a single reagent could reduce the number of reagent
          lines and simplify dosing in an online analyzer.
        </p>

      </div>

      {/* Publication card */}

      <section
        aria-labelledby="paper-title"
        className="mt-10 rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
      >

        <p className="text-sm font-semibold text-[#123E63]">
          Environmental Monitoring and Assessment · Research Article
        </p>

        <h2
          id="paper-title"
          className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl"
        >
          A stabilized single-reagent TMB method for free chlorine monitoring
          in drinking-water-related matrices
        </h2>

        <div className="mt-4 space-y-1 text-sm leading-6 text-slate-500">

          <p>Volume 198, Article 1142</p>

          <p className="break-words">
            DOI: {doi}
          </p>

        </div>

        <div className="mt-6 border-t border-[#DCE5ED] pt-5">

          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            View article on Springer Nature Link
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </section>

    </article>
  );
}