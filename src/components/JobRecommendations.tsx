import React, { useState } from "react";
import { 
  Briefcase, Sparkles, RefreshCw, Star, MapPin, DollarSign, 
  CheckCircle2, ArrowRight, HelpCircle, ChevronDown, ChevronUp, Check 
} from "lucide-react";
import { JobRecommendationReport, SubscriptionState } from "../types";
import PremiumGate from "./PremiumGate";

interface JobRecommendationsProps {
  subscription: SubscriptionState;
  onIncrementScan: () => void;
  onShowPaymentModal: (plan?: "credits" | "pro") => void;
}

export default function JobRecommendations({ 
  subscription, 
  onIncrementScan, 
  onShowPaymentModal 
}: JobRecommendationsProps) {
  const [formData, setFormData] = useState({
    skills: "React, TypeScript, CSS, Javascript, Tailwind, Git, Node.js",
    experienceLevel: "Mid-Level",
    targetRole: "Frontend Engineer / UI Developer"
  });

  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState<JobRecommendationReport | null>(null);
  const [expandedJobIndex, setExpandedJobIndex] = useState<number | null>(0);
  const [error, setError] = useState("");

  const isProOrHasCredits = subscription.tier === "pro" || (subscription.tier === "credits" && subscription.remainingCredits > 0);

  const handleInputChange = (field: string, val: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  const handleGetRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.skills) {
      setError("Please list your core professional skills first.");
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
      const response = await fetch("/api/job-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Failed to compile matching roles. Try again.");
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

  const getMatchColor = (pct: number) => {
    if (pct >= 85) return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
    if (pct >= 70) return "text-amber-500 bg-amber-500/10 border-amber-500/20";
    return "text-rose-500 bg-rose-500/10 border-rose-500/20";
  };

  const resetRecs = () => {
    setReport(null);
    setError("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Info */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <Briefcase className="w-8 h-8 text-emerald-500" /> Tailored Job Recommendations
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Auto-match your actual developer skills against market opportunities, evaluate match percentages, and study high-probability technical interview questions.
        </p>
      </div>

      {!isProOrHasCredits && (
        <div className="mb-8">
          <PremiumGate 
            onUpgrade={onShowPaymentModal}
            title="Premium Sourcing Access Required"
            description="Our matchmaking algorithm runs comprehensive vector similarities over active market roles. Upgrade to Pro or buy a Credit Bundle to access tailored suggestions."
          />
        </div>
      )}

      {isProOrHasCredits && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Profile Input parameters */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider pb-2 border-b border-slate-100 dark:border-slate-850 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Profile Specifications
            </h3>

            <form onSubmit={handleGetRecommendations} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Experience Level</label>
                <select
                  value={formData.experienceLevel}
                  onChange={(e) => handleInputChange("experienceLevel", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-850 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                >
                  <option value="Junior-Level">Junior Developer (0-2 years)</option>
                  <option value="Mid-Level">Mid-Level Engineer (2-5 years)</option>
                  <option value="Senior-Level">Senior / Architect (5+ years)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Position/Role</label>
                <input
                  type="text"
                  value={formData.targetRole}
                  onChange={(e) => handleInputChange("targetRole", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-850 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Your Tech Stack & Skills</label>
                <textarea
                  value={formData.skills}
                  onChange={(e) => handleInputChange("skills", e.target.value)}
                  placeholder="React, TypeScript, CSS Grid, Express, Webpack..."
                  className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-850 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition resize-none"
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
                className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 text-white font-semibold rounded-xl text-xs transition shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Matching active roles...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>Match Tailored Roles</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Panel: Tailored suggestions list */}
          <div className="lg:col-span-8 space-y-4">
            {/* Loading placeholder */}
            {isLoading && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-12 text-center space-y-4 min-h-[500px] flex flex-col items-center justify-center">
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-emerald-500/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                  <Briefcase className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-850 dark:text-slate-200">Processing Vector Semantic Match...</p>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">We are comparing your listed skill sets against core job descriptions to compute alignment rates and customize interviews.</p>
                </div>
              </div>
            )}

            {/* Empty placeholder */}
            {!report && !isLoading && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-16 text-center space-y-4 min-h-[500px] flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No recommendations compiled yet</p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">Specify your current developer skillset, adjust your experience filter on the left, and trigger matching suggestions.</p>
                </div>
              </div>
            )}

            {/* Results output list */}
            {report && !isLoading && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex justify-between items-center bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-xl shadow-sm">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Matched Career Matches</span>
                  <button
                    onClick={resetRecs}
                    className="text-xs text-slate-500 hover:text-emerald-500"
                  >
                    Reset Results
                  </button>
                </div>

                {report.jobs.map((job, idx) => {
                  const isOpen = expandedJobIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 hover:border-slate-200 dark:hover:border-slate-750 transition"
                    >
                      {/* Top collapsed header block */}
                      <div 
                        onClick={() => setExpandedJobIndex(isOpen ? null : idx)}
                        className="flex justify-between items-start gap-4 cursor-pointer min-w-0 w-full"
                      >
                        <div className="space-y-1 min-w-0 flex-grow">
                          <h3 className="text-base font-bold text-slate-850 dark:text-white leading-tight truncate sm:whitespace-normal">{job.title}</h3>
                          <p className="text-xs text-emerald-500 font-semibold">{job.company}</p>
                          
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400 mt-2 font-medium">
                            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.location}</span>
                            <span className="flex items-center gap-0.5"><DollarSign className="w-3.5 h-3.5" /> {job.salaryRange}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${getMatchColor(job.matchPercentage)}`}>
                            {job.matchPercentage}% Match
                          </span>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </div>

                      {/* Expanded detailed content block */}
                      {isOpen && (
                        <div className="pt-4 border-t border-slate-100 dark:border-slate-850 space-y-5 animate-slide-down">
                          {/* Alignment Paragraph */}
                          <div className="space-y-1.5">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Candidate Alignment Analysis</h4>
                            <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-light">{job.whyFit}</p>
                          </div>

                          {/* Skill Tags Matched vs Missing */}
                          <div className="grid md:grid-cols-2 gap-4 pt-1">
                            <div className="space-y-2">
                              <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Matched Skills
                              </h5>
                              <div className="flex flex-wrap gap-1.5">
                                {job.matchedSkills.map((sk, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-md text-[10px] font-semibold">
                                    {sk}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-2">
                              <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" /> Target Skill Gaps
                              </h5>
                              <div className="flex flex-wrap gap-1.5">
                                {job.missingSkills.map((sk, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-rose-50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 rounded-md text-[10px] font-semibold">
                                    {sk}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Targeted Interview Questions */}
                          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 space-y-3">
                            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                              <HelpCircle className="w-3.5 h-3.5 text-emerald-500" /> Prep Interview Roadmap (Top 3 Questions)
                            </h5>
                            <div className="space-y-2.5">
                              {job.interviewQuestions.map((q, idx) => (
                                <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-700 dark:text-slate-300">
                                  <span className="font-bold text-emerald-500 mt-0.5">{idx + 1}.</span>
                                  <p className="leading-relaxed font-light">{q}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
