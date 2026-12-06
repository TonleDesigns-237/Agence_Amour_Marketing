"use client";

import { useState } from "react";
import { Heart, Send, Phone, Mail, User, FileText } from "lucide-react";

interface ContactFormProps {
  apiUrl: string;
}

export default function ContactForm({ apiUrl }: ContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    title: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      // ✅ UPDATED: Uses the passed prop instead of hardcoded localhost
      const res = await fetch(`${apiUrl}/api/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", title: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setStatus("error");
    }
  };

  const update = (field: string, value: string) =>
    setForm({ ...form, [field]: value });

  return (
    /* ===== ADDED PADDING HERE ===== */
    <div className="max-w-7xl mx-auto px-8 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Left Column: Brand details & Context */}
      <div className="flex flex-col justify-center space-y-6">
        <h1 className="font-heading font-bold text-3xl md:text-4xl leading-tight flex items-center gap-1.5">
          <Heart className="h-8 w-8 md:h-10 md:w-10 text-brand-red" />
          <span className="text-brand-red">Agence</span>
          <span className="text-foreground">Amour</span>
        </h1>

        <h2 className="font-heading text-3xl font-bold text-gray-800 dark:text-white leading-tight">
          Let's Begin Your Matchmaking Journey
        </h2>

        <p className="text-gray-600 dark:text-white/70 text-sm leading-relaxed">
          Ready to find your lifelong partner connecting Cameroon and Europe?
          Fill in our confidential discovery inquiry form, and our specialized
          matchmakers will review your consultation request within 24 hours.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-white/70">
            <Mail className="h-4 w-4 text-[#d41b2b]" />
            <span>contact@love-agency.com</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-white/70">
            <Phone className="h-4 w-4 text-[#d41b2b]" />
            <span>Yaoundé, Cameroon</span>
          </div>
        </div>
      </div>

      {/* Right Column: Premium Unified Form */}
      <div className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl p-8 shadow-sm">
        <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-6">
          Confidential Inquiry
        </h3>

        {status === "success" && (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 text-sm">
            Inquiry submitted successfully! A confirmation receipt has been sent
            to your email.
          </div>
        )}
        {status === "error" && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
            Something went wrong. Please check your data or verify the backend
            is active.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-white/30" />
            <input
              type="text"
              placeholder="Your Full Name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] pl-10 pr-4 py-3 rounded-xl outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition"
              required
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-white/30" />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] pl-10 pr-4 py-3 rounded-xl outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition"
              required
            />
          </div>

          {/* Phone Input */}
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-white/30" />
            <input
              type="tel"
              placeholder="Whatsapp or Telegram Number"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] pl-10 pr-4 py-3 rounded-xl outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition"
              required
            />
          </div>

          {/* Title Input */}
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-white/30" />
            <input
              type="text"
              placeholder="Subject / Title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] pl-10 pr-4 py-3 rounded-xl outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition"
              required
            />
          </div>

          {/* Message Textarea */}
          <div>
            <textarea
              placeholder="Your Message..."
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="w-full bg-gray-50 dark:bg-black/40 border border-gray-200 dark:border-white/10 focus:border-[#d41b2b] p-4 rounded-xl h-32 outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-white/30 transition resize-none"
              required
            />
          </div>

          {/* Submit Trigger */}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full btn-preregister rounded-xl py-3.5 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2 shadow-md"
          >
            <Send className="h-4 w-4" />
            {status === "submitting" ? "Sending Inquiry..." : "Dispatch Query"}
          </button>
        </form>
      </div>
    </div>
  );
}
