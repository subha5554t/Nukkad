import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  FileText,
  LifeBuoy,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { INFO_PAGES, INFO_PAGE_MAP } from "@/data/info";

export const dynamicParams = false;

export function generateStaticParams() {
  return INFO_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = INFO_PAGE_MAP[slug];
  if (!page) return { title: "Information not found" };
  return {
    title: page.title,
    description: page.intro,
  };
}

export default async function InfoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = INFO_PAGE_MAP[slug];
  if (!page) notFound();

  const otherPages = INFO_PAGES.filter((entry) => entry.slug !== page.slug);

  return (
    <div className="container-nukkad pt-5 pb-2 sm:pt-7">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-caption text-muted">
        <Link href="/" className="transition-colors hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Information</span>
        <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="font-semibold text-ink" aria-current="page">
          {page.title}
        </span>
      </nav>

      <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
        <article className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_10px_34px_rgba(11,27,77,0.06)]">
          <header className="border-b border-line bg-page-bg px-5 py-7 sm:px-8 sm:py-9">
            <p className="inline-flex items-center gap-2 text-label-sm tracking-[0.14em] text-primary uppercase">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Nukkad information
            </p>
            <h1 className="mt-2.5 text-display-md text-ink text-balance">{page.title}</h1>
            <p className="mt-3 max-w-2xl text-body-md text-muted text-pretty">{page.intro}</p>
          </header>

          <div className="space-y-8 px-5 py-7 sm:px-8 sm:py-9">
            {page.blocks.map((block, index) => (
              <section key={block.heading} aria-labelledby={`block-${index}`}>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] bg-soft text-label-lg font-bold text-primary tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 id={`block-${index}`} className="text-headline-sm text-ink">
                      {block.heading}
                    </h2>
                    <p className="mt-2 text-body-md text-muted text-pretty">{block.body}</p>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <footer className="flex flex-col gap-3 border-t border-line bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="flex items-start gap-2 text-caption text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              Still need help? Our care team is available 24/7 in English and Hindi.
            </p>
            <Link
              href="/info/contact"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-label-lg font-bold text-white transition-colors hover:bg-primary-hover"
            >
              Contact support
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </footer>
        </article>

        <aside className="space-y-5">
          <nav
            aria-label="More information pages"
            className="rounded-[20px] border border-line bg-white p-5 shadow-[0_10px_34px_rgba(11,27,77,0.06)]"
          >
            <h2 className="inline-flex items-center gap-2 text-title-lg text-ink">
              <LifeBuoy className="h-[18px] w-[18px] text-primary" aria-hidden="true" />
              More from Nukkad
            </h2>
            <ul className="mt-3.5 divide-y divide-line">
              {otherPages.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`/info/${entry.slug}`}
                    className="group flex items-center justify-between gap-3 py-2.5 text-body-sm font-semibold text-ink transition-colors hover:text-primary"
                  >
                    {entry.title}
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-[20px] border border-line bg-white p-5 shadow-[0_10px_34px_rgba(11,27,77,0.06)]">
            <h2 className="text-title-lg text-ink">Talk to a human</h2>
            <p className="mt-1.5 text-caption text-muted">
              Order help, returns or product questions — we reply within one working day.
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href="tel:18001204499"
                className="flex items-center gap-2.5 rounded-[12px] border border-line bg-page-bg px-3.5 py-3 text-label-lg text-ink transition-colors hover:border-primary/45 hover:bg-soft"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="tabular-nums">1800-120-4499</span>
              </a>
              <a
                href="mailto:care@nukkad.in"
                className="flex items-center gap-2.5 rounded-[12px] border border-line bg-page-bg px-3.5 py-3 text-label-lg text-ink transition-colors hover:border-primary/45 hover:bg-soft"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                care@nukkad.in
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
