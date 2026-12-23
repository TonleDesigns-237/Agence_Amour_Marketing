import type { Metadata } from "next";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Pre-Register - Agence Amour | International Dating Agency Cameroon",
  description:
    "Pre-register with Agence Amour, the best international dating agency connecting Cameroon and Europe. Start your journey to find love today.",
  keywords: [
    "Pre-register dating agency",
    "Sign up Cameroon dating",
    "International dating registration",
    "Agence Amour registration",
  ],
  alternates: {
    canonical: "https://love-agency.com/signup",
  },
  robots: {
    index: false, // Don't index signup page
    follow: true,
  },
};

export default function SignupPage() {
  // ✅ FIX: Read the env var in the Server Component and pass it as a prop
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://api.love-agency.com";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* ===== HERO SECTION MATCHING DESIGN ===== */}
      <section className="relative w-full bg-[linear-gradient(135deg,rgb(255,235,235)_0%,rgb(255,215,220)_40%,rgb(255,190,200)_100%)] dark:bg-[linear-gradient(135deg,rgb(26,10,10)_0%,rgb(45,10,10)_40%,rgb(212,27,43)_100%)] py-16 px-6 text-center border-b border-gray-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Agence Amour <span className="text-[#d41b2b]">Pre-Enrollment</span>{" "}
            Gateway
          </h1>
          <p className="text-gray-600 dark:text-white/70 text-sm max-w-2xl mx-auto leading-relaxed">
            Secure your spot in our exclusive matchmaking network. Fill out the
            form below to begin your journey.
          </p>
        </div>
      </section>

      {/* ===== FORM RENDER AREA ===== */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* ✅ FIX: Pass the apiUrl prop */}
          <SignupForm apiUrl={apiUrl || ""} />
        </div>
      </section>
    </div>
  );
}
