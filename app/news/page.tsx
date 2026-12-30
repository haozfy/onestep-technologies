import Link from "next/link";

type NewsItem = {
  category: string;
  date: string;
  title: string;
  description: string;
  href: string;
};

const news: NewsItem[] = [
  {
    category: "Publication",
    date: "December 2026",
    title: "New Study Published in PLOS Water",
    description:
      "The study evaluates a low-maintenance online free chlorine monitoring prototype that combines stabilized single-reagent chemistry with simplified instrumentation.",
    href: "/news/plos-water",
  },
  {
    category: "Company News",
    date: "October 2026",
    title: "OneStep Technologies Joins NVIDIA Inception",
    description:
      "OneStep Technologies has joined NVIDIA Inception and plans to explore AI-assisted data analysis, instrument monitoring, and remote diagnostics for automated water monitoring.",
    href: "/news/nvidia-inception",
  },
  {
    category: "Publication",
    date: "October 2026",
    title: "New Viewpoint Published in ACS ES&T Water",
    description:
      "This Viewpoint explores the role of online free chlorine monitoring as data infrastructure for circular water systems.",
    href: "/news/acs-viewpoint",
  },
  {
    category: "Media Coverage",
    date: "October 2026",
    title: "OneStep Technologies Research Featured in Scienmag",
    description:
      "Scienmag featured research on a stabilized single-reagent TMB method for free chlorine monitoring.",
    href: "/news/scienmag-coverage",
  },
  {
    category: "Publication",
    date: "October 2026",
    title: "New Publication on Single-Reagent Free Chlorine Monitoring",
    description:
      "Published in Environmental Monitoring and Assessment, the study demonstrates close agreement between a stabilized single-reagent TMB method and conventional DPD measurements.",
    href: "/news/single-reagent-free-chlorine-monitoring",
  },
  {
    category: "Publication",
    date: "October 2026",
    title: "New Publication on Fixed-Time Free Chlorine Measurement",
    description:
      "Research published in Next Research examines time-resolved TMB reaction profiles to identify suitable fixed-time readouts for free chlorine measurement.",
    href: "/news/simplified-free-chlorine-measurement",
  },
  {
    category: "Industry Recognition",
    date: "August 2026",
    title: "Hao Zhang Recognized as 2026 WaterWorld Emerging Leader",
    description:
      "Hao Zhang, Founder of OneStep Technologies, was named a 2026 WaterWorld Emerging Leader.",
    href: "/news/waterworld-2026",
  },
  {
    category: "Conference",
    date: "August 2026",
    title: "OneStep Technologies Presents at ACS Fall 2026",
    description:
      "Hao Zhang presented a fixed-time optical method for continuous free chlorine monitoring using stabilized TMB-derived chemistry.",
    href: "/news/acs-fall-2026",
  },
  {
    category: "Industry Recognition",
    date: "May 2026",
    title:
      "OneStep Technologies Named Finalist in The Water Council's Spring 2026 Tech Challenge",
    description:
      "OneStep Technologies was selected as a finalist for its continuous free chlorine monitoring technology.",
    href: "/news/water-council-tech-challenge-2026",
  },
];

export default function NewsPage() {
  return (
    <div className="space-y-12 bg-white text-slate-800 md:space-y-16">

      <section>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Company Updates · Research · Recognition
        </p>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          News
        </h1>

      </section>

      <section aria-label="Company news">

        <div className="grid gap-5 md:grid-cols-2">

          {news.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex h-full flex-col rounded-xl border border-[#DCE5ED] bg-white p-6 transition-colors hover:border-[#123E63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63] md:p-8"
            >

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">

                <span className="font-semibold text-[#123E63]">
                  {item.category}
                </span>

                <span className="text-slate-400">
                  ·
                </span>

                <span className="text-slate-500">
                  {item.date}
                </span>

              </div>

              <h2 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#123E63] group-hover:underline group-hover:underline-offset-4 md:text-2xl">
                {item.title}
              </h2>

              <p className="mt-4 text-base leading-7 text-slate-700">
                {item.description}
              </p>

              <div className="mt-auto pt-6">

                <div className="border-t border-[#DCE5ED] pt-5">

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#123E63]">
                    Read more
                    <span aria-hidden="true">→</span>
                  </span>

                </div>

              </div>

            </Link>
          ))}

        </div>

      </section>

    </div>
  );
}