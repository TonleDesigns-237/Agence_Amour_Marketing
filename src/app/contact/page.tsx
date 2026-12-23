import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact - Agence Amour | International Dating Agency Cameroon",
  description:
    "Contact Agence Amour, the best international dating agency connecting Cameroon and Europe. We're here to help you find your perfect match.",
  keywords: [
    "Contact Agence Amour",
    "Dating agency Cameroon contact",
    "International dating agency",
    "Agence Amour Yaoundé",
  ],
  alternates: {
    canonical: "https://love-agency.com/contact",
  },
};

export default function ContactPage() {
  // ✅ FIX: Read the env var and pass it as a prop
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";

  return (
    <div className="bg-white dark:bg-black">
      {/* ===== HERO SECTION (Matches About/Services exactly) ===== */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] text-center py-16 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Tag Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-xs font-semibold uppercase tracking-wider mb-6">
            <span className="text-rose-500 dark:text-rose-400">✦</span>
            Get in Touch
            <span className="text-rose-500 dark:text-rose-400">✦</span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto mb-4">
            Contact <span className="text-brand-red">Agence Amour</span>
          </h1>

          <p className="text-gray-600 dark:text-white/80 text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Ready to start your journey? Reach out to our team and let us help
            you find true and lasting love across continents.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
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
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== CONTENT AREA ===== */}
      {/* Passes the hero background color to the form for a seamless transition */}
      <section className="py-20 px-6 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto">
          {/* ✅ FIX: Pass the apiUrl prop */}
          <ContactForm apiUrl={apiUrl || ""} />
        </div>
      </section>
    </div>
  );
}
