import Link from "next/link";

const articleUrl = "https://doi.org/10.1021/acsestwater.6c00844";

const linkStyle =
  "inline-flex items-center gap-2 text-sm font-semibold text-[#123E63] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

export default function AcsViewpointNewsPage() {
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
          New Viewpoint Published in ACS ES&amp;T Water
        </h1>

      </header>

      {/* News content */}

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-7 text-slate-700 md:text-lg md:leading-8">

        <p>
          When an analyzer reports a drop in free chlorine, how can operators
          tell whether water conditions have changed or the instrument needs
          attention?
        </p>

        <p>
          A Viewpoint in <em>ACS ES&amp;T Water</em> makes the case for treating
          online free chlorine monitoring as part of the data infrastructure
          of circular water systems.
        </p>

        <p>
          In a water reuse system, continuous monitoring can reveal changes
          in chlorine levels between scheduled checks. Information about
          sample flow, signal quality, and instrument drift can help operators
          decide whether to investigate the treatment process, inspect the
          analyzer, or both.
        </p>

        <p>
          The Viewpoint was published as part of the{" "}
          <em>Circular Water Economy</em> special issue.
        </p>

      </div>

      {/* Publication card */}

      <section
        aria-labelledby="paper-title"
        className="mt-10 rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8"
      >

        <p className="text-sm font-semibold text-[#123E63]">
          ACS ES&amp;T Water · Viewpoint
        </p>

        <h2
          id="paper-title"
          className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl"
        >
          Free Chlorine Monitoring as Water Data Infrastructure for Circular
          Water Systems
        </h2>

        <p className="mt-4 break-words text-sm leading-6 text-slate-500">
          DOI: 10.1021/acsestwater.6c00844
        </p>

        <div className="mt-6 border-t border-[#DCE5ED] pt-5">

          <a
            href={articleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            Read the full Viewpoint in ACS ES&amp;T Water
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </section>

    </article>
  );
}
