import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Heart,
  Plane,
  Users,
  FileCheck,
  Sparkles,
  Shield,
  Globe,
  Clock,
  Award,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services - Agence Amour | International Dating Agency Cameroon",
  description:
    "Discover our premium matchmaking services at Agence Amour, the best international dating agency connecting Cameroon and Europe.",
  keywords: [
    "Dating services Cameroon",
    "International matchmaking",
    "Agence Amour services",
    "Dating agency services",
    "Cameroon matchmaking services",
  ],
  alternates: {
    canonical: "https://love-agency.com/services",
  },
};

const services = [
  {
    icon: Users,
    name: "Profile Verification",
    description:
      "Every candidate undergoes a thorough verification process to ensure authenticity and serious intentions. We personally interview and validate each profile.",
    benefits: [
      "100% Verified Profiles",
      "Background Screening",
      "Intent Interview",
    ],
  },
  {
    icon: Heart,
    name: "Personal Matchmaking",
    description:
      "Our expert matchmakers personally select compatible partners based on your values, preferences, and life goals for meaningful connections.",
    benefits: [
      "Personalized Matching",
      "Compatibility Assessment",
      "Direct Introductions",
    ],
  },
  {
    icon: Globe,
    name: "International Connections",
    description:
      "Connect with verified singles across Europe and Africa through our exclusive international network and partner agencies.",
    benefits: [
      "Cross-Continental Matchmaking",
      "International Network",
      "Cultural Bridging",
    ],
  },
  {
    icon: Shield,
    name: "Secure Communication",
    description:
      "Your privacy and security are our priority. All communications are conducted through encrypted, secure channels.",
    benefits: [
      "Encrypted Messaging",
      "Verified Identities",
      "Confidential Service",
    ],
  },
  {
    icon: Plane,
    name: "Visa & Travel Support",
    description:
      "Comprehensive assistance with visa applications, travel arrangements, and consular processes for international meetings.",
    benefits: ["Visa Guidance", "Travel Coordination", "Legal Assistance"],
  },
  {
    icon: Sparkles,
    name: "Relationship Coaching",
    description:
      "Expert guidance and coaching to help you build a strong, lasting relationship across cultures and borders.",
    benefits: [
      "Cultural Coaching",
      "Communication Support",
      "Relationship Advice",
    ],
  },
];

