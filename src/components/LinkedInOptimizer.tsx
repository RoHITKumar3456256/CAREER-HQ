import React, { useState } from "react";
import { 
  Linkedin, Sparkles, Clipboard, Check, RefreshCw, 
  CheckSquare, ArrowRight, ShieldCheck, ListChecks, HelpCircle 
} from "lucide-react";
import { LinkedInOptimizationReport, SubscriptionState } from "../types";
import PremiumGate from "./PremiumGate";

interface LinkedInOptimizerProps {
  subscription: SubscriptionState;
  onIncrementScan: () => void;
  onShowPaymentModal: (plan?: "credits" | "pro") => void;
}

export default function LinkedInOptimizer({ 
  subscription, 
  onIncrementScan, 
  onShowPaymentModal 
}: LinkedInOptimizerProps) {
  const [formData, setFormData] = useState({
    currentHeadline: "Frontend Engineer looking for opportunities",
    currentAbout: "Experienced in building web views using React and Javascript. Interested in learning more about performance and responsive layouts.",
    targetRole: "Senior React Developer / Frontend Architect",
    keySkills: "React, TypeScript, CSS Grid, Performance, Design Systems, REST, Git"
  });

  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<LinkedInOptimizationReport | null>(null);
  const [copiedText, setCopiedText] = useState("");
  const [completedActions, setCompletedActions] = useState<number[]>([]);
  const [error, setError] = useState("");

  const isProOrHasCredits = subscription.tier === "pro" || (subscription.tier === "credits" && subscription.remainingCredits > 0);

  const handleInputChange = (field: string, val: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  const handleOptimize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.targetRole) {
      setError("Please input your target professional role.");
      return;
    }

    if (!isProOrHasCredits) {
      onShowPaymentModal();
      return;
    }

    setIsLoading(true);
    setError("");
    setReport(null);

    try {
      const response = await fetch("/api/optimize-linkedin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to optimize profile. Try again.");
      }

      const data = await response.json();
      setReport(data);
      onIncrementScan();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(identifier);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const toggleAction = (idx: number) => {
    setCompletedActions(prev => 
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const resetOptimizer = () => {
    setReport(null);
    setError("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Info */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Linkedin className="w-8 h-8 text-emerald-500" /> LinkedIn Profile Optimizer
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Maximize your recruiter search view rates by optimizing Headlines and About sections using high-impact, industry-targeted keywords.
        </p>
      </div>

      {!isProOrHasCredits && (
        <div className="mb-8">
          <PremiumGate 
            onUpgrade={onShowPaymentModal}
            title="Premium Branding Access Required"
            description="Recruiter search indexing requires dynamic keyword clustering. Upgrade to Pro or buy a Credit Bundle to instantly generate optimized headlines and About sections."
          />
        </div>
      )}

      {isProOrHasCredits && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left panel inputs */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider pb-2 border-b border-slate-100 dark:border-slate-850 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Profile Specifications
            </h3>

            <form onSubmit={handleOptimize} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Job Role</label>
                <input
                  type="text"
                  value={formData.targetRole}
                  placeholder="e.g. Senior Frontend Architect"
                  onChange={(e) => handleInputChange("targetRole", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Key Skills & Tools</label>
                <input
                  type="text"
                  value={formData.keySkills}
                  placeholder="React, Redux, Performance Tuning..."
                  onChange={(e) => handleInputChange("keySkills", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Headline</label>
                <textarea
                  value={formData.currentHeadline}
                  onChange={(e) => handleInputChange("currentHeadline", e.target.value)}
                  placeholder="e.g. Looking for frontend engineer roles..."
                  className="w-full h-16 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current 'About' Summary</label>
                <textarea
                  value={formData.currentAbout}
                  onChange={(e) => handleInputChange("currentAbout", e.target.value)}
                  placeholder="Paste your current LinkedIn summary description..."
                  className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition resize-none"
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
                    <span>Analyzing LinkedIn tags...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Optimize Profile SEO</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right panel outputs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Loading Placeholder */}
            {isLoading && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 min-h-[500px] flex flex-col items-center justify-center">
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-emerald-500/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <Linkedin className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-850 dark:text-slate-200">Generating Professional SEO Copy...</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">We are adjusting high-impact search tags to make sure you score in top percentages in recruiter keyword searches.</p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!report && !isLoading && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-16 text-center space-y-4 min-h-[500px] flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center">
                  <Linkedin className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No profile optimization computed yet</p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">Pasting your current headline and target job positions lets us build specialized copy optimized specifically for recruiter algorithms.</p>
                </div>
              </div>
            )}

            {/* Structured Results Report */}
            {report && !isLoading && (
              <div className="space-y-6 animate-fade-in">
                {/* Headlines */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Top 3 SEO Headlines</h3>
                    <button
                      onClick={resetOptimizer}
                      className="text-xs text-slate-500 hover:text-emerald-500"
                    >
                      Reset
                    </button>
                  </div>

                  <div className="space-y-3">
                    {report.headlines.map((hl, i) => (
                      <div key={i} className="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl flex justify-between items-center gap-4 hover:border-slate-200 dark:hover:border-slate-800 transition">
                        <span className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">{hl}</span>
                        <button
                          onClick={() => copyToClipboard(hl, `hl_${i}`)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-slate-850 transition flex-shrink-0"
                          title="Copy headline"
                        >
                          {copiedText === `hl_${i}` ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Clipboard className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* About copy */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Storytelling 'About' Copy</h3>
                    <button
                      onClick={() => copyToClipboard(report.about, "about")}
                      className="text-xs text-emerald-500 hover:underline flex items-center gap-1 font-semibold"
                    >
                      {copiedText === "about" ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Clipboard className="w-3.5 h-3.5" />
                          <span>Copy Section</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-100 dark:border-slate-850 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-light whitespace-pre-wrap max-h-[350px] overflow-y-auto">
                    {report.about}
                  </div>
                </div>

                {/* Recommended Search Tag Tags & Checklist */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Tags */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <ListChecks className="w-4 h-4 text-emerald-500" /> Recruiter Keywords
                    </h3>
                    <p className="text-[10px] text-slate-400">Add these to your skills section to score high in search rankings:</p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {report.skillsToHighlight.map((tag, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-md text-[10px] font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Checklist */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" /> Action Roadmap
                    </h3>
                    <ul className="space-y-2.5">
                      {report.actionItems.map((item, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-[11px] text-slate-600 dark:text-slate-300">
                          <button
                            onClick={() => toggleAction(idx)}
                            className="p-0.5 rounded border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-950 text-emerald-500 hover:border-emerald-500 flex-shrink-0 mt-0.5"
                          >
                            <Check className={`w-3 h-3 ${completedActions.includes(idx) ? "opacity-100" : "opacity-0"}`} />
                          </button>
                          <span className={`${completedActions.includes(idx) ? "line-through text-slate-400" : ""}`}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
