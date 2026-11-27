import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "News | OneStep Technologies",
  description:
    "Company news, scientific publications, industry recognition, and research developments from OneStep Technologies.",
};

type NewsItem = {
  title: string;
  date: string;
  category: string;
  href: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

const newsItems: NewsItem[] = [
  {
    title: "OneStep Technologies Joins NVIDIA Inception",
    date: "October 2026",
    category: "Company News",
    href: "/news/nvidia-inception",
    image: "/images/onestep.png",
    imageAlt: "OneStep Technologies and NVIDIA Inception Program",
    description:
      "OneStep Technologies has joined NVIDIA Inception and plans to explore AI-assisted data analysis, instrument performance monitoring, and remote diagnostics for automated water monitoring.",
  },
  {
    title: "New Viewpoint Published in ACS ES&T Water",
    date: "October 2026",
    category: "Publication",
    href: "/news/acs-viewpoint",
    description:
      "Published as part of the ACS cross-journal Special Issue 'Circular Water Economy,' Hao Zhang's Viewpoint examines the role of online free chlorine monitoring in modern water data infrastructure.",
  },
  {
    title: "OneStep Technologies Research Featured in Scienmag",
    date: "October 2026",
    category: "Media Coverage",
    href: "/news/scienmag-coverage",
    description:
      "Scienmag featured research on OneStep's stabilized single-reagent TMB method for free chlorine monitoring, highlighting its agreement with DPD measurements and potential applications in automated water analysis.",
  },
  {
    title: "New Publication on Single-Reagent Free Chlorine Monitoring",
    date: "October 2026",
    category: "Publication",
    href: "/news/single-reagent-free-chlorine-monitoring",
    description:
      "Published in Environmental Monitoring and Assessment, the study evaluates stabilized single-reagent TMB chemistry across drinking-water-related matrices and reports close agreement with routine DPD measurements.",
  },
  {
    title: "New Publication on Fixed-Time Free Chlorine Measurement",
    date: "October 2026",
    category: "Publication",
    href: "/news/simplified-free-chlorine-measurement",
    description:
      "The study examines time-resolved TMB reaction profiles to establish a fixed-time readout for simplified free chlorine measurement.",
  },
  {
    title: "Hao Zhang Recognized as 2026 WaterWorld Emerging Leader",
    date: "August 2026",
    category: "Industry Recognition",
    href: "/news/waterworld-2026",
    description:
      "OneStep Technologies Founder and Director of Technology Hao Zhang was recognized by WaterWorld as a 2026 Emerging Leader in the water industry.",
  },
  {
    title: "OneStep Technologies Presents at ACS Fall 2026",
    date: "August 2026",
    category: "Conference",
    href: "/news/acs-fall-2026",
    description:
      "Hao Zhang presented OneStep Technologies' work on a low-maintenance kinetic optical method for continuous free chlorine monitoring at ACS Fall 2026.",
  },
  {
    title:
      "OneStep Technologies Named Finalist in The Water Council’s Spring 2026 Tech Challenge",
    date: "May 2026",
    category: "Industry Recognition",
    href: "/news/water-council-tech-challenge-2026",
    description:
      "OneStep Technologies was selected as a finalist in The Water Council’s Spring 2026 Tech Challenge for its continuous free chlorine monitoring technology.",
  },
];

export default function NewsPage() {
  return (
    <div className="space-y-12 bg-white text-slate-800 md:space-y-16">

      {/* 01 — News introduction */}
      <section>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#123E63]">
          Company Updates · Research · Recognition
        </p>

        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-[#123E63] md:text-5xl">
          News
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700 md:text-lg md:leading-8">
          Company developments, scientific publications, industry
          recognition, and research activities from OneStep Technologies.
        </p>

      </section>

      {/* 02 — News archive */}
      <section
        aria-label="Company news"
        className="space-y-5"
      >

        {newsItems.map((item) => (
          <article key={item.href}>

            <Link
              href={item.href}
              className="group block rounded-xl border border-[#DCE5ED] bg-white p-6 transition-colors hover:border-[#123E63] hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123E63] md:p-8"
            >

              <div
                className={
                  item.image
                    ? "grid gap-6 md:grid-cols-12 md:items-center"
                    : ""
                }
              >

                {/* News content */}
                <div className={item.image ? "md:col-span-7" : ""}>

                  {/* Category and date */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">

                    <span className="text-xs font-semibold uppercase tracking-wider text-[#123E63]">
                      {item.category}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-slate-300"
                    >
                      ·
                    </span>

                    <span className="text-sm text-slate-500">
                      {item.date}
                    </span>

                  </div>

                  {/* News title */}
                  <h2 className="mt-3 max-w-4xl text-xl font-semibold leading-snug tracking-tight text-[#123E63] md:text-2xl">
                    {item.title}
                  </h2>

                  {/* News summary */}
                  <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
                    {item.description}
                  </p>

                  {/* Read more */}
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#123E63]">

                    Read more

                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>

                  </div>

                </div>

                {/* Optional news image */}
                {item.image && (
                  <div className="overflow-hidden rounded-lg border border-[#DCE5ED] bg-white p-3 md:col-span-5">

                    <Image
                      src={item.image}
                      alt={item.imageAlt ?? ""}
                      width={1200}
                      height={600}
                      sizes="(max-width: 767px) 100vw, 40vw"
                      className="h-auto w-full object-contain"
                    />

                  </div>
                )}

              </div>

            </Link>

          </article>
        ))}

      </section>

    </div>
  );
}