const pricingTiers = [
  {
    name: "Start Package",
    price: "€149/mo",
    description:
      "Essential entry point into our international matchmaking network.",
    features: [
      "Unlimited Certified Letters",
      "Automated Translation",
      "Read Receipts",
      "5 Extra Photos",
    ],
    popular: false,
  },
  {
    name: "Gold Matchmaker",
    price: "€299/mo",
    description:
      "Our flagship program with live video exchanges and dedicated support.",
    features: [
      "All Start Features",
      "3 Video Calls/Month",
      "Professional Interpreter",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Club Exclusive Elite",
    price: "€599/mo",
    description:
      "The ultimate program with full travel logistics and in-person meetings.",
    features: [
      "All Gold Features",
      "Unlimited Video Calls",
      "Travel Planning",
      "In-Person Meetings",
      "Visa Assistance",
      "Satisfaction Guarantee",
    ],
    popular: false,
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] text-center py-16 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.08)_0%,transparent_60%)] dark:bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,27,43,0.2)_0%,transparent_60%)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-48 h-48 bg-rose-200/20 dark:bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-100/80 dark:bg-white/10 border border-rose-200 dark:border-white/20 rounded-full text-rose-700 dark:text-white/90 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="text-rose-500 dark:text-rose-400">✦</span>
            Our Services
            <span className="text-rose-500 dark:text-rose-400">✦</span>
          </div>

          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight max-w-3xl mx-auto mb-4">
            Premium <span className="text-brand-red">Matchmaking</span>
          </h1>

          <p className="text-gray-600 dark:text-white/80 text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Discover our comprehensive range of professional matchmaking
            services designed to help you find true and lasting love across
            continents.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="btn-preregister min-w-[160px] rounded-full"
            >
              <Link href="/signup">Register at Agency</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-[160px] rounded-full border-2 border-rose-300/70 dark:border-white/30 text-gray-700 dark:text-white/90 hover:bg-rose-50 dark:hover:bg-white/10 hover:text-gray-700 dark:hover:text-white hover:border-rose-400 dark:hover:border-white/50 transition-all"
            >
              <Link href="/contact">Free Request Consulting</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== SERVICES GRID ===== */}
      <section className="py-20 px-6 bg-white dark:bg-black border-t border-gray-100 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Offer
            </h2>
            <p className="text-gray-600 dark:text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
              Our comprehensive matchmaking services are designed to help you
              find genuine, lasting love across continents.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-gray-50 dark:bg-white/5 rounded-2xl p-6 border border-gray-100 dark:border-white/10 hover:border-rose-300 dark:hover:border-rose-500/30 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-4 group-hover:bg-rose-200 dark:group-hover:bg-rose-800/30 transition-colors">
                    <Icon className="h-7 w-7 text-brand-red" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 dark:text-white/60 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5">
                    {service.benefits.map((benefit, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-500 dark:text-white/40 flex items-center gap-2"
                      >
                        <span className="text-brand-red">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section className="py-20 px-6 bg-gradient-to-br from-amber-50 via-rose-50 to-pink-50 dark:from-[rgb(20,10,5)] dark:via-[rgb(30,10,15)] dark:to-[rgb(40,10,20)] border-t border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-amber-600 dark:text-brand-gold font-mono font-bold">
              Simple &amp; Transparent
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
              Consulting Fee
            </h2>
            <p className="text-gray-600 dark:text-white/60 text-base max-w-2xl mx-auto leading-relaxed">
              Start your journey with a one-time consultation fee. After that,
              every service is tailored to your unique needs.
            </p>
          </div>

          {/* Single Pricing Card */}
          <div className="max-w-md mx-auto">
            <div className="relative bg-white/80 dark:bg-[rgb(26,26,26)]/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-amber-500/50 dark:border-rose-500 shadow-xl shadow-amber-500/20 dark:shadow-rose-500/10 hover:-translate-y-1 transition-all duration-300 text-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 dark:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                Get Started
              </div>

              <div className="mb-6">
                <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Initial Consultation
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-amber-600 dark:text-brand-red">
                    20,000
                  </span>
                  <span className="text-xl font-bold text-amber-600 dark:text-brand-red">
                    {" "}
                    XAF
                  </span>
                </div>
                <p className="text-gray-500 dark:text-white/50 text-sm">
                  One-time fee for your first consultation
                </p>
              </div>

              <ul className="space-y-3 mb-8 text-left">
                <li className="text-sm text-gray-600 dark:text-white/70 flex items-start gap-3">
                  <span className="text-amber-500 dark:text-brand-red mt-0.5">
                    ✓
                  </span>
                  <span>
                    Professional consultation with our matchmaking experts
                  </span>
                </li>
                <li className="text-sm text-gray-600 dark:text-white/70 flex items-start gap-3">
                  <span className="text-amber-500 dark:text-brand-red mt-0.5">
                    ✓
                  </span>
                  <span>Profile assessment and compatibility analysis</span>
                </li>
                <li className="text-sm text-gray-600 dark:text-white/70 flex items-start gap-3">
                  <span className="text-amber-500 dark:text-brand-red mt-0.5">
                    ✓
                  </span>
                  <span>Clear roadmap for your matchmaking journey</span>
                </li>
              </ul>

              <Button asChild className="btn-preregister w-full">
                <Link href="/signup">Book Consultation</Link>
              </Button>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-white/10">
                <p className="text-xs text-gray-500 dark:text-white/40 leading-relaxed">
                  💡 After consultation, we create a{" "}
                  <strong>tailored package</strong> based on your specific
                  needs, preferences, and goals. Every client receives a
                  personalized service plan.
                </p>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-white/50">
            <span className="flex items-center gap-2">
              <span className="text-amber-500 dark:text-brand-red">✓</span> No
              Hidden Fees
            </span>
            <span className="flex items-center gap-2">
              <span className="text-amber-500 dark:text-brand-red">✓</span>{" "}
              Tailored Services
            </span>
            <span className="flex items-center gap-2">
              <span className="text-amber-500 dark:text-brand-red">✓</span>{" "}
              Secure &amp; Confidential
            </span>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-16 px-6 text-center bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold mb-4 text-gray-800 dark:text-white">
            Ready to Start Your Journey?
          </h2>
          <p className="text-gray-700 dark:text-rose-100 mb-8">
            Join Agence Amour today and let us help you find your perfect match.
          </p>
          <Button asChild className="btn-preregister rounded-full">
            <Link href="/signup">Get Started Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
