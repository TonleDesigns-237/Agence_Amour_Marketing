import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

// ✅ Forces the page to be dynamically rendered on every request (no build-time caching)
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog - Agence Amour | International Dating Agency Cameroon",
  description:
    "Read the latest articles about international dating, matchmaking tips, and success stories from Agence Amour, the best dating agency connecting Cameroon and Europe.",
  alternates: {
    canonical: "https://love-agency.com/blog",
  },
};

interface Article {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  summary: string;
  createdAt: string;
  author?: { username: string };
}

export default async function BlogPage() {
  let articles: Article[] = [];
  let errorOccurred = false;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";

  try {
    if (!apiUrl) {
      throw new Error("NEXT_PUBLIC_API_URL is not set!");
    }

    // ✅ Added AbortSignal.timeout(5000) so this doesn't hang forever if Render is sleeping
    const res = await fetch(`${apiUrl}/api/public/articles?t=${Date.now()}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      articles = await res.json();
    } else {
      errorOccurred = true;
    }
  } catch (err) {
    console.error("Failed to fetch public articles:", err);
    errorOccurred = true;
  }

  return (
    <div className="bg-white dark:bg-black">
      {/* ===== PERFECT REPLICA HERO ===== */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] text-center py-16 px-6">
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Tag Pill - Exact match to About/Services */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="text-rose-500 dark:text-rose-400">✦</span>
            Our Blog
            <span className="text-rose-500 dark:text-rose-400">✦</span>
          </div>

          {/* Main Title - Exact styling from Services */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto mb-4">
            Agence <span className="text-brand-red">Amour</span> Blog
          </h1>

          {/* Subtitle - Exact sizing and contrast from Services */}
          <p className="text-gray-600 dark:text-white/80 text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Discover matchmaking tips, relationship guidance, and international
            dating advice
          </p>

          {/* Buttons - Exact styling from Home/Services */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Button
              asChild
              size="lg"
              className="btn-preregister min-w-40 rounded-full"
            >
              <Link href="/signup">Register at Agency</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-40 rounded-full border-2 border-rose-300/70 dark:border-white/30 text-gray-700 dark:text-white/90 hover:bg-rose-50 dark:hover:bg-white/10 hover:text-gray-700 dark:hover:text-white hover:border-rose-400 dark:hover:border-white/50 transition-all"
            >
              <Link href="/contact">Free Request Consulting</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== BLOG GRID ===== */}
      <section className="py-20 px-6 bg-white dark:bg-black border-t border-gray-100 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          {errorOccurred ? (
            <div className="text-center py-20 text-red-600 dark:text-red-400">
              <p className="text-xl font-semibold mb-2">Connection Error</p>
              <p>
                Unable to retrieve blog posts. Please verify that your Express
                API server is active on Port 4000.
              </p>
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20 text-gray-700 dark:text-gray-400">
              <p className="text-xl font-semibold mb-2">No articles yet</p>
              <p className="text-gray-500 dark:text-gray-500">
                No articles published yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <Link
                  key={article._id}
                  href={`/blog/${article.slug}`}
                  className="group bg-gray-50 dark:bg-white/5 rounded-2xl p-6 border border-gray-100 dark:border-white/10 hover:border-rose-300 dark:hover:border-rose-500/30 hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
                >
                  {/* Thumbnail */}
                  {article.thumbnail && (
                    <div className="relative w-full h-48 -mt-6 -mx-6 mb-4 overflow-hidden rounded-t-2xl bg-gray-200 dark:bg-gray-800 shrink-0">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com"}${article.thumbnail}`}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Text Content */}
                  <div className="flex-1">
                    <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-red transition-colors line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="text-sm text-gray-500 dark:text-white/40 mb-3">
                      {new Date(article.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>

                    <p className="text-gray-600 dark:text-white/60 text-sm leading-relaxed line-clamp-3">
                      {article.summary || "No description provided."}
                    </p>
                  </div>

                  <span className="inline-flex items-center text-brand-red font-medium text-sm hover:underline mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                    Read More{" "}
                    <span className="ml-1 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 px-6 text-center bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-4xl font-bold mb-4 text-gray-800 dark:text-white">
            BRIDGING HEARTS ACROSS TWO CONTINENTS
          </h2>
          <p className="text-gray-700 dark:text-rose-100 mb-8">
            Join Love Agency today and let us help you find your perfect match.
          </p>
          <Button
            asChild
            size="lg"
            className="btn-preregister hover:bg-gray-100 transition-all"
          >
            <Link href="/signup">Pre-register Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
