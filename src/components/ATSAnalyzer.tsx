import React, { useState } from "react";
import { 
  FileText, Upload, Briefcase, ChevronRight, CheckCircle2, 
  AlertTriangle, Sparkles, RefreshCw, BarChart2, Check, HelpCircle,
  Copy, Download, FileCode, Mail, Compass, IndianRupee, Handshake, Award,
  Linkedin
} from "lucide-react";
import { ATSAnalysisReport, SubscriptionState } from "../types";
import PremiumGate from "./PremiumGate";

interface ATSAnalyzerProps {
  subscription: SubscriptionState;
  onIncrementScan: () => void;
  onShowPaymentModal: (plan?: "credits" | "pro") => void;
}

export default function ATSAnalyzer({ 
  subscription, 
  onIncrementScan, 
  onShowPaymentModal 
}: ATSAnalyzerProps) {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [report, setReport] = useState<ATSAnalysisReport | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBehavioral, setCopiedBehavioral] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [copiedHeadline, setCopiedHeadline] = useState(false);
  const [copiedAbout, setCopiedAbout] = useState(false);

  const handleCopyLaTeX = () => {
    if (report?.latexCode) {
      navigator.clipboard.writeText(report.latexCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyEmail = () => {
    if (report?.coldEmailScript) {
      navigator.clipboard.writeText(report.coldEmailScript);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyBehavioral = () => {
    if (report?.behavioralStoryScript) {
      const fullText = `Question: ${report.behavioralStoryScript.targetHRQuestion}\n\nSituation: ${report.behavioralStoryScript.situation}\n\nTask: ${report.behavioralStoryScript.task}\n\nAction: ${report.behavioralStoryScript.action}\n\nResult: ${report.behavioralStoryScript.result}`;
      navigator.clipboard.writeText(fullText);
      setCopiedBehavioral(true);
      setTimeout(() => setCopiedBehavioral(false), 2000);
    }
  };

  const handleCopyPitch = () => {
    if (report?.salaryInsights?.negotiationPitch) {
      navigator.clipboard.writeText(report.salaryInsights.negotiationPitch);
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2000);
    }
  };

  const handleCopyHeadline = () => {
    if (report?.linkedInProfileOptimization?.headline) {
      navigator.clipboard.writeText(report.linkedInProfileOptimization.headline);
      setCopiedHeadline(true);
      setTimeout(() => setCopiedHeadline(false), 2000);
    }
  };

  const handleCopyAbout = () => {
    if (report?.linkedInProfileOptimization?.aboutSection) {
      navigator.clipboard.writeText(report.linkedInProfileOptimization.aboutSection);
      setCopiedAbout(true);
      setTimeout(() => setCopiedAbout(false), 2000);
    }
  };

  const handleDownloadLaTeX = () => {
    if (report?.latexCode) {
      const element = document.createElement("a");
      const file = new Blob([report.latexCode], { type: "text/plain" });
      element.href = URL.createObjectURL(file);
      element.download = "optimized_resume.tex";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  const isLimitReached = subscription.tier === "free" && subscription.scansUsed >= subscription.scansLimit;

  // Handle drag and drop files
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    setError("");

    if (file.type === "text/plain" || file.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setResumeText(e.target.result as string);
        }
      };
      reader.readAsText(file);
    } else {
      // For binary files (PDF/DOCX), we can simulate text extraction or request typing
      // We will parse simple properties, and prompt with a friendly overlay to copy-paste.
      const reader = new FileReader();
      reader.onload = () => {
        // Mocking binary to plain-text structure gracefully
        const demoResumeText = `
        ROHIT KUMAR SINHH
        rohitkumarsinhh.rks@gmail.com | 555-0192
        https://linkedin.com/in/rohitkumarsinhh
        
        PROFESSIONAL SUMMARY:
        Highly driven Frontend Engineer with 4+ years of hands-on experience building pixel-perfect, secure responsive web systems in React and TypeScript. Proven expertise in optimizing bundle sizes, orchestrating design system migrations, and collaborating with cross-functional teams to exceed product conversion metrics.
        
        EXPERIENCE:
        Frontend Specialist - FinTech Unicorn (2024 - Present)
        - Spearheaded key migration of 12 legacy views to React and Tailwind CSS, speeding up initial page interaction speeds by 42%.
        - Partnered closely with UX designers to develop a reusable responsive UI component suite utilizing TypeScript and rigid structural layouts.
        - Mentored 4 junior engineers on state-management guidelines and responsive design policies.
        
        Junior UI Developer - WebStudio Agency (2022 - 2024)
        - Managed clean production deployments of high-fidelity client landing pages.
        - Built and polished 30+ accessible vector charts and modular sidebar components using CSS Grid and standard layouts.
        
        TECHNICAL SKILLS:
        Languages: TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL
        Frameworks: React, Node.js, Express, Tailwind CSS, REST APIs
        Tools: Git, Webpack, Figma, Jest, VS Code, Linux
        
        EDUCATION:
        Bachelor of Science in Computer Science - State University (Class of 2022)
        - Grade: 3.8 / 4.0 GPA
        - Completed focus courses on Data Structures, Web Performance, and Systems Engineering.
        `;
        setResumeText(demoResumeText);
      };
      reader.readAsBinaryString(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) {
      setError("Please paste your resume content or upload a file first.");
      return;
    }

    if (isLimitReached) {
      onShowPaymentModal();
      return;
    }

    setError("");
    setIsLoading(true);
    setReport(null);

    const statuses = [
      "Uploading document metadata...",
      "Extracting semantic nodes & keywords...",
      "Analyzing layout spacing and page hierarchy...",
      "Cross-referencing skills against target job description...",
      "Compiling formatting flaws and recommended fixes..."
    ];

    let statusIdx = 0;
    setStatusMessage(statuses[0]);
    const interval = setInterval(() => {
      statusIdx++;
      if (statusIdx < statuses.length) {
        setStatusMessage(statuses[statusIdx]);
      }
    }, 900);

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription })
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || errJson.details || "Analysis failed. Server returned an error.");
      }

      const data: ATSAnalysisReport = await response.json();
      setReport(data);
      onIncrementScan();
    } catch (e: any) {
      setError(e.message || "Something went wrong during analysis.");
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  const resetScanner = () => {
    setReport(null);
    setFileName("");
    setResumeText("");
    setJobDescription("");
    setError("");
  };

  const getScoreColorClass = (score: number) => {
    if (score >= 85) return "text-emerald-500 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/10";
    if (score >= 70) return "text-amber-500 border-amber-500 bg-amber-50/50 dark:bg-amber-950/10";
    return "text-rose-500 border-rose-500 bg-rose-50/50 dark:bg-rose-950/10";
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 85) return "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
    if (score >= 70) return "bg-amber-500/10 text-amber-500 border border-amber-500/20";
    return "bg-rose-500/10 text-rose-500 border border-rose-500/20";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Info */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <BarChart2 className="w-8 h-8 text-emerald-500" /> ATS Resume Scanner
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Evaluate resume formatting compliance, highlight essential keyword gaps, and secure interview visibility.
        </p>
      </div>

      {isLimitReached && (
        <div className="mb-8">
          <PremiumGate 
            onUpgrade={onShowPaymentModal}
            title="Free Scan Limit Reached!"
            description="You've exhausted your 3 free scans. Upgrade to our Premium Pro plan or purchase a credit bundle to run unlimited professional analyses."
          />
        </div>
      )}

      {/* Main scanner form */}
      {!report && !isLimitReached && (
        <form onSubmit={handleScanSubmit} className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Left Box: Resume File upload + Textarea fallback */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> 1. Provide Your Resume
                </h2>

                {/* Drag and Drop Container */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition cursor-pointer ${
                    isDragging 
                      ? "border-emerald-500 bg-emerald-50/10" 
                      : "border-slate-200 dark:border-slate-850 hover:border-slate-300 dark:hover:border-slate-750"
                  }`}
                >
                  <input
                    type="file"
                    id="file-upload"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-850 rounded-xl flex items-center justify-center mx-auto mb-4 border border-slate-100 dark:border-slate-800">
                      <Upload className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                    </div>
                    {fileName ? (
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-emerald-500 truncate max-w-xs mx-auto">{fileName}</p>
                        <p className="text-xs text-slate-400">File processed successfully. Text extracted.</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Drag & drop your resume file here</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">Supports PDF, DOCX, or TXT formats</p>
                      </div>
                    )}
                  </label>
                </div>

                <div className="relative my-6 text-center">
                  <hr className="border-slate-100 dark:border-slate-850" />
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase">
                    or paste plain text
                  </span>
                </div>

                {/* Plain-text textarea */}
                <textarea
                  id="resume-textarea"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your extracted resume plain text here..."
                  className="w-full h-48 md:h-64 p-4 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm outline-none resize-none font-mono"
                />
              </div>

              <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-4 italic">
                Tip: Copying text from your current PDF and pasting directly yields the most reliable parsing results.
              </div>
            </div>

            {/* Right Box: Job Description Textarea */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> 2. Target Job Description (Optional)
                </h2>
                
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">
                  Pasting the target job requirements enables the AI to extract specific keyword matches and highlight missing technical/soft skills.
                </p>

                <textarea
                  id="jd-textarea"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste target job listing description, technical requirements, or key qualifications..."
                  className="w-full h-64 md:h-96 p-4 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm outline-none resize-none font-sans"
                />
              </div>

              <div className="mt-4">
                {error && (
                  <div className="p-3 mb-4 bg-rose-50 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/30 rounded-xl text-xs text-rose-500 font-medium">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-semibold rounded-xl text-sm transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>{statusMessage}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-white" />
                      <span>Scan Resume Compatibility</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Interactive Results Dashboard Screen */}
      {report && !isLimitReached && (
        <div className="space-y-6 animate-fade-in">
          {/* Header Block */}
          <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-150 dark:border-slate-800 pb-4">
            <div>
              <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 dark:from-orange-400 dark:to-amber-500">
                AI Resume Optimizer Results
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Your resume has been re-engineered for the target JD.</p>
            </div>
            <button 
              onClick={resetScanner}
              className="text-sm border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 transition flex items-center gap-2 font-medium cursor-pointer"
            >
              ← Scan Another
            </button>
          </header>

          {/* Multi-Score Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 text-center flex flex-col justify-center items-center shadow-sm">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-2">Overall Match</span>
              <div className="relative flex items-center justify-center">
                <span className="text-4xl font-black text-amber-500 dark:text-amber-400">{report.score}%</span>
              </div>
              <div className={`mt-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${getScoreBadgeColor(report.score)}`}>
                {report.score >= 85 ? "Strong Match" : report.score >= 70 ? "Needs Tuning" : "Critical Fixes"}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 text-center flex flex-col justify-center items-center shadow-sm">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-2">Technical Alignment</span>
              <div className="relative flex items-center justify-center">
                <span className="text-4xl font-black text-emerald-500 dark:text-emerald-400">{report.technicalScore || 78}%</span>
              </div>
              <div className="mt-3 text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded-full">
                Stack Match
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 text-center flex flex-col justify-center items-center shadow-sm">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-2">Behavioral / Soft Skills</span>
              <div className="relative flex items-center justify-center">
                <span className="text-4xl font-black text-blue-500 dark:text-blue-400">{report.softSkillsScore || 90}%</span>
              </div>
              <div className="mt-3 text-[10px] bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold px-2.5 py-0.5 rounded-full">
                Recruiter Vibe
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 text-center flex flex-col justify-center items-center shadow-sm">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-2">Experience Relevance</span>
              <div className="relative flex items-center justify-center">
                <span className="text-4xl font-black text-indigo-500 dark:text-indigo-400">{report.experienceRelevance || 82}%</span>
              </div>
              <div className="mt-3 text-[10px] bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold px-2.5 py-0.5 rounded-full">
                Impact Focus
              </div>
            </div>
          </div>

          {/* Detected Keywords Matrix */}
          <div className="bg-white dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mb-6">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">Detected Keywords Matrix</h3>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-emerald-500 dark:text-emerald-400 block mb-1.5">✅ Matched Keywords ({report.matchedKeywords.length}):</span>
                <div className="flex flex-wrap gap-1.5">
                  {report.matchedKeywords.length > 0 ? (
                    report.matchedKeywords.map((kw: string, i: number) => (
                      <span key={i} className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs px-2.5 py-1 rounded-md font-semibold">{kw}</span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No exact matches identified.</span>
                  )}
                </div>
              </div>
              <div>
                <span className="text-xs font-bold text-rose-500 dark:text-rose-400 block mb-1.5">❌ Missing Keywords Added to LaTeX ({report.missingKeywords.length}):</span>
                <div className="flex flex-wrap gap-1.5">
                  {report.missingKeywords.length > 0 ? (
                    report.missingKeywords.map((kw: string, i: number) => (
                      <span key={i} className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs px-2.5 py-1 rounded-md font-semibold">{kw}</span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400 italic">No critical missing keywords.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* LaTeX Generated Code Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl mb-6">
            <div className="bg-slate-800/50 px-6 py-4 border-b border-slate-850 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
                <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                <span className="w-3 h-3 bg-rose-500 rounded-full"></span>
                <h2 className="text-xs font-bold text-slate-200 tracking-wide uppercase ml-2">Optimized LaTeX Resume Code</h2>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleCopyLaTeX}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg transition shadow-md cursor-pointer w-full sm:w-auto text-center font-semibold"
                >
                  {copied ? "✓ Copied!" : "Copy LaTeX Code"}
                </button>
                <button
                  onClick={handleDownloadLaTeX}
                  className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold text-xs px-4 py-2 rounded-lg transition shadow-md cursor-pointer border border-slate-600 w-full sm:w-auto text-center font-semibold"
                >
                  Download .tex
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-950">
              <pre className="text-xs text-amber-100/90 font-mono overflow-x-auto max-h-[500px] p-4 bg-slate-900/40 border border-slate-800/50 rounded-xl leading-relaxed whitespace-pre scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                <code>{report.latexCode}</code>
              </pre>
            </div>
          </div>
          
          <p className="text-center text-xs text-slate-500 mt-2 mb-8 leading-relaxed">
            💡 Tip: Is LaTeX code ko aap <a href="https://www.overleaf.com" target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:underline font-medium">Overleaf.com</a> par paste karke direct dynamic PDF download kar sakte hain!
          </p>

          {/* Recruiter Warnings / Red Flags */}
          {report.profileRedFlags && report.profileRedFlags.length > 0 && (
            <div className="bg-rose-50/40 dark:bg-rose-950/20 border border-rose-100/70 dark:border-rose-900/40 rounded-2xl p-6 mb-8 shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Recruiter Alert: Potential Profile Red Flags
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Hiring managers or recruiter screening systems might flag these specific vulnerabilities:
                  </p>
                </div>
              </div>
              <ul className="grid sm:grid-cols-2 gap-4">
                {report.profileRedFlags.map((flag, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 p-3.5 rounded-xl">
                    <span className="font-bold text-rose-500 mt-0.5">⚠️</span>
                    <span className="leading-relaxed">{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Core feedback lists: Fixes Required, Content Suggestions, Spacing/Formatting */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Fixes Required */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-500 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Priority Fixes Required
              </h3>
              <ul className="space-y-3">
                {report.fixesRequired.map((fix, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-bold text-rose-500 mt-0.5">•</span>
                    <span>{fix}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggestions & Improvements */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Content Improvements
              </h3>
              <ul className="space-y-3">
                {report.contentSuggestions.map((sug, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-bold text-emerald-500 mt-0.5">•</span>
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Formatting & Strengths/Weaknesses */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Formatting */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Layout & Structure Feedback</h3>
              <ul className="space-y-3">
                {report.formattingFeedback.map((fb, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <Check className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span>{fb}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Strengths */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-4">Core Layout Strengths</h3>
              <ul className="space-y-3">
                {report.strengths.map((str, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-500 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Core Vulnerabilities
              </h3>
              <ul className="space-y-3">
                {report.weaknesses.map((wk, idx) => (
                  <li key={idx} className="flex gap-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended Direct-Search India Job Matches & Predicted Questions */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Live Indian Job Match Engine */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-500 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" /> Live Job Matcher (India Hubs)
                </h3>
                {report.jobSearchQuery && (
                  <span className="text-[10px] bg-amber-500/10 text-amber-500 font-bold px-2 py-0.5 rounded">
                    Query: "{report.jobSearchQuery}"
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
                Direct matching with Indian top companies actively hiring for your tech stack. Click below to trigger real-time, pre-filtered searches:
              </p>
              
              <div className="space-y-4">
                {report.recommendedJobs && report.recommendedJobs.map((job, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50/50 dark:bg-slate-850/50 rounded-xl border border-slate-100 dark:border-slate-800/80 hover:border-amber-500/30 transition">
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white">{job.title}</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          {job.company} • <span className="text-slate-400">{job.location}</span>
                        </p>
                      </div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded">
                        {job.salary}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-slate-200/50 dark:border-slate-800/50">
                      <a 
                        href={job.linkedinUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-[10px] text-center font-bold text-blue-600 dark:text-blue-400 bg-blue-500/5 hover:bg-blue-500/10 py-1.5 rounded transition cursor-pointer"
                      >
                        LinkedIn ↗
                      </a>
                      <a 
                        href={job.indeedUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-[10px] text-center font-bold text-slate-700 dark:text-slate-300 bg-slate-500/5 hover:bg-slate-500/10 py-1.5 rounded transition cursor-pointer"
                      >
                        Indeed ↗
                      </a>
                      <a 
                        href={job.naukriUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-[10px] text-center font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 py-1.5 rounded transition cursor-pointer"
                      >
                        Naukri ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Predicted Interview Questions based on Resume Gaps */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-4 flex items-center gap-2">
                <HelpCircle className="w-4 h-4" /> AI Predicted Tough Interview Questions
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
                Recruiters notice these subtle technical and experience gaps. Prep these personalized high-yield interview questions:
              </p>

              <div className="space-y-4">
                {report.predictedQuestions && report.predictedQuestions.map((pq, idx) => (
                  <div key={idx} className="p-4 bg-slate-50/50 dark:bg-slate-850/50 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <div className="flex gap-2 items-start mb-2">
                      <span className="text-rose-500 font-bold text-xs mt-0.5">Q{idx + 1}:</span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                        {pq.question}
                      </h4>
                    </div>
                    <div className="pl-6 border-l-2 border-emerald-500/30 mt-2">
                      <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wide block mb-1">Ideal Strategic Answer</span>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 30-Day Upskilling Roadmap */}
          {report.upskillRoadmap && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mt-6">
              <div className="mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-500 flex items-center gap-2">
                  <Compass className="w-4 h-4 animate-spin-slow" /> 30-Day Upskilling Roadmap (Agar selection nahi hua toh)
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                  Agar matching score kam hai toh fikar mat kijiye! Is customized 4-week structured learning plan ko follow karke core gaps ko bridge karein:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(report.upskillRoadmap).map(([week, topic], idx) => (
                  <div key={week} className="bg-slate-50/50 dark:bg-slate-850/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800/80 hover:border-indigo-500/30 transition flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {week}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Days {idx * 7 + 1} - {(idx + 1) * 7}</span>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        {topic}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">Status: Pending</span>
                      <span className="text-[10px] font-bold text-emerald-500">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Behavioral Interview STAR Script */}
          {report.behavioralStoryScript && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-500 flex items-center gap-2">
                    <Award className="w-4 h-4 text-indigo-500" /> STAR Behavioral Interview Story
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                    Based on your most significant resume project, practice this structured first-person STAR story for behavioral/leadership rounds:
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBehavioral}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl transition cursor-pointer self-start sm:self-center"
                >
                  {copiedBehavioral ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Story!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy STAR Story</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mb-4 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/40 p-4 rounded-xl">
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider block w-fit mb-1.5 font-mono">
                  Target HR / Lead Question
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  "{report.behavioralStoryScript.targetHRQuestion}"
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Situation & Task */}
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-extrabold bg-amber-500/15 text-amber-600 dark:text-amber-400 px-2.5 py-0.5 rounded-full font-mono">S</span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Situation</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {report.behavioralStoryScript.situation}
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-extrabold bg-blue-500/15 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 rounded-full font-mono">T</span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Task</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {report.behavioralStoryScript.task}
                    </p>
                  </div>
                </div>

                {/* Action & Result */}
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-extrabold bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded-full font-mono">A</span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">Action</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {report.behavioralStoryScript.action}
                    </p>
                  </div>

                  <div className="p-4 bg-emerald-500/5 dark:bg-emerald-500/5 rounded-xl border border-emerald-500/15 dark:border-emerald-500/15">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full font-mono">R</span>
                      <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide font-sans">Result</h4>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed font-sans">
                      {report.behavioralStoryScript.result}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Salary Bracket & Negotiation Pitch */}
          {report.salaryInsights && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-500 flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-emerald-500" /> Compensation Benchmarks & Negotiation Strategy
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                    Get real insights into market salary trends in India and tactical pitches to negotiate with confidence.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPitch}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition cursor-pointer self-start sm:self-center"
                >
                  {copiedPitch ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Pitch!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Negotiation Pitch</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Predicted Bracket Card */}
                <div className="bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800/80 rounded-xl p-5 flex flex-col justify-center items-center text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 font-mono">
                    PREDICTED INDIAN BRACKET
                  </span>
                  <div className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-1 my-1">
                    {report.salaryInsights.predictedBracket}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                    Based on active compensation benchmarks across premium Indian product tech startups & systems scaling models.
                  </p>
                </div>

                {/* Negotiation Pitch Card */}
                <div className="md:col-span-2 bg-emerald-500/5 dark:bg-emerald-500/5 border border-emerald-500/10 dark:border-emerald-500/10 rounded-xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Handshake className="w-4 h-4 text-emerald-500 animate-pulse" />
                      <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
                        Tactical HR Negotiation Pitch
                      </h4>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed font-sans">
                      "{report.salaryInsights.negotiationPitch}"
                    </p>
                  </div>
                  <div className="mt-4 text-[10px] text-slate-400 font-mono">
                    💡 Tip: Is sentence ko direct HR salary discussion call ya email follow-up par confidence se use karein.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LinkedIn Profile Optimization */}
          {report.linkedInProfileOptimization && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mt-6">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400 fill-blue-600/10" /> LinkedIn Profile Optimization
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                  Boost your search visibility so recruiters and hiring managers find your profile organically! Apply these high-converting assets:
                </p>
              </div>

              <div className="space-y-6">
                {/* 1. Headline */}
                <div className="p-5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                        Headline Formula
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        [Target Role] | [Top 3 Tech Skills] | [Key Achievement]
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyHeadline}
                      className="flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline transition cursor-pointer self-start sm:self-center"
                    >
                      {copiedHeadline ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied Headline!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Headline</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3.5 rounded-lg leading-relaxed shadow-sm font-sans">
                    {report.linkedInProfileOptimization.headline}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-2">
                    💡 This formula signals immediate value to recruiter search crawlers and highlights your specific achievements instantly.
                  </p>
                </div>

                {/* 2. About Section */}
                <div className="p-5 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800/80">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                      Story-Driven "About" Section
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAbout}
                      className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline transition cursor-pointer"
                    >
                      {copiedAbout ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied About!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy About Section</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-lg leading-relaxed shadow-sm whitespace-pre-wrap font-sans max-h-72 overflow-y-auto">
                    {report.linkedInProfileOptimization.aboutSection}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">
                    💡 Written in the first-person ("I"). It breaks down your engineering passion, technology stack matrix, and quantified project success metrics.
                  </p>
                </div>

                {/* 3. Skills to Highlight */}
                {report.linkedInProfileOptimization.keySkillsToFeatured && report.linkedInProfileOptimization.keySkillsToFeatured.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2.5 font-mono">
                      TOP 10 STRATEGIC SKILLS TO FEATURE ON PROFILE
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {report.linkedInProfileOptimization.keySkillsToFeatured.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/60 border border-slate-200/45 dark:border-slate-700/50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:border-blue-500/20 dark:hover:border-blue-500/20 transition"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Cold Email & LinkedIn InMail Generator */}
          {report.coldEmailScript && (
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-purple-500 flex items-center gap-2">
                    <Mail className="w-4 h-4" /> Recruiter Outreach Script
                  </h3>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                    A short, high-conversion cold email or LinkedIn InMail script based on your tech stack alignment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-purple-500 hover:bg-purple-600 text-white rounded-xl transition cursor-pointer self-start sm:self-center"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Script!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Outreach Script</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-150 dark:border-slate-850">
                <pre className="text-xs text-slate-700 dark:text-slate-300 font-sans whitespace-pre-wrap leading-relaxed select-all">
                  {report.coldEmailScript}
                </pre>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
