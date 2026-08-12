"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Sun, Moon, Heart, ChevronDown, Globe } from "lucide-react";
import { useTheme } from "next-themes";

const languages = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "it", label: "IT" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200/50 dark:border-white/10 lg:px-20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start gap-0 group">
            <h1 className="font-heading font-bold text-xl leading-tight flex items-center gap-1.5">
              <Heart className="h-5 w-5 text-brand-red" />
              <span className="text-brand-red">Agence</span>
              <span className="text-foreground">Amour</span>
            </h1>
            <p className="text-[10px] mt-1 text-muted-foreground dark:text-brand-gold font-sans tracking-wider uppercase">
              Yaoundé • Representative of Agenzia Amore
            </p>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-heading font-bold uppercase tracking-wider transition-colors ${
                  isActive(link.href)
                    ? "text-brand-red"
                    : "text-foreground/70 hover:text-brand-red"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Language Switcher - Desktop */}
            <div className="hidden sm:block relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-foreground/60 hover:text-brand-red transition-colors uppercase rounded-md hover:bg-muted/50"
              >
                <span>EN</span>
                <ChevronDown className="h-3 w-3" />
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-1 w-16 bg-background border border-border rounded-md shadow-lg overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLangDropdownOpen(false)}
                      className="w-full px-3 py-1.5 text-xs font-medium text-foreground/60 hover:text-brand-red hover:bg-muted/50 transition-colors uppercase text-left"
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-200 dark:bg-white/10 hover:bg-gray-300 dark:hover:bg-white/20 text-foreground/60 hover:text-brand-red transition-colors"
              aria-label="Toggle theme"
            >
              {!mounted ? (
                <Moon className="h-4 w-4" />
              ) : resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Pre-Register Button */}
            <Button asChild className="hidden sm:inline-flex btn-preregister">
              <Link href="/signup">Pre-Register Now</Link>
            </Button>

            {/* Language Switcher - Mobile (before hamburger) */}
            <div className="md:hidden relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-foreground/60 hover:text-brand-red transition-colors uppercase rounded-md hover:bg-muted/50"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden xs:inline">EN</span>
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-1 w-16 bg-background border border-border rounded-md shadow-lg overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLangDropdownOpen(false)}
                      className="w-full px-3 py-1.5 text-xs font-medium text-foreground/60 hover:text-brand-red hover:bg-muted/50 transition-colors uppercase text-left"
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground/60 hover:text-brand-red transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* ===== MOBILE MENU ===== */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-white/15">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-heading font-bold uppercase tracking-wider text-foreground/70 hover:text-brand-red transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Pre-Register Button - Mobile */}
              <Button asChild className="w-full btn-preregister">
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  Pre-Register Now
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
