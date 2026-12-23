import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface MediaItem {
  url: string;
  type: "image" | "video";
}

interface Article {
  _id: string;
  title: string;
  slug: string;
  body: string;
  summary: string;
  thumbnail: string;
  media: MediaItem[];
  metaTitle: string;
  metaDescription: string;
  status: "draft" | "published" | "archived";
  category: string;
  tags: string[];
  createdAt: string;
  author?: {
    username: string;
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";

  try {
    const res = await fetch(`${apiBaseUrl}/api/public/articles/slug/${slug}`, {
      cache: "no-store",
    });

    if (!res.ok) return {};

    const article: Article = await res.json();
    return {
      title: article.metaTitle || `${article.title} | Agence Amour`,
      description:
        article.metaDescription ||
        article.summary ||
        "Read the latest from Agence Amour",
      alternates: {
        canonical: `https://love-agency.com/blog/${article.slug}`,
      },
    };
  } catch (err) {
    console.error("Metadata generation error:", err);
    return {};
  }
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";

  let article: Article | null = null;
  let connectionError = false;

  try {
    const res = await fetch(`${apiBaseUrl}/api/public/articles/slug/${slug}`, {
      cache: "no-store",
    });

    if (res.status === 404) {
      return notFound(); // Triggers the standard Next.js 404 screen
    }

    if (res.ok) {
      article = await res.json();
    } else {
      connectionError = true;
    }
  } catch (err) {
    console.error("Fetch error on detail page:", err);
    connectionError = true;
  }

  if (connectionError || !article) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
          Connection Error
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Unable to load the article details. Please verify your Express API is
          running on Port 4000.
        </p>
        <Link
          href="/blog"
          className="btn-preregister px-6 py-2.5 rounded-lg font-medium text-sm transition bg-[#d41b2b] hover:bg-[#b0101e] text-white"
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(article.createdAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Article Header Section */}
      <section className="relative w-full bg-gradient-hero dark:bg-gradient-hero-dark py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <span>←</span> Back to Blog
            </Link>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-md">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-4 text-white/80 text-sm">
            <span>{formattedDate}</span>
            <span className="text-white/30">•</span>
            <span>By {article.author?.username || "Agence Amour"}</span>
            {article.category && (
              <>
                <span className="text-white/30">•</span>
                <span className="px-2.5 py-0.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs uppercase tracking-wider font-semibold">
                  {article.category}
                </span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-4xl mx-auto px-8 md:px-20 py-12">
        {/* Optional Primary Thumbnail Image */}
        {article.thumbnail && (
          <div className="relative w-full h-72 sm:h-96 mb-10 rounded-xl overflow-hidden shadow-lg">
            <Image
              src={`${apiBaseUrl}${article.thumbnail}`}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Render Rich Text Content */}
        <div
          className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-[#d41b2b] hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: article.body }}
        />

        {/* Render Additional Custom WebP / WebM Medias */}
        {article.media && article.media.length > 0 && (
          <div className="mt-12 border-t border-gray-200 dark:border-white/10 pt-12">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 font-heading">
              Attached Media Files
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {article.media.map((item, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm"
                >
                  {item.type === "video" ? (
                    <video
                      src={`${apiBaseUrl}${item.url}`}
                      controls
                      className="w-full h-auto"
                    />
                  ) : (
                    <div className="relative aspect-video bg-gray-200 dark:bg-gray-800">
                      <Image
                        src={`${apiBaseUrl}${item.url}`}
                        alt="Attached media"
                        fill
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
