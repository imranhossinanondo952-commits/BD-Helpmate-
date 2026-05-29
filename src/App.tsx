import React, { useState, useEffect } from "react";
import { 
  Laptop, 
  Smartphone, 
  Terminal, 
  Layout, 
  Github, 
  ExternalLink, 
  Check, 
  Cpu, 
  BookOpen, 
  CheckCircle,
  HelpCircle
} from "lucide-react";
import PhoneEmulator from "./components/PhoneEmulator";
import DevCenter from "./components/DevCenter";
import { FinanceTransaction, BloodDonor, GoalPlan, RoutineTask } from "./types";
import { 
  initialDonors, 
  initialTransactions, 
  initialGoals, 
  initialRoutines 
} from "./data/mockData";

export default function App() {
  // Main view state for responsive top-level tabs (on mobile)
  const [workbenchTab, setWorkbenchTab] = useState<"emulator" | "dev">("emulator");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark";
  });

  // Global Sync States backed by LocalStorage
  const [transactions, setTransactions] = useState<FinanceTransaction[]>(() => {
    const saved = localStorage.getItem("bd_transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [donors, setDonors] = useState<BloodDonor[]>(() => {
    const saved = localStorage.getItem("bd_donors");
    return saved ? JSON.parse(saved) : initialDonors;
  });

  const [goals, setGoals] = useState<GoalPlan[]>(() => {
    const saved = localStorage.getItem("bd_goals");
    return saved ? JSON.parse(saved) : initialGoals;
  });

  const [routines, setRoutines] = useState<RoutineTask[]>(() => {
    const saved = localStorage.getItem("bd_routines");
    return saved ? JSON.parse(saved) : initialRoutines;
  });

  // Persist edits to localStorage
  useEffect(() => {
    localStorage.setItem("bd_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("bd_donors", JSON.stringify(donors));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem("bd_goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("bd_routines", JSON.stringify(routines));
  }, [routines]);

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Compute live Balance and today expenses across modules
  const totalBalance = transactions.reduce((sum, tx) => {
    if (tx.type === "income") return sum + tx.amount;
    return sum - tx.amount;
  }, 0);

  const todayStr = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
  const todayExpense = transactions.reduce((sum, tx) => {
    if (tx.type === "expense" && tx.date === todayStr) {
      return sum + tx.amount;
    }
    return sum;
  }, 0);

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
    }`} id="main-workspace-body">
      
      {/* GLOBAL BANNER HEAD PANEL */}
      <header className={`p-4 border-b ${
        isDarkMode ? "bg-slate-900/90 border-slate-800" : "bg-white border-slate-200"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-600 flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-teal-500/20">
              সে
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight flex items-center gap-2">
                Bangladesh Service Hub & Finance Studio
                <span className="text-[10px] bg-teal-500/10 text-teal-600 px-2.5 py-0.5 rounded-full font-bold">
                  Interactive Emulator
                </span>
              </h1>
              <p className="text-xs opacity-70">
                A gorgeous, production-grade sandbox showcasing comprehensive mobile app wireframes, SQL schemas and Flutter/React Native codes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status light indicators */}
            <div className="text-[11px] font-bold flex items-center gap-1.5 opacity-80">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>লোকাল টেস্ট বেড সচল (Live Sandbox)</span>
            </div>
            
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className={`p-2 rounded-xl border transition ${
                isDarkMode ? "border-slate-800 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE SECTION */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Mobile/Responsive View Toggle Header */}
        <div className="flex lg:hidden justify-center mb-6 bg-slate-200/50 dark:bg-slate-800/80 p-1.5 rounded-2xl max-w-sm mx-auto">
          <button
            onClick={() => setWorkbenchTab("emulator")}
            className={`flex-1 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition ${
              workbenchTab === "emulator" 
                ? "bg-teal-600 text-white shadow-sm" 
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            মোবাইল প্রিভিউ (App)
          </button>
          <button
            onClick={() => setWorkbenchTab("dev")}
            className={`flex-1 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition ${
              workbenchTab === "dev" 
                ? "bg-teal-600 text-white shadow-sm" 
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            <Terminal className="w-4 h-4" />
            ডেভেলপার রিসোর্স
          </button>
        </div>

        {/* 2-Column Responsive Layout: Left is Phone, Right is Dev tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: INTERACTIVE MOBILE EMULATOR (5 COLUMNS) */}
          <div className={`lg:col-span-5 flex flex-col items-center gap-4 ${
            workbenchTab === "emulator" ? "block" : "hidden lg:flex"
          }`} id="interactive-phone-column">
            
            <div className="relative">
              {/* Immersive Phone Frame Frame Shadows */}
              <div className="absolute inset-x-8 -bottom-4 h-8 bg-slate-950/20 blur-xl rounded-full"></div>
              
              <PhoneEmulator 
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
                totalBalance={totalBalance}
                todayExpense={todayExpense}
                transactions={transactions}
                setTransactions={setTransactions}
                donors={donors}
                setDonors={setDonors}
                goals={goals}
                setGoals={setGoals}
                routines={routines}
                setRoutines={setRoutines}
              />
            </div>

            {/* Quick Helper Guide Widget under Phone */}
            <div className={`w-[395px] p-4 rounded-2xl border text-xs text-center space-y-2 ${
              isDarkMode ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-200"
            }`}>
              <p className="font-extrabold text-teal-600 flex items-center justify-center gap-1">
                <Smartphone className="w-3.5 h-3.5" />
                ইন্টারেক্টিভ এমুলেটর টেস্টিং গাইড
              </p>
              <p className="opacity-75 leading-relaxed text-[11px]">
                উপরের হ্যান্ডসেটে সরাসরি রক্তদাতা রেজিস্ট্রেশন, বাজেট আপডেট বা গোল সঞ্চয় বাটনে চাপ দিয়ে রিয়েল-টাইমে পরিবর্তন রিভিও করতে পারেন। ডাটাবেজ আপডেট স্বয়ংক্রিয়ভাবে কার্যকর হবে।
              </p>
            </div>
          </div>

          {/* COLUMN 2: DEVELOPER PANELS AND CODES (7 COLUMNS) */}
          <div className={`lg:col-span-7 h-[880px] ${
            workbenchTab === "dev" ? "block" : "hidden lg:block"
          }`} id="development-workspace-column">
            <DevCenter />
          </div>

        </div>

      </main>

      {/* FOOTER METRICS CREDIT LINES */}
      <footer className={`mt-16 py-8 border-t text-center text-xs opacity-70 ${
        isDarkMode ? "bg-slate-900/40 border-slate-800" : "bg-white/60 border-slate-200"
      }`}>
        <p className="font-semibold text-slate-500">
          Comprehensive Bangladesh Helper & Budget Planner App Draft. Built for Imran Hossain.
        </p>
        <p className="text-[10px] mt-1 text-slate-400">
          Designed with Inter & SolaimanLipi. Rendered via React 19 & Tailwind CSS v4. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
