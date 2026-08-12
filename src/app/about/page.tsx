import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaFacebook, FaInstagram, FaTelegram, FaTiktok } from "react-icons/fa";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us - Agence Amour | International Dating Agency Cameroon",
  description:
    "Learn about Agence Amour, the best international dating agency connecting Cameroon and Europe. We are the exclusive representative of Agenzia Amore in Cameroon.",
  keywords: [
    "About Agence Amour",
    "About International dating agency Cameroon",
    "About Dating agency Cameroon",
    "About Agence Amour Cameroon",
    "matchmaking agency",
  ],
  alternates: {
    canonical: "https://love-agency.com/about",
  },
};

const founderSocials = [
  {
    href: "https://facebook.com",
    label: "Facebook",
    icon: FaFacebook,
    color: "#1877F2",
  },
  {
    href: "https://instagram.com",
    label: "Instagram",
    icon: FaInstagram,
    color: "#E4405F",
  },
  {
    href: "https://t.me",
    label: "Telegram",
    icon: FaTelegram,
    color: "#26A5E4",
  },
  {
    href: "https://tiktok.com",
    label: "TikTok",
    icon: FaTiktok,
    color: "#000000",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* ===== HERO SECTION (Smaller) ===== */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] text-center py-12 px-6">
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Small Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="text-rose-500 dark:text-rose-400">✦</span>
            About Us
            <span className="text-rose-500 dark:text-rose-400">✦</span>
          </div>

          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto mb-4">
            About <span className="text-brand-red">Agence Amour</span>
          </h1>

          <p className="text-gray-600 dark:text-white/80 text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Your premium, verified matchmaking platform. Agence Amour is the
            exclusive partner of 'Agenzia Amore' in Cameroon. This site is the
            official pre-registration portal for secure matchmaking and
            contacts.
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
              <Link href="/contact">Free Request Consulting</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== FOUNDER SECTION ===== */}
      <section className="py-16 px-6 bg-white dark:bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            {/* Founder Photo - Add your image here */}
            <div className="shrink-0">
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-rose-200 dark:border-rose-800/50 shadow-xl">
                <Image
                  src="/images/mirko.webp"
                  alt="Mirko Bonamici - Founder of Agence Amour"
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                  loading="eager"
                  priority
                />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Mirko Bonamici
              </h2>
              <p className="text-brand-red font-medium mb-4">
                Co-Founder and Representative
              </p>
              <p className="text-gray-600 dark:text-white/70 text-sm leading-relaxed mb-4">
                A passionate Italian entrepreneur dedicated to helping people in
                Cameroon find meaningful, lasting relationships. With years of
                experience in matchmaking, our founder created Love Agency to
                bring a professional, trustworthy approach to dating. Married to
                a Cameroonian lady and father of three kids, he financed and
                opened this dating agency in order to connect people from his
                homeland to his new land.
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                {founderSocials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-[#1877F2] dark:hover:bg-[#1877F2] transition-all duration-300 text-gray-600 dark:text-gray-300 hover:text-white hover:scale-110"
                      aria-label={item.label}
                      style={{
                        backgroundColor:
                          item.label === "Facebook"
                            ? "#1877F2"
                            : item.label === "Instagram"
                              ? "#E4405F"
                              : item.label === "Telegram"
                                ? "#26A5E4"
                                : "#000000",
                        color: "white",
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR STORY SECTION ===== */}
      <section className="py-16 px-6 bg-gray-50 dark:bg-[rgb(20,20,20)] border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
            Our Story
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-white/70 text-sm leading-relaxed">
            <p>
              Love Agency was founded with a simple mission: to help serious
              individuals in Cameroon find genuine, lasting love through
              professional matchmaking.
            </p>
            <p>
              We believe everyone deserves a chance at love. Our team works
              personally with each client to understand their values,
              preferences, and relationship goals, then carefully arranges
              introductions with compatible matches.
            </p>
            <p>
              As the exclusive representative of Agenzia Amore in Cameroon, we
              bring international standards of professionalism and discretion to
              the matchmaking process. Our commitment to authenticity and
              transparency has helped countless couples find their perfect
              match.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
