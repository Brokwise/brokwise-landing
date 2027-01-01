import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export default function LegalDocumentPage({
  title,
  slug,
  markdownFile,
}: {
  title: string;
  slug: string;
  markdownFile: string;
}) {
  const filePath = path.join(process.cwd(), "public", "legal", markdownFile);
  let content = "";
  try {
    content = fs.readFileSync(filePath, "utf8");
  } catch {
    content = "";
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/${slug}` },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Navy band so the fixed v2 navbar sits on the same dark ground as
          every other page, and the title clears it. */}
      <header className="bg-v2-navy pb-10 pt-28 md:pb-12 md:pt-32">
        <div className="mx-auto max-w-4xl px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white/60 transition-colors hover:text-v2-gold"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            {title}
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        <article className="legal-content">
          <ReactMarkdown
            components={{
              // The page header above already shows the document title.
              h1: () => null,
              h2: ({ children }) => (
                <h2 className="mb-4 mt-8 border-b border-slate-200 pb-3 text-2xl font-bold text-slate-900">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mb-3 mt-6 text-lg font-semibold text-slate-800">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="mb-4 text-justify leading-relaxed text-slate-600">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="mb-4 list-outside list-disc space-y-2 pl-6 text-slate-600">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="mb-4 list-outside list-decimal space-y-2 pl-6 text-slate-600">
                  {children}
                </ol>
              ),
              li: ({ children }) => (
                <li className="text-justify leading-relaxed text-slate-600 [&>p]:m-0 [&>p]:inline">
                  {children}
                </li>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-slate-800">{children}</strong>
              ),
              hr: () => <hr className="my-8 border-slate-200" />,
              a: ({ children, href }) => (
                <a href={href} className="text-teal-600 hover:underline">
                  {children}
                </a>
              ),
              em: ({ children }) => <em className="text-sm text-slate-500">{children}</em>,
            }}
          >
            {content}
          </ReactMarkdown>
        </article>
      </main>
    </div>
  );
}
