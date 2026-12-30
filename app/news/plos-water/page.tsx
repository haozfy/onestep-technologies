import Link from "next/link";

const articleUrl =
  "https://journals.plos.org/water/article?id=10.1371/journal.pwat.0000640";

const linkStyle =
  "inline-flex items-center gap-2 text-sm font-semibold text-[#123E63] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function PlosWaterNewsPage() {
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

          <time dateTime="2026-12" className="text-slate-500">
            December 2026
          </time>

        </div>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          New Study Published in PLOS Water
        </h1>

      </header>

      {/* News content */}

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 text-slate-700 md:text-lg md:leading-8">

        <p>
          How can operators check whether in-line chlorination maintains
          enough free chlorine in drinking water between site visits?
        </p>

        <p>
          A new study in <em>PLOS Water</em> evaluates a prototype for
          online free chlorine monitoring. The prototype combines a single
          stabilized TMB reagent with simplified fluidics to reduce
          maintenance needs.
        </p>

        <p>
          In controlled tests, the prototype’s readings closely matched
          conventional DPD measurements. During a separate extended test,
          no reagent replacement, recalibration, or cleaning was recorded.
        </p>

        <p>
          The study is part of the{" "}
          <em>In-line Chlorination of Drinking Water</em> Article Series.
        </p>

      </div>

      {/* Publication card */}

      <section
        aria-labelledby="paper-title"
        className="mt-10 rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
      >

        <p className="text-sm font-semibold text-[#123E63]">
          PLOS Water · Research Article
        </p>

        <h2
          id="paper-title"
          className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl"
        >
          A low-maintenance online free chlorine monitoring prototype as a
          verification layer for in-line chlorination systems
        </h2>

        <p className="mt-4 break-words text-sm leading-6 text-slate-500">
          DOI: 10.1371/journal.pwat.0000640
        </p>

        <div className="mt-6 border-t border-[#DCE5ED] pt-5">

          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            Read the full article in PLOS Water
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </section>

    </article>
  );
}