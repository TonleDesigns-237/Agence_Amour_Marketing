import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Agence Amour - Best International Dating Agency Cameroon & Europe",
  description:
    "Agence Amour is the best international dating agency connecting Cameroon and Europe.",
};

const reasons = [
  {
    number: "01",
    title: "Verified Global Singles",
    description:
      "We support authentic connections between African and European singles of all genders, verifying respect, life projects, and moral intent.",
  },
  {
    number: "02",
    title: "Visa & Language Coaching",
    description:
      "We provide language learning advice, video-meet assistance, and essential preparation for consular visas and marital paperwork.",
  },
  {
    number: "03",
    title: "Privacy & Confidentiality",
    description:
      "Private telephone numbers, messaging coordinates, and addresses are secured unless both parties mutually decide to reveal them.",
  },
  {
    number: "04",
    title: "Success-Oriented Marriage",
    description:
      "No virtual simulations, chatbot schemes, or pay-per-minute screens. We are dedicated to realistic and highly professional marital outcomes.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] text-center py-20 px-6">
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Official Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-xs font-semibold uppercase tracking-wider mb-8">
            <span className="text-rose-500 dark:text-rose-900">✦</span>
            OFFICIAL INFORMATION - CAMEROON
            <span className="text-rose-500 dark:text-rose-900">✦</span>
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight max-w-4xl mx-auto mb-6">
            We are the bridge of love between Africa and Europe
          </h1>

          <p className="text-gray-600 font-semibold dark:text-white/80 text-md max-w-2xl mx-auto mb-8 leading-relaxed">
            Your premium, verified matchmaking platform. Agence Amour is the
            exclusive partner of 'Agenzia Amore' in Cameroon. This site is the
            official pre-registration portal for secure matchmaking and
            contacts.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="btn-preregister min-w-50 rounded-full"
            >
              <Link href="/signup">Register at Agency</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-50 rounded-full border-2 border-rose-300/70 dark:border-white/30 text-gray-700 dark:text-white/90 hover:bg-rose-50 dark:hover:bg-white/10 hover:text-gray-700 dark:hover:text-white hover:border-rose-400 dark:hover:border-white/50 transition-all"
            >
              <Link href="/contact">Free Request Consulting</Link>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-gray-600 dark:text-white/70">
            <span className="flex items-center gap-2">
              <span className="text-rose-500 dark:text-rose-400 font-bold">
                ✓
              </span>
              100% Verified Members
            </span>
            <span className="flex items-center gap-2">
              <span className="text-rose-500 dark:text-rose-400 font-bold">
                ✓
              </span>
              Real Face-to-Face Dates
            </span>
            <span className="flex items-center gap-2">
              <span className="text-rose-500 dark:text-rose-400 font-bold">
                ✓
              </span>
              Personal Matchmakers
            </span>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-white py-16 px-6 border-t border-gray-100 dark:bg-black">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-rose-600 dark:text-brand-gold font-mono font-bold">
              TRUST &amp; SECURITY
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
              Why Choose Agence Amour?
            </h2>
            <p className="text-gray-600 dark:text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
              We are the exclusive official representative in Cameroon and the
              official pre-registration portal of the international network of
              Agenzia Amore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.number}
                className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-8 text-center hover:border-rose-300 dark:hover:border-brand-gold/30 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-xs font-bold text-rose-600 dark:text-brand-gold uppercase tracking-widest font-mono block mb-3">
                  {reason.number} // MATCHMAKER APPROVED
                </span>
                <h3 className="font-heading text-lg font-bold text-gray-800 dark:text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 dark:text-white/70 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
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
