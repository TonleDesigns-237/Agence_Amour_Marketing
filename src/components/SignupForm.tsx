"use client";

import { useState, useEffect } from "react";
import {
  Upload,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Briefcase,
  Users,
  Ruler,
  Scale,
  BookOpen,
  FileText,
  CreditCard,
  Heart,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

// ✅ FIX: Define the props interface
interface SignupFormProps {
  apiUrl: string;
}

export default function SignupForm({ apiUrl }: SignupFormProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    dob: "",
    address: "",
    email: "",
    profession: "",
    matrimonialSituation: "",
    children: "0",
    height: "",
    weight: "",
    city: "",
    religion: "",
    personalSummary: "",
    salespersonCode: "",
  });

  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [bodyPhoto, setBodyPhoto] = useState<File | null>(null);
  const [cv, setCv] = useState<File | null>(null);
  const [paymentProof, setPaymentProof] = useState<File | null>(null);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Security / Recaptcha State
  const [isHuman, setIsHuman] = useState(false);
  const [mathAnswer, setMathAnswer] = useState("");

  // Dynamic Random Math Question
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);

  // Generate random numbers for the security check on component mount
  useEffect(() => {
    setNum1(Math.floor(Math.random() * 10) + 1); // Random 1-10
    setNum2(Math.floor(Math.random() * 10) + 1); // Random 1-10
  }, []);

  const update = (field: string, value: string) =>
    setForm({ ...form, [field]: value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    // Security Check
    if (!isHuman) {
      setErrorMsg("Please confirm you are not a robot.");
      setStatus("error");
      return;
    }
    // Check against the random dynamic numbers
    if (mathAnswer !== String(num1 + num2)) {
      setErrorMsg("Please correctly answer the security question.");
      setStatus("error");
      return;
    }

    // Document Check
    if (!form.salespersonCode.trim()) {
      setErrorMsg("Salesperson code is required.");
      setStatus("error");
      return;
    }
    if (!passportPhoto || !bodyPhoto || !cv || !paymentProof) {
      setErrorMsg(
        "Passport photo, Body photo, CV, and payment proof are required.",
      );
      setStatus("error");
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    formData.append("passportPhoto", passportPhoto);
    formData.append("bodyPhoto", bodyPhoto);
    formData.append("cv", cv);
    formData.append("paymentProof", paymentProof);

    try {
      // ✅ FIX: DO NOT set Content-Type manually for FormData (Causes 1-minute delay)
      const res = await fetch(`${apiUrl}/api/public/registrations`, {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setStatus("success");
        setForm({
          name: "",
          phone: "",
          dob: "",
          address: "",
          email: "",
          profession: "",
          matrimonialSituation: "",
          children: "0",
          height: "",
          weight: "",
          city: "",
          religion: "",
          personalSummary: "",
          salespersonCode: "",
        });
        setPassportPhoto(null);
        setBodyPhoto(null);
        setCv(null);
        setPaymentProof(null);
        setIsHuman(false);
        setMathAnswer("");
        // Generate new random numbers for the next visitor
        setNum1(Math.floor(Math.random() * 10) + 1);
        setNum2(Math.floor(Math.random() * 10) + 1);
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please verify the backend is running.");
      setStatus("error");
    }
  };

  return (
    <div className="bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-2xl p-6 md:p-10 shadow-xl">
      {/* ===== TOP STATUS ALERTS ===== */}
      {status === "success" && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl text-green-700 dark:text-green-300 text-sm flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5" />
          Registration submitted successfully! We will contact you shortly.
        </div>
      )}
      {status === "error" && errorMsg && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="block w-full space-y-10">
        {/* ============================================================== */}
        {/* SECTION 1: PERSONAL INFORMATION                                */}
        {/* ============================================================== */}
        <div>
          <h2 className="font-heading text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-[#d41b2b]" /> Personal Info
          </h2>
          <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-6 border border-gray-100 dark:border-white/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Full Name <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Nenonguene Marie-Louise"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Date of Birth <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => update("dob", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Whatsapp Number <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +237 650 000 000"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Current City <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Yaoundé, Douala"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Email Address <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="example@agency.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Profession <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Engineer, Teacher"
                  value={form.profession}
                  onChange={(e) => update("profession", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 2: AFFECTIVE PROFILE (NOT REQUIRED)                    */}
        {/* ============================================================== */}
        <div>
          <h2 className="font-heading text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Heart className="h-5 w-5 text-[#d41b2b]" /> Affective Profile
          </h2>
          <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-6 border border-gray-100 dark:border-white/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Matrimonial Situation{" "}
                  <span className="text-[#d41b2b]">*</span>
                </label>
                <select
                  value={form.matrimonialSituation}
                  onChange={(e) =>
                    update("matrimonialSituation", e.target.value)
                  }
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white"
                >
                  <option value="">Select status...</option>
                  <option value="single">Single</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Number of Children
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={form.children}
                  onChange={(e) => update("children", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Height (CM)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 170"
                  value={form.height}
                  onChange={(e) => update("height", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Weight (KG)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 70"
                  value={form.weight}
                  onChange={(e) => update("weight", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Religion
                </label>
                <select
                  value={form.religion}
                  onChange={(e) => update("religion", e.target.value)}
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white"
                >
                  <option value="">Select religion...</option>
                  <option value="christian">Christian</option>
                  <option value="muslim">Muslim</option>
                  <option value="other">Other</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Personal Summary
              </label>
              <textarea
                placeholder="I am a sincere, affectionate person looking for..."
                value={form.personalSummary}
                onChange={(e) => update("personalSummary", e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-2 outline-none text-sm transition text-gray-900 dark:text-white placeholder-gray-400 h-24 resize-none"
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 3: PERSONAL DOCUMENTS                                   */}
        {/* ============================================================== */}
        <div>
          <h2 className="font-heading text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Upload className="h-5 w-5 text-[#d41b2b]" /> Personal Documents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 dark:bg-white/5 border border-dashed border-gray-300 dark:border-white/20 rounded-xl p-6 flex flex-col items-center justify-center h-48 hover:border-[#d41b2b] transition">
              <User className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                Passport Photo <span className="text-[#d41b2b]">*</span>
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPassportPhoto(e.target.files?.[0] || null)}
                className="w-full text-xs text-center text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#d41b2b] file:text-white hover:file:bg-[#b0101e] cursor-pointer"
                required
              />
            </div>
            <div className="bg-gray-50 dark:bg-white/5 border border-dashed border-gray-300 dark:border-white/20 rounded-xl p-6 flex flex-col items-center justify-center h-48 hover:border-[#d41b2b] transition">
              <Users className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                Whole Body Photo <span className="text-[#d41b2b]">*</span>
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setBodyPhoto(e.target.files?.[0] || null)}
                className="w-full text-xs text-center text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#d41b2b] file:text-white hover:file:bg-[#b0101e] cursor-pointer"
                required
              />
            </div>
            <div className="bg-gray-50 dark:bg-white/5 border border-dashed border-gray-300 dark:border-white/20 rounded-xl p-6 flex flex-col items-center justify-center h-48 hover:border-[#d41b2b] transition md:col-span-2">
              <FileText className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">
                CV / Resume (PDF) <span className="text-[#d41b2b]">*</span>
              </p>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setCv(e.target.files?.[0] || null)}
                className="w-full text-xs text-center text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#d41b2b] file:text-white hover:file:bg-[#b0101e] cursor-pointer"
                required
              />
            </div>
          </div>

          {/* NOTE ABOUT PHYSICAL DOCUMENTS */}
          <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-300 text-xs leading-relaxed">
            <p className="font-semibold mb-1">⚠️ Important Notice for RDV:</p>
            <p>
              Please remember to bring the{" "}
              <strong>original physical copies</strong> of your Passport, ID,
              and CV when you come for your in-person RDV date. The uploaded
              digital copies are for initial profiling only.
            </p>
            <p>
              Please use only valid <strong>email adresses</strong> in the form.
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 4: ENROLLMENT FEES                                      */}
        {/* ============================================================== */}
        <div>
          <h2 className="font-heading text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#d41b2b]" /> Enrollment Fees
          </h2>
          <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-6 border border-gray-100 dark:border-white/10 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center border-b border-gray-200 dark:border-white/10 pb-4">
              <div>
                <p className="text-sm font-bold text-gray-800 dark:text-white">
                  First enrollment payment
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  One-time registration fee to process your profile.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold text-[#d41b2b]">
                  20,000 XAF
                </span>
                <button
                  type="button"
                  className="bg-[#d41b2b] hover:bg-[#b0101e] text-white text-xs font-bold py-2 px-4 rounded-lg transition"
                >
                  PAY NOW
                </button>
              </div>
            </div>
            <div className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Salesperson Code <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="text"
                  value={form.salespersonCode}
                  onChange={(e) => update("salespersonCode", e.target.value.toUpperCase())}
                  placeholder="AMOR-XXXXXXXX"
                  className="w-full bg-white dark:bg-black/40 border border-gray-300 dark:border-white/20 rounded-xl px-4 py-3 text-sm uppercase outline-none focus:border-[#d41b2b] text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Payment Proof (image or PDF) <span className="text-[#d41b2b]">*</span>
                </label>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  onChange={(e) => setPaymentProof(e.target.files?.[0] || null)}
                  className="w-full text-xs text-gray-500 file:mr-2 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#d41b2b] file:text-white hover:file:bg-[#b0101e] cursor-pointer"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 5: SECURITY CHECKS                                     */}
        {/* ============================================================== */}
        <div className="space-y-4 bg-gray-50 dark:bg-white/5 rounded-xl p-6 border border-gray-100 dark:border-white/10">
          {/* Re-captcha Check */}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isHuman}
              onChange={(e) => setIsHuman(e.target.checked)}
              className="h-4 w-4 text-[#d41b2b] focus:ring-[#d41b2b] rounded border-gray-300 dark:border-white/20"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#d41b2b]" />I am not a robot{" "}
              <span className="text-[#d41b2b]">*</span>
            </span>
          </label>

          {/* Security Math Question - Random numbers generated via useEffect */}
          <div className="pt-2 border-t border-gray-200 dark:border-white/10">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Security Question <span className="text-[#d41b2b]">*</span>
            </label>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                What is {num1} + {num2} ?
              </span>
              <input
                type="text"
                value={mathAnswer}
                onChange={(e) => setMathAnswer(e.target.value)}
                className="w-20 bg-transparent border-b border-gray-300 dark:border-white/20 focus:border-[#d41b2b] py-1 outline-none text-sm transition text-gray-900 dark:text-white text-center"
                placeholder="?"
                required
              />
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SUBMIT BUTTON                                                   */}
        {/* ============================================================== */}
        <div className="pt-4 border-t border-gray-200 dark:border-white/10">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full btn-preregister rounded-xl py-4 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg flex items-center justify-center gap-2"
          >
            {status === "submitting" ? (
              <span className="flex items-center gap-2">Processing...</span>
            ) : (
              <span className="flex items-center gap-2">
                Submit Pre-Enrollment Request
              </span>
            )}
          </button>
          <p className="text-[10px] text-center text-gray-400 mt-4">
            By submitting, you agree to our privacy policy and terms of service.
          </p>
        </div>
      </form>
    </div>
  );
}
