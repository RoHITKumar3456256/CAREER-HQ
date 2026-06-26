import React, { useState, useEffect } from "react";
import { 
  FileText, Briefcase, Sparkles, Linkedin, FileSpreadsheet, 
  BarChart2, LogOut, User, Zap, Lock, Shield, Check, CreditCard, X, Menu 
} from "lucide-react";
import { UserProfile, SubscriptionState } from "./types";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import ATSAnalyzer from "./components/ATSAnalyzer";
import LaTeXBuilder from "./components/LaTeXBuilder";
import CoverLetterGenerator from "./components/CoverLetterGenerator";
import LinkedInOptimizer from "./components/LinkedInOptimizer";
import JobRecommendations from "./components/JobRecommendations";
import PremiumGate from "./components/PremiumGate";
import { AscentIcon } from "./components/Logo";
import { supabase, getSubscription, saveSubscription } from "./lib/supabase";


export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentTab, setCurrentTab] = useState<string>("ats");
  const [showAuth, setShowAuth] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingCheckout, setIsProcessingCheckout] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<"credits" | "pro" | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [subscription, setSubscription] = useState<SubscriptionState>({
    tier: "free",
    scansUsed: 0,
    scansLimit: 3,
    remainingCredits: 0,
    subscriptionActive: false
  });

  // Load user session on startup and setup state listener
  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        const user = session.user;
        const profile: UserProfile = {
          id: user.id,
          email: user.email || "",
          name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
          joinedDate: new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        };
        setCurrentUser(profile);
        localStorage.setItem("ats_current_user", JSON.stringify(profile));
        loadSubscription(user.id);
      } else {
        // Fallback to local user if session is not available
        const storedUser = localStorage.getItem("ats_current_user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setCurrentUser(parsedUser);
          loadSubscription(parsedUser.id);
        }
      }
    });

    // Listen for auth state changes
    const { data: { subscription: authSubscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        const user = session.user;
        const profile: UserProfile = {
          id: user.id,
          email: user.email || "",
          name: user.user_metadata?.full_name || user.email?.split("@")[0] || "User",
          joinedDate: new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        };
        setCurrentUser(profile);
        localStorage.setItem("ats_current_user", JSON.stringify(profile));
        loadSubscription(user.id);
      } else if (event === 'SIGNED_OUT') {
        setCurrentUser(null);
        localStorage.removeItem("ats_current_user");
      }
    });

    return () => {
      authSubscription.unsubscribe();
    };
  }, []);

  const loadSubscription = async (userId: string) => {
    const sub = await getSubscription(userId);
    setSubscription(sub);
  };

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    localStorage.setItem("ats_current_user", JSON.stringify(user));
    loadSubscription(user.id);
    setShowAuth(false);
    setCurrentTab("ats");
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    localStorage.removeItem("ats_current_user");
    setCurrentTab("ats");
  };

  // Tracks scan counts / downloads correctly
  const handleIncrementScan = async () => {
    if (!currentUser) return;
    
    let updated: SubscriptionState;
    setSubscription(prev => {
      updated = { ...prev };
      if (prev.tier === "free") {
        updated.scansUsed = prev.scansUsed + 1;
      } else if (prev.tier === "credits") {
        updated.remainingCredits = Math.max(0, prev.remainingCredits - 1);
        if (updated.remainingCredits === 0) {
          updated.tier = "free"; // fallback to free limits once credits spent
        }
      }
      // Save asynchronously to Supabase + localStorage fallback
      saveSubscription(currentUser.id, updated);
      return updated;
    });
  };

  // Load Razorpay script dynamically
  const loadRazorpayScript = () => {
    return new Promise<boolean>((resolve) => {
      if ((window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // Razorpay Checkout Transaction Callback
  const handleSimulateCheckout = async (plan: "credits" | "pro") => {
    if (!currentUser) {
      setShowAuth(true);
      return;
    }
    setCheckoutPlan(plan);
    setIsProcessingCheckout(true);
    setCheckoutSuccess(false);

    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      setIsProcessingCheckout(false);
      return;
    }

    const price = plan === "pro" ? 999 : 199;
    const razorpayKey = (import.meta as any).env.VITE_RAZORPAY_KEY_ID || "";

    if (!razorpayKey) {
      console.warn("Razorpay Key ID is not configured in environment variables (VITE_RAZORPAY_KEY_ID).");
    }

    const options = {
      key: razorpayKey,
      amount: price * 100, // Amount in paise
      currency: "INR",
      name: "Career HQ",
      description: plan === "pro" ? "Premium Monthly Pro Subscription" : "5 Scan Credits Bundle",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><circle cx='32' cy='32' r='22' fill='none' stroke='%23534AB7' stroke-width='3.5'/><path d='M 13 41 L 24 24 L 35 36 L 49 14' fill='none' stroke='%23534AB7' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/><circle cx='49' cy='14' r='4.5' fill='%23534AB7'/></svg>",
      handler: async function (response: any) {
        setIsProcessingCheckout(false);
        setCheckoutSuccess(true);

        let updatedSub: SubscriptionState;

        if (plan === "pro") {
          updatedSub = {
            tier: "pro",
            scansUsed: 0,
            scansLimit: 9999,
            remainingCredits: 0,
            subscriptionActive: true,
            stripeCustomerId: "rzp_" + response.razorpay_payment_id
          };
        } else {
          updatedSub = {
            tier: "credits",
            scansUsed: 0,
            scansLimit: 3,
            remainingCredits: (subscription.remainingCredits || 0) + 5,
            subscriptionActive: false
          };
        }

        await saveSubscription(currentUser.id, updatedSub);
        setSubscription(updatedSub);

        setTimeout(() => {
          setCheckoutSuccess(false);
          setShowPaymentModal(false);
        }, 1800);
      },
      prefill: {
        name: currentUser.name || "Career Builder",
        email: currentUser.email || "",
      },
      theme: {
        color: "#534AB7", // Purple matching the new Career HQ logo
      },
      modal: {
        ondismiss: function () {
          setIsProcessingCheckout(false);
        }
      }
    };

    try {
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Razorpay checkout error:", err);
      setIsProcessingCheckout(false);
    }
  };

  const handleShowPaymentModal = (plan?: "credits" | "pro") => {
    if (plan) {
      handleSimulateCheckout(plan);
    } else {
      setShowPaymentModal(true);
    }
  };

  // Direct start handler from LandingPage
  const handleStartApp = (tab?: string) => {
    if (tab) setCurrentTab(tab);
    if (!currentUser) {
      setShowAuth(true);
    }
  };

  // If user is logged out, show the beautiful landing and auth pages
  if (!currentUser) {
    if (showAuth) {
      return (
        <div className="min-h-screen relative">
          {/* Back to landing button */}
          <button 
            onClick={() => setShowAuth(false)}
            className="absolute top-6 left-6 z-20 px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition"
          >
            ← Back to Landing
          </button>
          <AuthPage onAuthSuccess={handleAuthSuccess} />
        </div>
      );
    }
    return (
      <LandingPage 
        onStart={handleStartApp} 
        onSelectPlan={(plan) => {
          setShowAuth(true);
        }} 
      />
    );
  }

  // Sidebar Dashboard Layout (Logged In)
  const navItems = [
    { id: "ats", icon: <BarChart2 className="w-4 h-4" />, label: "ATS Resume Scanner", shortLabel: "ATS Scanner" },
    { id: "latex", icon: <FileSpreadsheet className="w-4 h-4" />, label: "LaTeX Resume Builder", shortLabel: "Resume" },
    { id: "cover", icon: <Sparkles className="w-4 h-4" />, label: "AI Cover Letter", shortLabel: "Cover Letter" },
    { id: "linkedin", icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn Optimizer", shortLabel: "LinkedIn" },
    { id: "jobs", icon: <Briefcase className="w-4 h-4" />, label: "Job Recommendations", shortLabel: "Jobs" }
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
      {/* Mobile Sticky Navigation Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <AscentIcon className="w-8 h-8 text-[#7F77DD]" />
          <span className="font-display font-bold text-sm tracking-tight text-white uppercase">CAREER HQ</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-700 min-h-[44px] min-w-[44px] flex items-center justify-center transition"
          aria-label="Open navigation menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer (Backdrop + Content) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Sliding Body */}
          <aside className="relative flex flex-col justify-between w-72 max-w-[85vw] h-full bg-slate-900 p-4 text-white shadow-2xl z-50 animate-fade-in-left overflow-y-auto">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-2.5 py-3 border-b border-slate-800/60 mb-6">
                <div className="flex items-center gap-2">
                  <AscentIcon className="w-8 h-8 text-[#7F77DD]" />
                  <span className="font-display font-bold text-xs tracking-tight text-white uppercase">CAREER HQ</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-3 min-h-[44px] transition ${
                        isActive 
                          ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10" 
                          : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Footer */}
            <div className="space-y-4 border-t border-slate-800/80 pt-4 mt-6">
              {/* Pricing Gating Widget */}
              <div className="p-3.5 bg-slate-850/60 border border-slate-800 rounded-xl space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>Your Plan</span>
                  <span className="text-emerald-400">{subscription.tier}</span>
                </div>

                {subscription.tier === "free" && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300">Free Scans:</span>
                      <span className="font-semibold">{subscription.scansUsed} / {subscription.scansLimit}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(subscription.scansUsed / subscription.scansLimit) * 100}%` }} />
                    </div>
                    <button
                      onClick={() => {
                        setShowPaymentModal(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full py-2.5 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-50 text-emerald-400 hover:text-white rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 uppercase tracking-wide cursor-pointer min-h-[44px]"
                    >
                      <Zap className="w-3 h-3" /> Upgrade to Pro
                    </button>
                  </div>
                )}

                {subscription.tier === "credits" && (
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Remaining Credits:</span>
                      <span className="font-bold text-emerald-400">{subscription.remainingCredits}</span>
                    </div>
                    <button
                      onClick={() => {
                        setShowPaymentModal(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-755 text-slate-300 rounded-lg text-[9px] font-bold uppercase mt-2 tracking-wider border border-slate-700 cursor-pointer min-h-[44px]"
                    >
                      Add More Credits
                    </button>
                  </div>
                )}

                {subscription.tier === "pro" && (
                  <div className="space-y-1 text-[11px] text-slate-300">
                    <p className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Unlimited Pro Active
                    </p>
                    <p className="text-[9px] text-slate-500 mt-1">Next bill: July 24, 2026</p>
                  </div>
                )}
              </div>

              {/* User profile section */}
              <div className="flex items-center justify-between p-1">
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-8 h-8 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 flex-shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-200 truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-550 truncate">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    handleSignOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="p-2 text-slate-500 hover:text-rose-400 rounded-md hover:bg-slate-850 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Persistent Sidebar Navigation */}
      <aside className="hidden md:flex w-64 bg-slate-900 border-r border-slate-800 flex-col justify-between p-4 flex-shrink-0 text-white min-h-screen sticky top-0">
        <div>
          {/* Brand header */}
          <div className="flex items-center gap-2.5 px-2.5 py-4 mb-6">
            <AscentIcon className="w-10 h-10 text-[#7F77DD]" />
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full px-3.5 py-3 rounded-lg text-xs font-semibold flex items-center gap-3 transition ${
                    isActive 
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10" 
                      : "text-slate-400 hover:text-white hover:bg-slate-850"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-4 border-t border-slate-800/80 pt-4">
          {/* Pricing Gating Widget */}
          <div className="p-3.5 bg-slate-850/60 border border-slate-800 rounded-xl space-y-3">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Your Plan</span>
              <span className="text-emerald-400">{subscription.tier}</span>
            </div>

            {subscription.tier === "free" && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">Free Scans:</span>
                  <span className="font-semibold">{subscription.scansUsed} / {subscription.scansLimit}</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(subscription.scansUsed / subscription.scansLimit) * 100}%` }} />
                </div>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-2 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-lg text-[10px] font-bold transition flex items-center justify-center gap-1 uppercase tracking-wide cursor-pointer"
                >
                  <Zap className="w-3 h-3" /> Upgrade to Pro
                </button>
              </div>
            )}

            {subscription.tier === "credits" && (
              <div className="space-y-1 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Remaining Credits:</span>
                  <span className="font-bold text-emerald-400">{subscription.remainingCredits}</span>
                </div>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full py-1.5 bg-slate-800 hover:bg-slate-755 text-slate-300 rounded text-[9px] font-bold uppercase mt-2 tracking-wider border border-slate-700 cursor-pointer"
                >
                  Add More Credits
                </button>
              </div>
            )}

            {subscription.tier === "pro" && (
              <div className="space-y-1 text-[11px] text-slate-300">
                <p className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <Check className="w-3.5 h-3.5" /> Unlimited Pro Active
                </p>
                <p className="text-[9px] text-slate-500 mt-1">Next bill: July 24, 2026</p>
              </div>
            )}
          </div>

          {/* User profile section */}
          <div className="flex items-center justify-between p-1">
            <div className="flex items-center gap-2.5 truncate">
              <div className="w-8 h-8 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center text-slate-300 flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="truncate">
                <p className="text-xs font-bold text-slate-250 truncate">{currentUser.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
              </div>
            </div>
            <button
              onClick={handleSignOut}
              className="p-1.5 text-slate-500 hover:text-rose-400 rounded-md hover:bg-slate-850 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow w-full overflow-x-hidden min-h-[calc(100vh-65px)] md:min-h-screen pb-20 md:pb-0">
        {/* Render Active workspace modules */}
        {currentTab === "ats" && (
          <ATSAnalyzer 
            subscription={subscription} 
            onIncrementScan={handleIncrementScan}
            onShowPaymentModal={handleShowPaymentModal}
          />
        )}
        {currentTab === "latex" && (
          <LaTeXBuilder 
            userId={currentUser?.id}
            subscription={subscription} 
            onIncrementScan={handleIncrementScan}
            onShowPaymentModal={handleShowPaymentModal}
          />
        )}
        {currentTab === "cover" && (
          <CoverLetterGenerator 
            subscription={subscription} 
            onIncrementScan={handleIncrementScan}
            onShowPaymentModal={handleShowPaymentModal}
          />
        )}
        {currentTab === "linkedin" && (
          <LinkedInOptimizer 
            subscription={subscription} 
            onIncrementScan={handleIncrementScan}
            onShowPaymentModal={handleShowPaymentModal}
          />
        )}
        {currentTab === "jobs" && (
          <JobRecommendations 
            subscription={subscription} 
            onIncrementScan={handleIncrementScan}
            onShowPaymentModal={handleShowPaymentModal}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/60 dark:border-slate-800/60 shadow-lg px-2 py-2 pb-safe flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
                isActive 
                  ? "text-emerald-500 dark:text-emerald-400 scale-105" 
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              <div className={`p-1 rounded-lg transition-all ${isActive ? "bg-emerald-500/10" : ""}`}>
                {item.icon}
              </div>
              <span className={`text-[9px] font-bold mt-0.5 tracking-tight transition-all`}>
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Razorpay Payment Dialog Overlay */}
      {showPaymentModal && (
        <PremiumGate
          onUpgrade={handleSimulateCheckout}
          onClose={() => setShowPaymentModal(false)}
          isModal={true}
          isProcessing={isProcessingCheckout}
          success={checkoutSuccess}
        />
      )}
    </div>
  );
}
