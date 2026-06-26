import React, { useState, useEffect } from "react";
import { 
  FileSpreadsheet, Plus, Trash2, Download, RefreshCw, 
  Sparkles, CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Eye, Edit3, Cloud, CloudLightning, CloudOff 
} from "lucide-react";
import { LaTeXResumeDetails, SubscriptionState } from "../types";
import { getResumeDetails, saveResumeDetails } from "../lib/supabase";

interface LaTeXBuilderProps {
  userId?: string;
  subscription: SubscriptionState;
  onIncrementScan: () => void;
  onShowPaymentModal: (plan?: "credits" | "pro") => void;
}

export default function LaTeXBuilder({ 
  userId,
  subscription, 
  onIncrementScan, 
  onShowPaymentModal 
}: LaTeXBuilderProps) {
  const [details, setDetails] = useState<LaTeXResumeDetails>({
    personalInfo: {
      fullName: "Rohit Kumar Sinhh",
      title: "Senior Frontend Engineer",
      email: "rohitkumarsinhh.rks@gmail.com",
      phone: "555-0192",
      location: "San Francisco, CA",
      website: "https://rohitkumar.dev",
      linkedin: "linkedin.com/in/rohitkumarsinhh",
      github: "github.com/rohitkumarsinhh"
    },
    summary: "Highly skilled and performance-driven Frontend Engineer with 4+ years of professional expertise crafting secure, scalable, and beautifully animated web architectures. Specialized in modern TypeScript, React ecosystem orchestrations, responsive structural patterns, and micro-optimization strategies that boost business conversions.",
    experience: [
      {
        id: "exp_1",
        jobTitle: "Senior Frontend Specialist",
        company: "FinTech Innovation Labs",
        location: "San Francisco, CA (Hybrid)",
        startDate: "Jan 2024",
        endDate: "Present",
        isCurrent: true,
        highlights: [
          "Spearheaded critical migration of 14 legacy user panels to modern React 19, improving page speeds and initial interactions by 42%.",
          "Engineered a scalable, theme-agnostic design system tokens library reducing UI iteration times across 3 teams by 30%.",
          "Orchestrated performant dashboard layouts featuring complex live canvas data rendering and standard responsive styling."
        ]
      },
      {
        id: "exp_2",
        jobTitle: "Software Engineer - Web Client",
        company: "Global Commerce Systems",
        location: "Austin, TX (Remote)",
        startDate: "Mar 2022",
        endDate: "Dec 2023",
        isCurrent: false,
        highlights: [
          "Co-developed robust state-management logic in TypeScript, reducing client-side API sync errors by over 25%.",
          "Optimized high-interaction checkout workflows to guarantee pixel-perfect presentation and touch target dimensions above 44px.",
          "Wrote 80+ rigorous unit and integration tests under Jest to guarantee high quality benchmarks for critical pathways."
        ]
      }
    ],
    education: [
      {
        id: "edu_1",
        degree: "Bachelor of Science in Computer Science",
        school: "State University of Technology",
        location: "Austin, TX",
        startDate: "2018",
        endDate: "2022",
        grade: "3.9 / 4.0 GPA",
        description: "Specialized in Web Software Engineering, Distributed Databases, and Interface design principles."
      }
    ],
    skills: ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Node.js", "REST APIs", "Git", "Figma", "Performance Tuning"],
    certifications: [
      "AWS Certified Developer Associate",
      "Advanced React & Design Patterns Accredit"
    ]
  });

  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [isExporting, setIsExporting] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [zoom, setZoom] = useState<number>(100);

  // Initialize zoom level based on screen width
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setZoom(60);
    }
  }, []);

  // Load resume details on mount or when userId changes
  useEffect(() => {
    if (!userId) return;
    
    setSaveStatus("idle");
    getResumeDetails(userId).then((savedDetails) => {
      if (savedDetails) {
        setDetails(savedDetails);
      }
    });
  }, [userId]);

  // Auto-save changes to cloud with a 1.5s debounce
  useEffect(() => {
    if (!userId) return;

    setSaveStatus("saving");
    const timer = setTimeout(async () => {
      try {
        await saveResumeDetails(userId, details);
        setSaveStatus("saved");
        const idleTimer = setTimeout(() => setSaveStatus("idle"), 2000);
        return () => clearTimeout(idleTimer);
      } catch (err) {
        setSaveStatus("error");
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [details, userId]);

  // Helper to update personal info nested fields
  const handlePersonalInfoChange = (field: string, value: string) => {
    setDetails(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  // Work Experience helpers
  const handleExperienceChange = (id: string, field: string, value: any) => {
    setDetails(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === id) {
          const updated = { ...exp, [field]: value };
          if (field === "isCurrent" && value === true) {
            updated.endDate = "Present";
          }
          return updated;
        }
        return exp;
      })
    }));
  };

  const addExperience = () => {
    const newExp = {
      id: "exp_" + Date.now(),
      jobTitle: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      isCurrent: false,
      highlights: [""]
    };
    setDetails(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const removeExperience = (id: string) => {
    setDetails(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const handleHighlightChange = (expId: string, hIndex: number, val: string) => {
    setDetails(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          const updatedHighlights = [...exp.highlights];
          updatedHighlights[hIndex] = val;
          return { ...exp, highlights: updatedHighlights };
        }
        return exp;
      })
    }));
  };

  const addHighlight = (expId: string) => {
    setDetails(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          return { ...exp, highlights: [...exp.highlights, ""] };
        }
        return exp;
      })
    }));
  };

  const removeHighlight = (expId: string, hIndex: number) => {
    setDetails(prev => ({
      ...prev,
      experience: prev.experience.map(exp => {
        if (exp.id === expId) {
          return { ...exp, highlights: exp.highlights.filter((_, i) => i !== hIndex) };
        }
        return exp;
      })
    }));
  };

  // Education Helpers
  const handleEducationChange = (id: string, field: string, value: string) => {
    setDetails(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const addEducation = () => {
    const newEdu = {
      id: "edu_" + Date.now(),
      degree: "",
      school: "",
      location: "",
      startDate: "",
      endDate: "",
      grade: "",
      description: ""
    };
    setDetails(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const removeEducation = (id: string) => {
    setDetails(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // PDF Generation via Dynamic CDN loading (Prevents Node & Vite ESM import crashes)
  const exportPDF = async () => {
    const isProOrHasCredits = subscription.tier === "pro" || (subscription.tier === "credits" && subscription.remainingCredits > 0);
    
    if (!isProOrHasCredits) {
      onShowPaymentModal();
      return;
    }

    setIsExporting(true);
    try {
      // Dynamic loading of CDN package
      if (!(window as any).html2pdf) {
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
        script.async = true;
        document.body.appendChild(script);

        await new Promise((resolve) => {
          script.onload = resolve;
        });
      }

      const element = document.getElementById("latex-resume-container");
      if (!element) return;

      const opt = {
        margin: [0.3, 0.3, 0.3, 0.3],
        filename: `${details.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
      };

      await (window as any).html2pdf().from(element).set(opt).save();
      onIncrementScan(); // Deducts a credit/logs a scan for export!
    } catch (err) {
      console.error("PDF download fail:", err);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Info */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <FileSpreadsheet className="w-8 h-8 text-emerald-500" /> LaTeX Resume Builder
            {userId && (
              <span className="inline-flex items-center gap-1.5 text-xs font-normal px-2.5 py-1 rounded-full border bg-slate-50 dark:bg-slate-850 border-slate-100 dark:border-slate-800 ml-2">
                {saveStatus === "saving" && (
                  <>
                    <Cloud className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                    <span className="text-amber-500 font-medium">Auto-saving...</span>
                  </>
                )}
                {saveStatus === "saved" && (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                    <span className="text-emerald-500 font-medium">Saved to Cloud</span>
                  </>
                )}
                {saveStatus === "idle" && (
                  <>
                    <Cloud className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-slate-400 font-medium">Cloud Synced</span>
                  </>
                )}
                {saveStatus === "error" && (
                  <>
                    <CloudOff className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-rose-500 font-medium">Sync paused (cached locally)</span>
                  </>
                )}
              </span>
            )}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Build clean, academic or tech style resumes with a structured form editor and real-time Overleaf-style PDF compiling.
          </p>
        </div>

        {/* CTA Controls */}
        <div className="flex gap-2 bg-slate-100 dark:bg-slate-850 p-1 rounded-xl w-full md:w-auto md:self-center">
          <button
            onClick={() => setActiveTab("edit")}
            className={`flex-1 md:flex-initial px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "edit" 
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" /> Form Editor
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={`flex-1 md:flex-initial px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition ${
              activeTab === "preview" 
                ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm" 
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> Live Preview
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Structured Input Form */}
        <div className={`lg:col-span-6 space-y-6 ${activeTab === "preview" ? "hidden lg:block" : ""}`}>
          {/* Section 1: Personal Info */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Personal Details
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Full Name</label>
                <input
                  type="text"
                  value={details.personalInfo.fullName}
                  onChange={(e) => handlePersonalInfoChange("fullName", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Professional Title</label>
                <input
                  type="text"
                  value={details.personalInfo.title}
                  onChange={(e) => handlePersonalInfoChange("title", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Email Address</label>
                <input
                  type="email"
                  value={details.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange("email", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Phone Number</label>
                <input
                  type="text"
                  value={details.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange("phone", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Location (City, ST)</label>
                <input
                  type="text"
                  value={details.personalInfo.location}
                  onChange={(e) => handlePersonalInfoChange("location", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">Website Portfolio</label>
                <input
                  type="text"
                  value={details.personalInfo.website}
                  onChange={(e) => handlePersonalInfoChange("website", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">LinkedIn Link</label>
                <input
                  type="text"
                  value={details.personalInfo.linkedin}
                  onChange={(e) => handlePersonalInfoChange("linkedin", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">GitHub Link</label>
                <input
                  type="text"
                  value={details.personalInfo.github}
                  onChange={(e) => handlePersonalInfoChange("github", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Summary */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Professional Summary
            </h3>
            <textarea
              value={details.summary}
              onChange={(e) => setDetails(prev => ({ ...prev, summary: e.target.value }))}
              placeholder="State your career goals, key specialties, and general background metrics..."
              className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition resize-none"
            />
          </div>

          {/* Section 3: Experience */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Work Experience
              </h3>
              <button
                type="button"
                onClick={addExperience}
                className="px-2.5 py-1 text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/10 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-md border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Job
              </button>
            </div>

            {details.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl space-y-4 relative">
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-4 right-4 p-1 text-slate-400 hover:text-rose-500 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  title="Remove Job"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Job Placement #{index + 1}</h4>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Job Title</label>
                    <input
                      type="text"
                      value={exp.jobTitle}
                      placeholder="e.g. Frontend Engineer"
                      onChange={(e) => handleExperienceChange(exp.id, "jobTitle", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Company Name</label>
                    <input
                      type="text"
                      value={exp.company}
                      placeholder="e.g. Google"
                      onChange={(e) => handleExperienceChange(exp.id, "company", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Location</label>
                    <input
                      type="text"
                      value={exp.location}
                      placeholder="e.g. San Francisco, CA"
                      onChange={(e) => handleExperienceChange(exp.id, "location", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Start Date</label>
                      <input
                        type="text"
                        value={exp.startDate}
                        placeholder="e.g. Jun 2022"
                        onChange={(e) => handleExperienceChange(exp.id, "startDate", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">End Date</label>
                      <input
                        type="text"
                        value={exp.endDate}
                        disabled={exp.isCurrent}
                        placeholder="e.g. Present"
                        onChange={(e) => handleExperienceChange(exp.id, "endDate", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 disabled:bg-slate-100 dark:disabled:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`current-${exp.id}`}
                    checked={exp.isCurrent}
                    onChange={(e) => handleExperienceChange(exp.id, "isCurrent", e.target.checked)}
                    className="w-3.5 h-3.5 text-emerald-500 rounded border-slate-300 focus:ring-emerald-500"
                  />
                  <label htmlFor={`current-${exp.id}`} className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    I currently work in this role
                  </label>
                </div>

                {/* Bullets Highlight */}
                <div className="space-y-2 mt-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Achievements & Contributions</label>
                    <button
                      type="button"
                      onClick={() => addHighlight(exp.id)}
                      className="text-[10px] font-bold text-emerald-500 hover:underline flex items-center gap-0.5"
                    >
                      + Add Bullet
                    </button>
                  </div>

                  {exp.highlights.map((high, hIdx) => (
                    <div key={hIdx} className="flex gap-2">
                      <input
                        type="text"
                        value={high}
                        placeholder="e.g. Optimized bundle size by 40% reducing render latency..."
                        onChange={(e) => handleHighlightChange(exp.id, hIdx, e.target.value)}
                        className="flex-grow px-2.5 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                      />
                      {exp.highlights.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeHighlight(exp.id, hIdx)}
                          className="p-1 text-slate-400 hover:text-rose-500 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Section 4: Education */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Education History
              </h3>
              <button
                type="button"
                onClick={addEducation}
                className="px-2.5 py-1 text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/10 hover:bg-emerald-100 dark:hover:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-md border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-1 transition"
              >
                <Plus className="w-3.5 h-3.5" /> Add Degree
              </button>
            </div>

            {details.education.map((edu, idx) => (
              <div key={edu.id} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-xl space-y-3 relative">
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="absolute top-4 right-4 p-1 text-slate-400 hover:text-rose-500 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Degree #{idx + 1}</h4>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Degree/Major</label>
                    <input
                      type="text"
                      value={edu.degree}
                      placeholder="e.g. B.S. in Computer Science"
                      onChange={(e) => handleEducationChange(edu.id, "degree", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">School/College</label>
                    <input
                      type="text"
                      value={edu.school}
                      placeholder="e.g. Stanford University"
                      onChange={(e) => handleEducationChange(edu.id, "school", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Grade / GPA</label>
                    <input
                      type="text"
                      value={edu.grade || ""}
                      placeholder="e.g. 3.8 / 4.0 GPA"
                      onChange={(e) => handleEducationChange(edu.id, "grade", e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block mb-1">Start Year</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        placeholder="e.g. 2018"
                        onChange={(e) => handleEducationChange(edu.id, "startDate", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block mb-1">End Year</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        placeholder="e.g. 2022"
                        onChange={(e) => handleEducationChange(edu.id, "endDate", e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs focus:border-emerald-500 outline-none transition"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section 5: Skills */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Technical Stack Skills
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">Enter your technical skills separated by commas.</p>
            <textarea
              value={details.skills.join(", ")}
              onChange={(e) => setDetails(prev => ({ ...prev, skills: e.target.value.split(",").map(s => s.trim()).filter(Boolean) }))}
              placeholder="React, TypeScript, CSS Grid, Performance optimization, Node.js..."
              className="w-full h-24 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition resize-none"
            />
          </div>

          {/* Section 6: Certifications */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2 flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Certifications
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">Enter one certification per line.</p>
            <textarea
              value={details.certifications.join("\n")}
              onChange={(e) => setDetails(prev => ({ ...prev, certifications: e.target.value.split("\n").map(s => s.trim()).filter(Boolean) }))}
              placeholder="AWS Developer Accredit&#10;Google Cloud Professional Cloud Dev..."
              className="w-full h-24 p-3 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-100 text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition resize-none"
            />
          </div>
        </div>

        {/* Right Side: Academic / LaTeX Style Live PDF Canvas container */}
        <div className={`lg:col-span-6 space-y-6 ${activeTab === "edit" ? "hidden lg:block" : ""}`}>
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wide block">Standard A4 / Letter PDF Live Layout</span>
                {/* Zoom Slider Controls */}
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Zoom:</span>
                  <input 
                    type="range" 
                    min="40" 
                    max="120" 
                    value={zoom} 
                    onChange={(e) => setZoom(Number(e.target.value))} 
                    className="w-24 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-850 px-1.5 py-0.5 rounded">{zoom}%</span>
                </div>
              </div>
              
              <button
                onClick={exportPDF}
                disabled={isExporting}
                className="w-full sm:w-auto px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 text-white font-semibold text-xs rounded-xl transition shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 min-h-[40px]"
              >
                {isExporting ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Compiling PDF...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Export LaTeX PDF</span>
                  </>
                )}
              </button>
            </div>

            {/* LaTeX Style Canvas */}
            <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-x-auto bg-slate-100 dark:bg-slate-950 p-4 flex justify-start md:justify-center items-start">
              {/* Outer frame matching letter-page width */}
              <div 
                id="latex-resume-container" 
                className="letter-page p-12 text-slate-900 font-serif leading-relaxed text-left flex flex-col justify-between flex-shrink-0"
                style={{
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: "top left",
                  minWidth: "8.5in",
                  marginBottom: zoom < 100 ? `-${(1 - zoom / 100) * 11}in` : undefined,
                  marginRight: zoom < 100 ? `-${(1 - zoom / 100) * 8.5}in` : undefined,
                }}
              >
                <div>
                  {/* Personal Header */}
                  <div className="text-center border-b border-slate-350 pb-3 mb-4">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase">{details.personalInfo.fullName || "Your Full Name"}</h1>
                    <p className="text-xs text-slate-700 italic tracking-wide font-sans mt-0.5">{details.personalInfo.title || "Your Target Professional Title"}</p>
                    
                    <div className="mt-2 text-[10px] text-slate-600 font-sans flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
                      {details.personalInfo.email && <span>{details.personalInfo.email}</span>}
                      {details.personalInfo.phone && <span>• {details.personalInfo.phone}</span>}
                      {details.personalInfo.location && <span>• {details.personalInfo.location}</span>}
                    </div>

                    <div className="text-[9px] text-slate-500 font-sans flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mt-1">
                      {details.personalInfo.website && <span>Portfolio: {details.personalInfo.website}</span>}
                      {details.personalInfo.linkedin && <span>LinkedIn: {details.personalInfo.linkedin}</span>}
                      {details.personalInfo.github && <span>GitHub: {details.personalInfo.github}</span>}
                    </div>
                  </div>

                  {/* Summary */}
                  {details.summary && (
                    <div className="mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-350 pb-0.5 mb-1.5 font-sans">Professional Summary</h3>
                      <p className="text-[10.5px] text-slate-800 leading-normal">{details.summary}</p>
                    </div>
                  )}

                  {/* Experience */}
                  {details.experience.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-350 pb-0.5 mb-2 font-sans">Professional Experience</h3>
                      <div className="space-y-3">
                        {details.experience.map(exp => (
                          <div key={exp.id}>
                            <div className="flex justify-between items-baseline text-[11px] font-bold text-slate-900">
                              <div>
                                <span>{exp.jobTitle || "Untitled Position"}</span>
                                <span className="font-normal text-slate-500 italic"> at {exp.company || "Company Name"}</span>
                              </div>
                              <span className="text-[10px] font-sans text-slate-600">{exp.startDate} - {exp.endDate || (exp.isCurrent ? "Present" : "")}</span>
                            </div>
                            <div className="text-[9.5px] text-slate-500 font-sans italic mb-1">{exp.location}</div>
                            
                            <ul className="list-disc pl-4 space-y-1 text-[10.5px] text-slate-800">
                              {exp.highlights.map((bullet, idx) => (
                                bullet.trim() && <li key={idx}>{bullet}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {details.education.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-350 pb-0.5 mb-2 font-sans">Education History</h3>
                      <div className="space-y-2">
                        {details.education.map(edu => (
                          <div key={edu.id} className="flex justify-between items-baseline text-[10.5px] text-slate-800">
                            <div>
                              <span className="font-bold">{edu.degree || "Degree Title"}</span>
                              <span className="text-slate-600 italic"> — {edu.school}</span>
                              {edu.grade && <span className="text-slate-500"> ({edu.grade})</span>}
                            </div>
                            <span className="text-[9.5px] font-sans text-slate-600">{edu.startDate} - {edu.endDate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Grid */}
                  {details.skills.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-350 pb-0.5 mb-1.5 font-sans">Technical Expertise</h3>
                      <p className="text-[10.5px] text-slate-800">
                        <span className="font-bold font-sans text-[10px]">Languages & Utilities: </span>
                        {details.skills.join(", ")}
                      </p>
                    </div>
                  )}

                  {/* Certifications */}
                  {details.certifications.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-950 border-b border-slate-350 pb-0.5 mb-1.5 font-sans">Honors & Accreditations</h3>
                      <ul className="list-disc pl-4 text-[10.5px] text-slate-800 space-y-0.5">
                        {details.certifications.map((cert, idx) => (
                          <li key={idx}>{cert}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Secure footer credit (humble minimalist) */}
                <div className="text-[8px] text-center text-slate-400 font-sans border-t border-slate-200 pt-2 mt-4">
                  Compliant Academic Portfolio Structure • Exported via Career HQ 2026
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
