import React, { useState } from "react";
import { 
  Sparkles, Clipboard, Check, RefreshCw, Send, 
  HelpCircle, ChevronRight, Bookmark, ArrowRight, FileText 
} from "lucide-react";
import { CoverLetterDetails, SubscriptionState } from "../types";
import PremiumGate from "./PremiumGate";

interface CoverLetterGeneratorProps {
  subscription: SubscriptionState;
  onIncrementScan: () => void;
  onShowPaymentModal: (plan?: "credits" | "pro") => void;
}

export default function CoverLetterGenerator({ 
  subscription, 
  onIncrementScan, 
  onShowPaymentModal 
}: CoverLetterGeneratorProps) {
  const [formData, setFormData] = useState<CoverLetterDetails>({
    candidateName: "Rohit Kumar Sinhh",
    currentTitle: "Senior Frontend Specialist",
    email: "rohitkumarsinhh.rks@gmail.com",
    phone: "555-0192",
    companyName: "InnovateTech Solutions",
    jobTitle: "Senior React Engineer",
    resumeSummary: "4+ years of hands-on experience building complex interactive web applications, component token designs, and bundle size performance tuning.",
    additionalNotes: "This company recently raised Series B funding and focuses deeply on high-quality accessibility. Highlight my commitment to touch target specifications and semantic layout rendering."
  });

  const [isLoading, setIsLoading] = useState(false);
  const [letter, setLetter] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const isProOrHasCredits = subscription.tier === "pro" || (subscription.tier === "credits" && subscription.remainingCredits > 0);

  const handleInputChange = (field: keyof CoverLetterDetails, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.candidateName || !formData.companyName || !formData.jobTitle) {
      setError("Please fill out candidate name, company name, and job title.");
      return;
    }

    if (!isProOrHasCredits) {
      onShowPaymentModal();
      return;
    }

    setIsLoading(true);
    setError("");
    setLetter("");

    try {
      const response = await fetch("/api/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to generate cover letter. Try again.");
      }

      const data = await response.json();
      setLetter(data.coverLetter);
      onIncrementScan(); // Logs usage correctly
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!letter) return;
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetGenerator = () => {
    setLetter("");
    setError("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Info */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-emerald-500" /> AI Cover Letter Generator
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Compose highly tailored, highly converting cover letters that directly bridge your professional background with specific recruiter specifications.
        </p>
      </div>

      {!isProOrHasCredits && (
        <div className="mb-8">
          <PremiumGate 
            onUpgrade={onShowPaymentModal}
            title="Premium Feature Access Required"
            description="Generating targeted cover letters requires dynamic career modeling. Upgrade to Pro or buy a Credit Bundle to generate unlimited high-converting letters."
          />
        </div>
      )}

      {isProOrHasCredits && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left panel form */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider pb-2 border-b border-slate-100 dark:border-slate-850 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Personalize Letter Info
            </h3>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Candidate Name</label>
                <input
                  type="text"
                  value={formData.candidateName}
                  onChange={(e) => handleInputChange("candidateName", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current / Target Role</label>
                <input
                  type="text"
                  value={formData.currentTitle}
                  onChange={(e) => handleInputChange("currentTitle", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contact Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Company</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    placeholder="e.g. Stripe"
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Role</label>
                  <input
                    type="text"
                    value={formData.jobTitle}
                    placeholder="e.g. Senior Architect"
                    onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Experience highlights & skills summary</label>
                <textarea
                  value={formData.resumeSummary}
                  onChange={(e) => handleInputChange("resumeSummary", e.target.value)}
                  placeholder="Paste a summary of your key skills or accomplishments..."
                  className="w-full h-24 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Additional notes (e.g. details of company culture)</label>
                <textarea
                  value={formData.additionalNotes}
                  onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                  placeholder="Mention anything specific to highlight (e.g. raised Series B, focus on user interface or robust performance tuning)..."
                  className="w-full h-24 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition resize-none"
                />
              </div>

              {error && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 rounded-xl text-xs text-rose-500 font-medium">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 text-white font-semibold rounded-xl text-xs transition shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing target requirements...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-white" />
                    <span>Generate Tailored Cover Letter</span>
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right panel live preview */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[500px]">
              <div>
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-4 mb-4">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-slate-400" /> Custom Generation Output
                  </span>
                  
                  {letter && (
                    <div className="flex gap-2">
                      <button
                        onClick={copyToClipboard}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 text-xs transition"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-500 font-semibold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Clipboard className="w-3.5 h-3.5" />
                            <span>Copy to Clipboard</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={resetGenerator}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 text-xs transition"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {isLoading && (
                  <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <div className="absolute inset-0 border-4 border-emerald-500/10 rounded-full" />
                      <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                      <Sparkles className="w-6 h-6 text-emerald-500 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Writing tailored copywriting...</p>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">Gemini is synthesizing target company culture with your resume achievements for maximum interview conversion.</p>
                    </div>
                  </div>
                )}

                {!isLoading && !letter && (
                  <div className="py-24 text-center space-y-3">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-850 rounded-xl flex items-center justify-center mx-auto border border-slate-100 dark:border-slate-800">
                      <Bookmark className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No cover letter generated yet</p>
                      <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">Complete your personalization details on the left and hit the generate button. Your letter will compile right here.</p>
                    </div>
                  </div>
                )}

                {letter && !isLoading && (
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-xl border border-slate-100 dark:border-slate-850 font-sans text-xs text-slate-850 dark:text-slate-200 leading-relaxed whitespace-pre-wrap max-h-[500px] overflow-y-auto font-light">
                    {letter}
                  </div>
                )}
              </div>

              {/* Conversion Advice (humble bottom ribbon) */}
              <div className="mt-6 border-t border-slate-100 dark:border-slate-850 pt-4 text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-2">
                <span className="p-1 bg-emerald-500/10 text-emerald-500 rounded font-bold text-[9px] uppercase tracking-wide">Pro Tip</span>
                <span>Ensure your LinkedIn Headline matches the target title used in this cover letter to lock in trust with prospective managers.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
