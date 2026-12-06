import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { FaFacebook, FaInstagram, FaTelegram, FaTiktok } from "react-icons/fa";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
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

export function Footer() {
  return (
    <footer className="bg-background border-t border-gray-200 dark:border-white/15 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-30 py-8">
        {/* ===== Main Footer Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="h-5 w-5 text-brand-red" />
              <h3 className="text-xl font-heading font-bold">
                <span className="text-brand-red">Agence</span>
                <span className="text-foreground"> Amour</span>
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Exclusive official representative in Cameroon of Agenzia Amore.
              The official pre-registration portal for secure Africa-Europe
              matchmaking.
            </p>
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-base">📍</span>
                <span>Yaoundé, Cameroon</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base">📞</span>
                <span>+237 688 88 68 16</span>
                <br />
                <span>+237 670 02 18 12</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">✉</span>
                <span>contact@love-agency.com</span>
              </div>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-brand-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Follow Us */}
          <div className="lg:col-span-3">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {socialLinks.map((item) => {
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
            <p className="text-sm text-muted-foreground mt-3">
              Follow us for updates and success stories.
            </p>
          </div>

          {/* Column 4 - Get Started */}
          <div className="lg:col-span-2">
            <h4 className="font-heading font-semibold text-base mb-3 text-foreground">
              Get Started
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Ready to find your perfect match?
            </p>
            <Button asChild className="btn-preregister">
              <Link href="/signup">Pre-Register Now</Link>
            </Button>
          </div>
        </div>

        {/* ===== Bottom Bar ===== */}
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-white/15 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Agence Amour. All rights reserved.
            <span className="hidden sm:inline mx-1.5">|</span>
            <span className="block sm:inline text-xs text-muted-foreground/70">
              Exclusive official pre-registration representative in Cameroon for
              Agenzia Amore
            </span>
          </p>
          <p className="text-[10px] text-muted-foreground/50 mt-1 font-mono tracking-wider">
            NOI CREIAMO L&apos;INNAMORAMENTO // MILANO &amp; YAOUNDÉ
          </p>
        </div>
      </div>
    </footer>
  );
}
