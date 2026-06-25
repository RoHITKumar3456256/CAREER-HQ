import React from "react";
import { Lock, Zap, Shield, Sparkles, Check, CreditCard, X } from "lucide-react";
import Logo, { AscentIcon } from "./Logo";

interface PremiumGateProps {
  onUpgrade: (plan: "credits" | "pro") => void;
  onClose?: () => void;
  isModal?: boolean;
  title?: string;
  description?: string;
  isProcessing?: boolean;
  success?: boolean;
}

export default function PremiumGate({ 
  onUpgrade, 
  onClose,
  isModal = false,
  title, 
  description,
  isProcessing = false,
  success = false
}: PremiumGateProps) {
  // Use cohesive, polished copy for default or passed props
  const finalTitle = title || "Upgrade your Career Toolkit";
  const finalDescription = description || "Join thousands of software engineers, builders, and recruiters securing dream interviews using targeted high-impact optimization tools.";

  const content = (
    <div className="relative text-white font-sans max-w-4xl mx-auto">
      {/* Title / Description */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="flex justify-center mb-5">
          <Logo 
            iconClassName="w-12 h-12 text-[#7F77DD]" 
            textClassName="text-2xl font-sans font-bold tracking-tight text-white uppercase"
          />
        </div>
        <h3 id="premium-gate-title" className="text-xl font-display font-bold text-slate-200 flex items-center justify-center gap-2">
          {finalTitle}
        </h3>
        <p id="premium-gate-description" className="text-slate-400 text-sm mt-1.5 leading-relaxed">
          {finalDescription}
        </p>
      </div>

      {/* Core plans grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
        {/* Plan 1: 5 credits pay-as-you-go */}
        <div className="border border-slate-805 bg-slate-950/40 p-6 rounded-xl hover:border-slate-750 transition flex flex-col justify-between">
          <div>
            <h4 className="text-base font-bold text-slate-200">5 Scan Credits Bundle</h4>
            <p className="text-slate-500 text-xs mt-1">Pay once, use anytime</p>
            <div className="my-4 flex items-baseline">
              <span className="text-3xl font-extrabold text-white font-display">₹199</span>
              <span className="text-slate-500 text-xs ml-1">one-time payment</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400 border-t border-slate-850/80 pt-4 text-left">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>5 ATS deep scans or PDF exports</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>Custom AI cover letters generator</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>Full access to LaTeX templates editor</span>
              </li>
            </ul>
          </div>
          <button
            onClick={() => onUpgrade("credits")}
            disabled={isProcessing}
            className="w-full mt-6 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800 text-slate-200 text-xs font-bold rounded-lg transition text-center cursor-pointer"
          >
            Buy 5 Credits Bundle
          </button>
        </div>

        {/* Plan 2: Pro Subscription */}
        <div className="border-2 border-emerald-500 bg-slate-950/60 p-6 rounded-xl relative flex flex-col justify-between">
          <div className="absolute top-0 right-6 -translate-y-1/2 bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
            Best Value
          </div>
          <div>
            <h4 className="text-base font-bold text-white">Premium Monthly Pro</h4>
            <p className="text-emerald-400 text-xs mt-1">Unlimited career enhancement</p>
            <div className="my-4 flex items-baseline">
              <span className="text-3xl font-extrabold text-white font-display">₹999</span>
              <span className="text-slate-500 text-xs ml-1">/ month</span>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300 border-t border-slate-850/80 pt-4 text-left">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span className="font-semibold text-white">Unlimited scans & PDF exports</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>Unlimited AI cover letters writer</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>LinkedIn Headline & SEO tags optimizer</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" /> 
                <span>Smart Job recommendation match lists</span>
              </li>
            </ul>
          </div>
          <button
            onClick={() => onUpgrade("pro")}
            disabled={isProcessing}
            className="w-full mt-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/40 text-white text-xs font-bold rounded-lg transition text-center shadow-lg shadow-emerald-500/10 cursor-pointer"
          >
            Activate Pro Unlimited Access
          </button>
        </div>
      </div>

      {/* Processing overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-slate-900/95 z-20 flex flex-col items-center justify-center p-6 text-center rounded-xl animate-fade-in">
          <div className="relative w-16 h-16 flex items-center justify-center mb-4">
            <div className="absolute inset-0 border-4 border-[#7F77DD]/10 rounded-full" />
            <div className="absolute inset-0 border-4 border-[#7F77DD] border-t-transparent rounded-full animate-spin" />
            <AscentIcon className="w-6 h-6 text-[#7F77DD] animate-pulse" />
          </div>
          <p className="text-base font-bold text-white">Opening secure Razorpay checkout...</p>
          <p className="text-xs text-slate-400 mt-1 max-w-xs">Initializing checkout session parameters. Please do not close your browser tab.</p>
        </div>
      )}

      {/* Success overlay */}
      {success && (
        <div className="absolute inset-0 bg-slate-900/95 z-20 flex flex-col items-center justify-center p-6 text-center rounded-xl animate-fade-in">
          <div className="w-14 h-14 bg-[#7F77DD]/20 border border-[#7F77DD]/30 rounded-full flex items-center justify-center mb-4 text-[#7F77DD] animate-bounce">
            <AscentIcon className="w-8 h-8" />
          </div>
          <p className="text-lg font-bold text-white">Payment Completed Successfully!</p>
          <p className="text-xs text-slate-400 mt-1">Your account limits have been updated dynamically. Unlocking premium tools...</p>
        </div>
      )}

      {/* Security Bottom Ribbon */}
      <div className="border-t border-slate-850/80 pt-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
        <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-emerald-400" /> SSL SECURE 256-BIT ENCRYPTION</span>
        <span className="text-center sm:text-right">All payments are safely processed via Razorpay. Cancel anytime in account.</span>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
        <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl w-full max-w-4xl p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh]">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white hover:bg-slate-850 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          {content}
        </div>
      </div>
    );
  }

  // Inline styling matches premium dark layout inside standard container
  return (
    <div id="premium-gate-container" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden my-6">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      {content}
    </div>
  );
}
