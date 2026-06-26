import React from "react";
import { 
  FileText, CheckCircle2, ShieldCheck, Zap, Sparkles, 
  Linkedin, ListFilter, FileSpreadsheet, Lock, ArrowRight, Star,
  Briefcase
} from "lucide-react";
import Logo from "./Logo";

interface LandingPageProps {
  onStart: (tab?: string) => void;
  onSelectPlan: (plan: "free" | "credits" | "pro") => void;
}

export default function LandingPage({ onStart, onSelectPlan }: LandingPageProps) {
  const features = [
    {
      icon: <FileText className="w-5 h-5 text-emerald-500" />,
      title: "ATS Deep Scanner",
      description: "Match your resume against any job description. Receive granular alignment scores, matched/missing keyword lists, and structural layout fixes instantly."
    },
    {
      icon: <FileSpreadsheet className="w-5 h-5 text-teal-500" />,
      title: "LaTeX Resume Builder",
      description: "Create stunning tech & academic resumes using a live side-by-side LaTeX style template. Export instant pixel-perfect PDFs from any web browser."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-indigo-500" />,
      title: "AI Cover Letter Writer",
      description: "Generate highly compelling, tailored cover letters that match your actual experience directly with your target company's job requirements."
    },
    {
      icon: <Linkedin className="w-5 h-5 text-blue-500" />,
      title: "LinkedIn Profile Optimizer",
      description: "Maximize recruiter view rates. Get AI-generated search-friendly profile headlines, captivating About sections, and a custom keyword roadmap."
    },
    {
      icon: <ListFilter className="w-5 h-5 text-amber-500" />,
      title: "Job Recommendations",
      description: "Auto-scan your current skills profile to find matching target roles. Review high-probability interview questions with custom preparation advice."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-purple-500" />,
      title: "100% Secure & Private",
      description: "Your resume, documents, and data are never sold or trained on. Process everything in a secure workspace with granular local storage protection."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      {/* Hero Section */}
      <header className="relative py-20 overflow-hidden bg-gradient-to-b from-slate-900 to-slate-850 text-white">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center mb-12">
            <Logo 
              iconClassName="w-8 h-8 text-[#7F77DD]" 
              textClassName="text-xl font-sans font-bold tracking-tight text-white uppercase"
            />
            <button 
              onClick={() => onStart("ats")}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition"
            >
              Access App
            </button>
          </div>

          <div className="text-center max-w-4xl mx-auto mt-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 text-xs font-semibold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
              <Zap className="w-3.5 h-3.5" /> AI-Powered Career Excellence Suite
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight leading-none mb-6">
              The Only{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
                ATS Scanner + LaTeX Builder
              </span>{" "}
              Built for Engineers
            </h1>
            
            <p className="text-slate-300 text-lg sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
              Stop settling for clumsy builders or blind scoring. Career HQ is the first workspace engineered for developers, CS students, and technical candidates to sync precise, keyword-targeted ATS scans directly with compile-ready LaTeX templates—a powerful, developer-first combination that platforms like Jobscan or Enhancv simply cannot deliver.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => onStart("ats")}
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
              >
                Start Free ATS Scan <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  const pricingSection = document.getElementById("pricing");
                  pricingSection?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 text-base font-semibold bg-slate-800 hover:bg-slate-750 text-white rounded-xl border border-slate-700 transition"
              >
                View Plans & Pricing
              </button>
            </div>

            {/* Micro proof bar */}
            <div className="mt-16 pt-8 border-t border-slate-800/60 flex flex-wrap justify-center items-center gap-8 text-slate-400 text-xs tracking-wider uppercase font-semibold">
              <span>Optimized for Taleo, Workday, and Lever ATS</span>
              <span className="hidden sm:inline text-slate-700">•</span>
              <span>100% ATS Compliant Layouts</span>
              <span className="hidden sm:inline text-slate-700">•</span>
              <span>Instant Overleaf-Style Compilation</span>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Bento Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
              Everything You Need in One Unified SaaS Suite
            </h2>
            <p className="text-slate-600 text-lg">
              Crafted meticulously to replace disjointed premium tools, subscription limits, and confusing manual formatting.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="p-8 bg-slate-50 border border-slate-100 rounded-2xl hover:shadow-xl hover:shadow-slate-100/50 transition duration-350 flex flex-col items-start"
              >
                <div className="p-3 bg-white border border-slate-100 rounded-xl shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-display font-bold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Panel */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-1 text-amber-500 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <p className="text-xl sm:text-2xl font-light text-slate-800 italic leading-relaxed mb-6">
            "I sent over 80 resumes with zero callbacks. After running it through this ATS analyzer and fixing my key skill gaps, I got 4 recruiter interviews in the next 10 days. The LaTeX builder is simply brilliant!"
          </p>
          <div className="font-semibold text-slate-900">Rohit Kumar S.</div>
          <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider">Frontend Engineer (Hired at FinTech Unicorn)</div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900 mb-4">
              Simple, Fully Transparent Pricing
            </h2>
            <p className="text-slate-600 text-lg">
              No hidden fees, no auto-renewal traps. Access exactly the level of career support you need today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="border border-slate-200 rounded-2xl bg-white shadow-sm hover:border-slate-300 transition flex flex-col">
              <div className="p-8 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wide">Free Tier</h3>
                <p className="text-slate-500 text-sm mt-1">Perfect for testing the tool</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-slate-900 font-display">$0</span>
                  <span className="text-slate-500 text-sm ml-1">/ forever</span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>3 Comprehensive AI Scans Total</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Full LaTeX Resume Visual Editor</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>View-only Live PDF Compilation</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-400">
                    <Lock className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>No LaTeX PDF Exporting</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-400">
                    <Lock className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>No Pro AI Cover Letter Generation</span>
                  </li>
                </ul>
                <button
                  onClick={() => {
                    onSelectPlan("free");
                    onStart("ats");
                  }}
                  className="w-full mt-8 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition text-center"
                >
                  Get Started Free
                </button>
              </div>
            </div>

            {/* Pro Tier (Featured) */}
            <div className="border-2 border-emerald-500 rounded-2xl bg-white shadow-xl relative flex flex-col transform md:scale-105 my-4 md:my-0 z-10">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                Most Popular
              </div>
              <div className="p-8 border-b border-slate-100 bg-emerald-500/5 rounded-t-2xl">
                <h3 className="text-lg font-bold text-slate-900 uppercase tracking-wide">Premium Pro</h3>
                <p className="text-emerald-700 text-sm mt-1">For active, serious job seekers</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-5xl font-extrabold text-slate-900 font-display">$19</span>
                  <span className="text-slate-500 text-sm ml-1">/ month</span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-slate-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="font-semibold">Unlimited ATS Deep Scans</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Unlimited PDF exports (html2pdf)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>AI Cover Letter Generator (Unlimited)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>LinkedIn Optimization & Headline tools</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Smart Job Recommendations & Prep QA</span>
                  </li>
                </ul>
                <button
                  onClick={() => {
                    onSelectPlan("pro");
                    onStart("ats");
                  }}
                  className="w-full mt-8 py-3.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold rounded-xl transition shadow-lg shadow-emerald-500/20 text-center"
                >
                  Upgrade to Pro Now
                </button>
              </div>
            </div>

            {/* Pay-as-you-go Credits */}
            <div className="border border-slate-200 rounded-2xl bg-white shadow-sm hover:border-slate-300 transition flex flex-col">
              <div className="p-8 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wide">Credit Bundle</h3>
                <p className="text-slate-500 text-sm mt-1">Pay-As-You-Go for single push</p>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-slate-900 font-display">$19</span>
                  <span className="text-slate-500 text-sm ml-1">/ 5 Credits</span>
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>5 Credits total (1 scan/download = 1 cr)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Access to Cover Letter Writer</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Unlimited LaTeX Editor live preview</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>LinkedIn headlines & keyword access</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-slate-400">
                    <Lock className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>No unlimited downloads / scans</span>
                  </li>
                </ul>
                <button
                  onClick={() => {
                    onSelectPlan("credits");
                    onStart("ats");
                  }}
                  className="w-full mt-8 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition text-center"
                >
                  Buy 5 Credits
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 text-xs py-12 border-t border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <Logo 
            iconClassName="w-5 h-5 text-[#7F77DD]" 
            textClassName="font-semibold tracking-wide uppercase text-slate-300"
          />
          <div>© 2026 Career HQ. All rights reserved. Built secure & offline-ready.</div>
        </div>
      </footer>
    </div>
  );
}
