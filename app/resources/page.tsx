
type Publication = {
  journal: string;
  type: string;
  title: string;
  desc: string;
  author: string;
  year: string;
  details: string;
  doi: string;
  url?: string;
};

type PublicationCardProps = {
  item: Publication;
  linkLabel: string;
};

const publications: Publication[] = [
  {
    journal: "ACS ES&T Water",
    type: "Viewpoint",
    title:
      "Free Chlorine Monitoring as Water Data Infrastructure for Circular Water Systems",
    desc:
      "This Viewpoint examines the role of online free chlorine monitoring as part of the data infrastructure of modern water systems, with emphasis on treatment verification and operational decision-making.",
    author: "Hao Zhang",
    year: "2026",
    details: "Published online October 23, 2026",
    doi: "10.1021/acsestwater.6c00844",
  },
  {
    journal: "Environmental Monitoring and Assessment",
    type: "Research Article",
    title:
      "A stabilized single-reagent TMB method for free chlorine monitoring in drinking-water-related matrices",
    desc:
      "Evaluation of stabilized single-reagent TMB chemistry across drinking-water-related matrices, demonstrating close agreement with routine DPD measurements.",
    author: "Hao Zhang",
    year: "2026",
    details: "Volume 198, Article 1142",
    doi: "10.1007/s10661-026-15979-7",
  },
  {
    journal: "Next Research",
    type: "Short Communication",
    title:
      "Fixed-time readout selection from TMB reaction profiles for free chlorine",
    desc:
      "Investigation of time-resolved TMB reaction profiles to examine fixed-time readout selection for single-reagent free chlorine measurement.",
    author: "Hao Zhang",
    year: "2026",
    details: "",
    doi: "10.1016/j.nexres.2026.102504",
  },
];

const workingPapers: Publication[] = [
  {
    journal: "Cambridge Open Engage",
    type: "Working Paper",
    title:
      "A Mathematical Framework for Free Chlorine Breakthrough Detection Following Prolonged Chlorine-Free Operation",
    desc:
      "A mathematical framework examining how sensor sensitivity, measurement noise, response time, and operating history affect free chlorine breakthrough detection. The study identifies conditions under which correct calibration cannot guarantee reliable detection and proposes breakthrough detection following prolonged chlorine-free operation as an independent performance requirement for online chlorine monitoring systems.",
    author: "Hao Zhang",
    year: "2026",
    details: "Posted December 7, 2026 · Version 1",
    doi: "10.33774/coe-2026-n0z5n",
    url: "https://www.cambridge.org/engage/coe/article-details/6b0f41860dac98ccc854cfb1",
  },
  {
    journal: "Cambridge Open Engage",
    type: "Working Paper",
    title:
      "From Diamonds to Chemical Reagents: Four Strategies for Improving Chemical Stability",
    desc:
      "A conceptual framework examining four strategies for chemical stabilization through thermodynamics, reaction kinetics, reaction pathways, and the chemical environment. The study emphasizes functional analytical performance and the distinction between sealed-storage stability and in-use stability in analytical reagent development.",
    author: "Hao Zhang",
    year: "2026",
    details: "Posted December 7, 2026 · Version 1",
    doi: "10.33774/coe-2026-9sb3v",
    url: "https://www.cambridge.org/engage/coe/article-details/6b0f3c0a3ac5d20da8604148",
  },
];

const primaryButton =
  "inline-flex items-center justify-center rounded-lg bg-[#123E63] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0D2E4A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

const publicationLink =
  "inline-flex items-center gap-2 text-sm font-semibold text-[#123E63] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63]";

/* Reusable publication card */

function PublicationCard({
  item,
  linkLabel,
}: PublicationCardProps) {
  const href = item.url || `https://doi.org/${item.doi}`;

  return (
    <article className="rounded-xl border border-[#DCE5ED] bg-white p-6 md:p-8">

      {/* Journal and publication type */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">

        <span className="text-sm font-semibold text-[#123E63]">
          {item.journal}
        </span>

        <span className="rounded-md bg-[#F4F7FA] px-2.5 py-1 text-xs font-medium text-slate-600">
          {item.type}
        </span>

      </div>

      {/* Publication title */}
      <h3 className="mt-4 max-w-4xl text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl">

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:underline"
        >
          {item.title}
        </a>

      </h3>

      {/* Description */}
      <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">
        {item.desc}
      </p>

      {/* Publication metadata */}
      <div className="mt-5 space-y-1 text-sm leading-6 text-slate-500">

        <p>
          {item.author} · {item.year}
        </p>

        {item.details && (
          <p>{item.details}</p>
        )}

        <p className="break-all">
          DOI: {item.doi}
        </p>

      </div>

      {/* Publication link */}
      <div className="mt-6 border-t border-[#DCE5ED] pt-5">

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={publicationLink}
          aria-label={`${linkLabel}: ${item.title}`}
        >
          {linkLabel}

          <span aria-hidden="true">↗</span>
        </a>

      </div>

    </article>
  );
}

export default function ResourcesPage() {
  return (
    <div className="space-y-16 bg-white text-slate-800 md:space-y-20">

      {/* 01 — Introduction */}
      <section>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Research · Technical Resources
        </p>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          Publications & technical resources
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          Scientific publications and working papers covering reagent
          chemistry, chemical stability, optical measurement,
          mathematical modeling, analytical performance, and water
          data infrastructure.
        </p>

      </section>

      {/* 02 — Scientific Publications */}
      <section aria-labelledby="publications-heading">

        <h2
          id="publications-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Scientific Publications
        </h2>

        <div className="mt-6 space-y-5">

          {publications.map((item) => (
            <PublicationCard
              key={item.doi}
              item={item}
              linkLabel="View Publication"
            />
          ))}

        </div>

      </section>

      {/* 03 — Working Papers */}
      <section aria-labelledby="working-papers-heading">

        <h2
          id="working-papers-heading"
          className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl"
        >
          Working Papers
        </h2>

        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
          Research contributions exploring analytical measurement,
          mathematical modeling, and chemical stability.
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          These working papers have not yet undergone formal peer review.
        </p>

        <div className="mt-6 space-y-5">

          {workingPapers.map((item) => (
            <PublicationCard
              key={item.doi}
              item={item}
              linkLabel="View Working Paper"
            />
          ))}

        </div>

      </section>

      {/* 04 — Technical & Research Inquiries */}
      <section className="rounded-2xl border border-[#DCE5ED] bg-[#F4F7FA] p-6 md:p-10">

        <div className="grid gap-6 md:grid-cols-12 md:items-center">

          <div className="md:col-span-8">

            <h2 className="text-2xl font-semibold tracking-tight text-[#123E63] md:text-3xl">
              Technical & Research Inquiries
            </h2>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              For technical documentation, analytical evaluation,
              research collaboration, or instrument integration,
              contact OneStep Technologies.
            </p>

          </div>

          <div className="md:col-span-4 md:text-right">

            <a
              href="mailto:zhang@onestep-technologies.com"
              className={primaryButton}
            >
              Contact OneStep
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}
