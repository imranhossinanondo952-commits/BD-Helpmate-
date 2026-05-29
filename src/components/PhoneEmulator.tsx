import React, { useState, useEffect } from "react";
import { 
  Phone, 
  MapPin, 
  Heart, 
  Plus, 
  Search, 
  Wallet, 
  Check, 
  Bell, 
  TrendingUp, 
  MessageSquare, 
  Moon, 
  Sun, 
  CloudRain, 
  Award, 
  ChevronRight, 
  Grid, 
  Calendar, 
  Clock, 
  LogOut, 
  User, 
  Lock, 
  PhoneCall, 
  AlertTriangle,
  Sparkles,
  RefreshCw,
  Eye,
  Settings
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { emergencyContacts } from "../data/emergencyData";
import { 
  initialDonors, 
  initialTransactions, 
  initialGoals, 
  initialRoutines, 
  faqData, 
  motivationalQuotes, 
  weatherAlerts 
} from "../data/mockData";
import { 
  BloodDonor, 
  FinanceTransaction, 
  GoalPlan, 
  RoutineTask, 
  ChatMessage, 
  UserProfile 
} from "../types";

interface PhoneEmulatorProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  // Shared state triggers with parent for top-bar sync
  totalBalance: number;
  todayExpense: number;
  transactions: FinanceTransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<FinanceTransaction[]>>;
  donors: BloodDonor[];
  setDonors: React.Dispatch<React.SetStateAction<BloodDonor[]>>;
  goals: GoalPlan[];
  setGoals: React.Dispatch<React.SetStateAction<GoalPlan[]>>;
  routines: RoutineTask[];
  setRoutines: React.Dispatch<React.SetStateAction<RoutineTask[]>>;
}

export default function PhoneEmulator({
  isDarkMode,
  toggleDarkMode,
  totalBalance,
  todayExpense,
  transactions,
  setTransactions,
  donors,
  setDonors,
  goals,
  setGoals,
  routines,
  setRoutines,
}: PhoneEmulatorProps) {
  // Mobile Navigation States
  const [activeTab, setActiveTab] = useState<"emergency" | "blood" | "finance" | "goals" | "routine" | "chat">("finance");
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem("bd_user");
    return saved ? JSON.parse(saved) : { name: "ইমরান হোসেন (Imran)", phone: "01755-123456", email: "imran@gmail.com" };
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authTab, setAuthTab] = useState<"login" | "signup">("login");

  // Emergency Search State
  const [emergencySearch, setEmergencySearch] = useState("");
  const [emergencyType, setEmergencyType] = useState<"all" | "police" | "fire">("all");

  // Blood Donate State
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>("All");
  const [bloodSearchLocation, setBloodSearchLocation] = useState<string>("");
  const [isDonorRegisterOpen, setIsDonorRegisterOpen] = useState(false);
  // Reg Form
  const [donorName, setDonorName] = useState("");
  const [donorBlood, setDonorBlood] = useState("A+");
  const [donorContact, setDonorContact] = useState("");
  const [donorLocation, setDonorLocation] = useState("");
  const [donorLastDate, setDonorLastDate] = useState("2026-04-15");

  // Finance state
  const [txAmount, setTxAmount] = useState("");
  const [txType, setTxType] = useState<"income" | "expense">("expense");
  const [txCategory, setTxCategory] = useState("Food (খাবার খরচ)");
  const [txNote, setTxNote] = useState("");
  const [txHistoryOpen, setTxHistoryOpen] = useState(false);

  // Goals Planner State
  const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalTarget, setNewGoalTarget] = useState("");
  const [newGoalSaved, setNewGoalSaved] = useState("");
  const [newGoalCategory, setNewGoalCategory] = useState("Electronics (প্রযুক্তি)");
  const [newGoalTimeline, setNewGoalTimeline] = useState("সেপ্টেম্বর ২০২৬");
  const [newGoalNotes, setNewGoalNotes] = useState("");
  const [goalContributionAmount, setGoalContributionAmount] = useState("");
  const [contributingGoalId, setContributingGoalId] = useState<string | null>(null);

  // Routine tracker state
  const [isRoutineModalOpen, setIsRoutineModalOpen] = useState(false);
  const [newRoutineTime, setNewRoutineTime] = useState("০৮:০০");
  const [newRoutineName, setNewRoutineName] = useState("");
  const [newRoutineDays, setNewRoutineDays] = useState<string[]>(["Daily"]);

  // Chatbot State
  const [chatSearch, setChatSearch] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "m-1",
      sender: "bot",
      text: "আসসালামু আলাইকুম! আমি বাংলাদেশ ডিজিটাল সহায়ক চ্যাটবট। অ্যাপের ব্যবহার, টাকা জমানোর কৌশল বা যেকোনো প্রশ্ন জিজ্ঞাসা করতে নিচের যেকোনো FAQ প্রশ্নে ট্যাপ করুন অথবা মেসেজ লিখুন।",
      timestamp: "12:47"
    }
  ]);
  const [userCustomMessage, setUserCustomMessage] = useState("");

  // Push Reminders Simulation States
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  const [alertOpen, setAlertOpen] = useState(false);

  // Weather widget simulation index
  const [weatherIndex, setWeatherIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Auto trigger quotes and weather cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setWeatherIndex((prev) => (prev + 1) % weatherAlerts.length);
      setQuoteIndex((prev) => (prev + 1) % motivationalQuotes.length);
    }, 15000); // 15 seconds
    return () => clearInterval(interval);
  }, []);

  // Monitor routine tasks for triggering push reminders
  useEffect(() => {
    // We poll every 10 seconds to simulate a reminder system matching the current time
    // If a task is scheduled within a simulated environment or user adds, we can demo it!
    const timer = setInterval(() => {
      // Find a non-triggered routine, trigger it randomly as an app notification to show-off Module E!
      const pendingRoutines = routines.filter(r => !r.alertTriggered);
      if (pendingRoutines.length > 0 && Math.random() < 0.15) { // 15% chance to hit per check for demo vibrancy
        const randomRoutine = pendingRoutines[Math.floor(Math.random() * pendingRoutines.length)];
        
        // Mark as triggered to avoid double spam
        setRoutines(prev => prev.map(r => r.id === randomRoutine.id ? { ...r, alertTriggered: true } : r));
        
        // Trigger alert banner
        setActiveAlert(`রুটিন অ্যালার্ট: এটি "${randomRoutine.taskName}" করার সময় (${randomRoutine.time})!`);
        setAlertOpen(true);
        
        // Play subtle sound or console notice
        console.log(`[ALERT] Triggered routine alert: ${randomRoutine.taskName}`);
      }
    }, 12000);
    return () => clearInterval(timer);
  }, [routines, setRoutines]);

  // Auth Handling
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "signup") {
      if (!authName || !authPhone || !authEmail) return;
      const profile: UserProfile = { name: authName, phone: authPhone, email: authEmail };
      setCurrentUser(profile);
      localStorage.setItem("bd_user", JSON.stringify(profile));
    } else {
      // Direct mock login
      const profile: UserProfile = { name: "ইমরান হোসেন (Imran)", phone: "01755-123456", email: authEmail || "imran@gmail.com" };
      setCurrentUser(profile);
      localStorage.setItem("bd_user", JSON.stringify(profile));
    }
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("bd_user");
  };

  // Directory Search Filter
  const filteredContacts = emergencyContacts.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(emergencySearch.toLowerCase()) || 
                          c.location.toLowerCase().includes(emergencySearch.toLowerCase());
    const matchesType = emergencyType === "all" ? true : c.type === emergencyType;
    return matchesSearch && matchesType;
  });

  // Blood Filters
  const filteredDonors = donors.filter(d => {
    const matchesGroup = selectedBloodGroup === "All" ? true : d.bloodGroup === selectedBloodGroup;
    const matchesLocation = d.location.toLowerCase().includes(bloodSearchLocation.toLowerCase()) || 
                            d.name.toLowerCase().includes(bloodSearchLocation.toLowerCase());
    return matchesGroup && matchesLocation;
  });

  // Submit Blood Donor
  const handleRegisterDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !donorContact || !donorLocation) return;
    const newDonor: BloodDonor = {
      id: `bd-${Date.now()}`,
      name: donorName,
      bloodGroup: donorBlood,
      location: donorLocation,
      contactNumber: donorContact,
      lastDonationDate: donorLastDate
    };
    setDonors([newDonor, ...donors]);
    // Save to localStorage too if desired
    setIsDonorRegisterOpen(false);
    // clear form
    setDonorName("");
    setDonorContact("");
    setDonorLocation("");
  };

  // Submit Transaction
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(txAmount);
    if (!amountNum || amountNum <= 0) return;
    
    const newTx: FinanceTransaction = {
      id: `t-${Date.now()}`,
      type: txType,
      amount: amountNum,
      category: txCategory,
      note: txNote || `${txCategory} এন্ট্রি`,
      date: new Date().toISOString().split('T')[0] // today
    };

    setTransactions([newTx, ...transactions]);
    setTxAmount("");
    setTxNote("");
  };

  // Delete Transaction
  const handleDeleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Goal Planner Contribution
  const handleContributeToGoal = (id: string) => {
    setContributingGoalId(id);
    const goal = goals.find(g => g.id === id);
    if (goal) {
      setGoalContributionAmount("");
    }
  };

  const submitGoalContribution = () => {
    const contributionNum = parseFloat(goalContributionAmount);
    if (!contributionNum || contributionNum <= 0 || !contributingGoalId) return;

    setGoals(prev => prev.map(g => {
      if (g.id === contributingGoalId) {
        return {
          ...g,
          savedAmount: Math.min(g.targetBudget, g.savedAmount + contributionNum)
        };
      }
      return g;
    }));

    // Deduct from Balance as Expense!
    const targetGoal = goals.find(g => g.id === contributingGoalId);
    const newTx: FinanceTransaction = {
      id: `t-${Date.now()}`,
      type: "expense",
      amount: contributionNum,
      category: "Savings Goal Contribution",
      note: `সংরক্ষণ গোল: ${targetGoal?.title}`,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions([newTx, ...transactions]);

    setContributingGoalId(null);
    setGoalContributionAmount("");
  };

  // Submit Goal Creation
  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const budgetNum = parseFloat(newGoalTarget);
    const savedNum = parseFloat(newGoalSaved) || 0;
    if (!newGoalTitle || !budgetNum) return;

    const newGoal: GoalPlan = {
      id: `g-${Date.now()}`,
      title: newGoalTitle,
      targetBudget: budgetNum,
      savedAmount: Math.min(budgetNum, savedNum),
      category: newGoalCategory,
      timeline: newGoalTimeline,
      notes: newGoalNotes
    };

    setGoals([...goals, newGoal]);
    setIsGoalModalOpen(false);
    setNewGoalTitle("");
    setNewGoalTarget("");
    setNewGoalSaved("");
  };

  // Submit Routine Task
  const handleCreateRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoutineName) return;

    const newTask: RoutineTask = {
      id: `r-${Date.now()}`,
      time: newRoutineTime,
      taskName: newRoutineName,
      days: newRoutineDays,
      completed: false,
      alertTriggered: false
    };

    setRoutines([...routines, newTask]);
    setIsRoutineModalOpen(false);
    setNewRoutineName("");
  };

  // Trigger Chatbot FAQ
  const handleFaqTap = (faq: { question: string, answer: string }) => {
    const userMsg: ChatMessage = {
      id: `m-cust-${Date.now()}-u`,
      sender: "user",
      text: faq.question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const botMsg: ChatMessage = {
      id: `m-cust-${Date.now()}-b`,
      sender: "bot",
      text: faq.answer,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg, botMsg]);
  };

  // Chatbot custom post
  const handleCustomChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userCustomMessage.trim()) return;

    const userText = userCustomMessage.trim();
    const userMsg: ChatMessage = {
      id: `m-cust-${Date.now()}-u`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Find if it matches any FAQ keywords or general answers
    let replyText = "দুঃখিত, আমি আপনার প্রশ্নের সাথে মিলে যাওয়া FAQ খুঁজে পাইনি। অনুগ্রহ করে পাশে দেওয়া ১০টি সরাসরি সাজেস্টেড প্রশ্নে ক্লিক করুন তাৎক্ষণিক উত্তরের জন্য!";
    const query = userText.toLowerCase();

    if (query.includes("টাকা") || query.includes("ফিন্যান্স") || query.includes("সেভিং") || query.includes("আয়")) {
      replyText = "আর্থিক ব্যবস্থাপনা বিভাগে আপনার আয় এবং ব্যয় যুক্ত করুন। আমাদের প্রধান ফিন্যান্সিয়াল এডভাইস হলো: আয়ের অন্তত ১০-২০% অংশ সঞ্চয় করুন এবং সেই টাকা কোনো সম্পদ বৃদ্ধিকারী ফিক্সড বন্ড বা সঞ্চয়পত্রে দীর্ঘমেয়াদে খাটাতে চেষ্টা করুন।";
    } else if (query.includes("রক্ত") || query.includes("ব্লাড") || query.includes("রক্তদান")) {
      replyText = "রক্তদান মডিউলে গিয়ে আপনি ব্লাড গ্রুপ দিয়ে রক্তের প্রয়োজনীয় ডোনারদের খুঁজতে পারেন। নিজেও একজন ডোনার হিসেবে নিবন্ধিত হয়ে সমাজসেবায় এগিয়ে আসুন!";
    } else if (query.includes("পুলিশ") || query.includes("থানা") || query.includes("ফায়ার") || query.includes("জরুরী")) {
      replyText = "জরুরী ডিরেক্টরি মডিউলে বাংলাদেশ পুলিশ এবং ফায়ার সার্ভিসের থানাভিত্তিক ও স্টেশনভিত্তিক শত শত লাইভ মোবাইল নম্বর রয়েছে। জাতীয় জরুরি সেবা পেতে সরাসরি ৯৯৯ এ ট্রাই করার পরামর্শ রইল।";
    } else {
      // Fallback search match in faq database
      const matchedFaq = faqData.find(f => f.question.toLowerCase().includes(query) || f.answer.toLowerCase().includes(query));
      if (matchedFaq) {
        replyText = matchedFaq.answer;
      }
    }

    const botMsg: ChatMessage = {
      id: `m-cust-${Date.now()}-b`,
      sender: "bot",
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg, botMsg]);
    setUserCustomMessage("");
    
    // Auto scroll down in UI
    setTimeout(() => {
      const el = document.getElementById("chat-scroll-container");
      if (el) el.scrollTop = el.scrollHeight;
    }, 100);
  };

  // Darkmode specifics
  const containerThemeClass = isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900";
  const cardThemeClass = isDarkMode ? "bg-slate-900/95 border-slate-800 text-slate-100 placeholder-slate-500" : "bg-white border-slate-200 text-slate-900 placeholder-slate-400";
  const listHoverClass = isDarkMode ? "hover:bg-slate-800/60" : "hover:bg-slate-100/80";

  // Financial calculations
  const totalExpensePctOfIncome = totalBalance + todayExpense > 0 
    ? Math.min(100, Math.round((todayExpense / (totalBalance || 1)) * 100))
    : 0;

  // Pie chart stats calculation
  const categoriesMap: { [cat: string]: number } = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categoriesMap[t.category] = (categoriesMap[t.category] || 0) + t.amount;
    });

  const totalExpenseSum = Object.values(categoriesMap).reduce((sum, current) => sum + current, 0);

  return (
    <div className={`relative w-[395px] h-[812px] rounded-[55px] border-[12px] border-slate-800 shadow-2xl overflow-hidden flex flex-col font-sans transition-colors duration-300 ${containerThemeClass}`} id="sandbox-mobile-emulator">
      
      {/* PHONE SPECIFIC STATUS BAR */}
      <div className={`h-11 px-7 flex justify-between items-center text-xs font-semibold z-30 select-none ${isDarkMode ? "bg-slate-950 text-slate-200" : "bg-slate-100 text-slate-800"}`} id="emulator-notched-status-bar">
        <span>12:47</span>
        
        {/* Dynamic Physical Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl flex justify-center items-center">
          <div className="w-5 h-1.5 bg-slate-900 rounded-full mr-2"></div>
          <div className="w-2.5 h-2.5 bg-slate-900 rounded-full"></div>
        </div>

        <div className="flex items-center gap-1.5">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.17 19.59 10.53 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.4z"/></svg>
          <span className="text-[10px]">LTE</span>
          <div className="w-5 h-2.5 border border-current rounded-sm p-0.5 flex items-center">
            <div className="h-full w-4 bg-current rounded-2xs"></div>
          </div>
        </div>
      </div>

      {/* 1. APP HEADER & REAL-TIME BALANCES */}
      <div className={`p-4 pb-3 flex flex-col gap-2 shadow-sm border-b transition-colors z-20 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-teal-700 text-white border-teal-800"}`} id="emulator-internal-header">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <div className={`p-1.5 rounded-xl ${isDarkMode ? "bg-slate-800" : "bg-teal-600"}`}>
              <Sparkles className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="font-extrabold text-[15px] tracking-tight">BD Helpmate (সেবা)</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleDarkMode}
              className={`p-1.5 rounded-full transition ${isDarkMode ? "bg-slate-800 hover:bg-slate-700" : "bg-teal-600 hover:bg-teal-500"}`}
              title="থিম পরিবর্তন"
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5 text-yellow-400" /> : <Moon className="w-3.5 h-3.5 text-slate-100" />}
            </button>
            
            {currentUser ? (
              <div className="flex items-center gap-1" title="ইউজার প্রোফাইল">
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${isDarkMode ? "bg-emerald-500 text-slate-950" : "bg-teal-500 text-white border border-teal-300"}`}
                >
                  {currentUser.name.charAt(0)}
                </button>
                <button onClick={handleLogout} title="লগআউট" className="p-1 hover:text-red-300">
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => { setAuthTab("login"); setIsAuthModalOpen(true); }}
                className={`text-[11px] font-bold px-2 py-1 rounded-md transition ${isDarkMode ? "bg-emerald-500 text-slate-950" : "bg-white text-teal-700 border"}`}
              >
                লগইন
              </button>
            )}
          </div>
        </div>

        {/* Real-time Counter Badge Group */}
        <div className={`rounded-2xl p-2.5 flex justify-between items-center text-xs backdrop-blur-md ${isDarkMode ? "bg-slate-800/80 border border-slate-700" : "bg-teal-800/60 text-teal-50"}`}>
          <div className="flex flex-col">
            <span className="text-[10px] opacity-75">মোট ভারসাম্য (Balance)</span>
            <span className="font-bold text-[14px] flex items-center text-emerald-400">
              ৳ {totalBalance.toLocaleString("en-US")}
            </span>
          </div>
          <div className="h-6 w-px bg-current opacity-20"></div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] opacity-75">আজকের ব্যয় (Expense)</span>
            <span className="font-bold text-[14px] flex items-center text-rose-300">
              ৳ {todayExpense.toLocaleString("en-US")}
            </span>
          </div>
        </div>
      </div>

      {/* SIMULATED PUSH NOTIFICATION ALERT */}
      <AnimatePresence>
        {alertOpen && activeAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="absolute top-36 left-4 right-4 bg-emerald-600 text-white px-3 py-2.5 rounded-xl shadow-lg flex items-start gap-2 z-50 border border-emerald-400"
          >
            <Bell className="w-4 h-4 text-yellow-300 shrink-0 mt-0.5 animate-bounce" />
            <div className="flex-1">
              <p className="text-[11px] font-bold">স্মার্ট অ্যালার্ট সিস্টেম (Alert)</p>
              <p className="text-[10px] opacity-90 leading-tight">{activeAlert}</p>
            </div>
            <button 
              className="text-[10px] underline font-bold" 
              onClick={() => { setAlertOpen(false); }}
            >
              ঠিক আছে
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN APPLICATION CONTAINER (SCROLLABLE PORTION) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" id="emulator-main-viewport">
        {/* Render active module */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.15 }}
            className="space-y-4"
          >
            
            {/* MODULE A: EMERGENCY DIRECTORY */}
            {activeTab === "emergency" && (
              <div className="space-y-3">
                <div className="flex flex-col gap-1">
                  <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                    <PhoneCheckIcon className="w-4 h-4 text-red-500" />
                    জরুরী সেবামূলক ডিরেক্টরি (Emergency)
                  </h2>
                  <p className="text-[11px] opacity-75">বাংলাদেশে ফায়ার সার্ভিস স্টেশন ও পুলিশের থানা ভিত্তিক অফিসিয়াল কন্টাক্ট নম্বরসমূহ।</p>
                </div>

                {/* Filter Badges & Search Box */}
                <div className="flex flex-col gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-3 opacity-60" />
                    <input 
                      type="text" 
                      placeholder={emergencyType === "fire" ? "স্থানীয় ফায়ার সার্ভিস স্টেশনের নাম লিখুন..." : "স্থানীয় থানার নাম সার্চ করুন (মিরপুর থানা)..."}
                      value={emergencySearch}
                      onChange={(e) => setEmergencySearch(e.target.value)}
                      className={`w-full text-xs pl-8 pr-3 py-2 rounded-xl border outline-none font-medium focus:ring-1 focus:ring-teal-500 ${cardThemeClass}`}
                    />
                  </div>
                  <div className="flex gap-1.5">
                    {(["all", "fire", "police"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setEmergencyType(t)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition capitalize ${
                          emergencyType === t 
                            ? "bg-teal-600 text-white" 
                            : isDarkMode ? "bg-slate-800 text-slate-300" : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {t === "all" ? "সব (All)" : t === "fire" ? "ফায়ার সার্ভিস" : "পুলিশ নম্বর"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Directory Result List */}
                <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
                  {filteredContacts.length > 0 ? (
                    filteredContacts.map(c => (
                      <div 
                        key={c.id} 
                        className={`p-3 rounded-xl border transition flex flex-col gap-1.5 ${cardThemeClass} ${listHoverClass}`}
                      >
                        <div className="flex justify-between items-start">
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase ${
                            c.type === "fire" ? "bg-red-500/15 text-red-500" : "bg-blue-500/15 text-blue-500"
                          }`}>
                            {c.type === "fire" ? "ফায়ার সার্ভিস (Fire)" : "পুলিশ (Police)"}
                          </span>
                          <span className="text-[10px] opacity-60 flex items-center gap-0.5">
                            <MapPin className="w-2.5 h-2.5 text-teal-500" />
                            {c.location}
                          </span>
                        </div>
                        <h4 className="text-[11px] font-bold pr-4">{c.name}</h4>
                        <div className="flex gap-1.5 pt-1">
                          <a 
                            href={`tel:${c.number}`}
                            className="flex-1 bg-teal-600 text-white font-bold text-[10px] text-center py-1.5 rounded-lg hover:bg-teal-700 flex items-center justify-center gap-1"
                          >
                            <Phone className="w-3 h-3" />
                            কল করুন: {c.number}
                          </a>
                          {c.alternativeNumber && (
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(c.alternativeNumber || "");
                                setActiveAlert(`নম্বর কপিড: ${c.alternativeNumber}`);
                                setAlertOpen(true);
                              }}
                              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border text-center flex items-center ${isDarkMode ? "border-slate-800 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"}`}
                              title="কপি করুন"
                            >
                              কপি
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 opacity-60 text-xs">
                      দুঃখিত! অনুসন্ধান অনুযায়ী কোনো জরুরি নম্বর পাওয়া যায়নি।
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODULE B: BLOOD DONATION */}
            {activeTab === "blood" && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                      <Heart className="w-4 h-4 text-red-500 shrink-0" />
                      রক্তদান ও সেবা (Blood Donate)
                    </h2>
                    <p className="text-[11px] opacity-75">রক্তের গ্রুপ ও এলাকা অনুযায়ী রেজিস্টার ডোনারদের সাথে যোগাযোগ করুন।</p>
                  </div>
                  <button
                    onClick={() => setIsDonorRegisterOpen(!isDonorRegisterOpen)}
                    className="bg-red-500 hover:bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 shrink-0"
                  >
                    <Plus className="w-3 h-3" />
                    রেজিস্টার
                  </button>
                </div>

                {/* Addition Form Card */}
                {isDonorRegisterOpen && (
                  <form onSubmit={handleRegisterDonor} className={`p-3 rounded-xl border flex flex-col gap-2 relative ${cardThemeClass}`}>
                    <h3 className="text-xs font-bold border-b pb-1 text-red-500">নতুন রক্তদাতা নিবন্ধন</h3>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] block opacity-70 mb-0.5">নাম (Name)</label>
                          <input 
                            type="text" 
                            required
                            placeholder="ইমরান রহমান"
                            value={donorName}
                            onChange={(e) => setDonorName(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] block opacity-70 mb-0.5">রক্তের গ্রুপ</label>
                          <select 
                            value={donorBlood} 
                            onChange={(e) => setDonorBlood(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          >
                            {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(g => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] block opacity-70 mb-0.5">মোবাইল নম্বর</label>
                          <input 
                            type="tel" 
                            required
                            placeholder="01712-XXXXXX"
                            value={donorContact}
                            onChange={(e) => setDonorContact(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] block opacity-70 mb-0.5">এলাকা ও জেলা</label>
                          <input 
                            type="text" 
                            required
                            placeholder="মিরপুর, ঢাকা"
                            value={donorLocation}
                            onChange={(e) => setDonorLocation(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] block opacity-70 mb-0.5">শেষ রক্তদান</label>
                          <input 
                            type="date" 
                            value={donorLastDate}
                            onChange={(e) => setDonorLastDate(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div className="flex items-end">
                          <button 
                            type="submit"
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-1.5 rounded-md"
                          >
                            দাখিল করুন
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                )}

                {/* Filters Row */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] block opacity-60 mb-0.5 font-bold">গ্রুপ ফিল্টার (Blood Group)</label>
                    <select 
                      value={selectedBloodGroup} 
                      onChange={(e) => setSelectedBloodGroup(e.target.value)}
                      className={`w-full text-[10px] p-1.5 rounded-lg border outline-none ${cardThemeClass}`}
                    >
                      <option value="All">All Groups (সব গ্রুপ)</option>
                      {["O+", "A+", "B+", "AB+", "O-", "A-", "B-", "AB-"].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] block opacity-60 mb-0.5 font-bold">এলাকা দিয়ে খুঁজুন (Location)</label>
                    <input 
                      type="text" 
                      placeholder="মিরপুর/সোনাডাঙ্গা"
                      value={bloodSearchLocation}
                      onChange={(e) => setBloodSearchLocation(e.target.value)}
                      className={`w-full text-[10px] p-1.5 rounded-lg border outline-none ${cardThemeClass}`}
                    />
                  </div>
                </div>

                {/* Donor Register Display */}
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                  {filteredDonors.length > 0 ? (
                    filteredDonors.map(donor => (
                      <div 
                        key={donor.id} 
                        className={`p-3 rounded-xl border transition flex items-center justify-between gap-2 ${cardThemeClass}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-red-500/10 text-red-500 font-extrabold text-xs flex items-center justify-center shrink-0 border border-red-500/20">
                            {donor.bloodGroup}
                          </div>
                          <div>
                            <h4 className="text-[11px] font-extrabold">{donor.name}</h4>
                            <p className="text-[10px] opacity-75 flex items-center gap-0.5 pt-0.5">
                              <MapPin className="w-2.5 h-2.5 text-teal-600 shrink-0" />
                              {donor.location}
                            </p>
                            <p className="text-[9px] opacity-60">শেষ রক্তদান: {donor.lastDonationDate || "কখনো নয়"}</p>
                          </div>
                        </div>
                        <a 
                          href={`tel:${donor.contactNumber}`} 
                          className="p-2 rounded-xl bg-teal-50 text-teal-800 hover:bg-teal-100 flex items-center justify-center border border-teal-200"
                        >
                          <Phone className="w-3.5 h-3.5 text-teal-600" />
                        </a>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 opacity-60 text-xs">
                      দুঃখিত! এই গ্রুপে বা এলাকায় কোনো রক্তদাতা নিবন্ধিত নেই।
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODULE C: PERSONAL FINANCE TRACKER & CHARTS */}
            {activeTab === "finance" && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                      <Wallet className="w-4 h-4 text-emerald-500" />
                      ব্যক্তিগত হিসাব ও বাজেট ট্র্যাকার
                    </h2>
                    <p className="text-[11px] opacity-75">দৈনিক আয় এবং ব্যয়ের নিখুঁত হিসাব রাখুন ও ভিজ্যুয়াল গ্রাফ রিভিও করুন।</p>
                  </div>
                  <button 
                    onClick={() => setTxHistoryOpen(!txHistoryOpen)}
                    className="text-[10px] font-bold px-2 py-1 bg-teal-100 text-teal-800 rounded-lg shrink-0 flex items-center gap-0.5"
                  >
                    <Eye className="w-3 h-3" />
                    {txHistoryOpen ? "সংক্ষেপ" : "বিবরণ"}
                  </button>
                </div>

                {/* EXPEDIENT INPUT CARD */}
                {!txHistoryOpen ? (
                  <form onSubmit={handleAddTransaction} className={`p-3.5 rounded-xl border flex flex-col gap-2.5 shadow-sm ${cardThemeClass}`}>
                    <span className="text-[11px] font-bold text-teal-700 flex items-center gap-1">
                      <Plus className="w-3.5 h-3.5" />
                      নতুন হিসাব সংরক্ষণ
                    </span>
                    
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => { setTxType("income"); setTxCategory("Salary (মাসিক বেতন)"); }}
                        className={`flex-1 text-[11px] font-extrabold py-1.5 rounded-lg border transition ${
                          txType === "income" 
                            ? "bg-emerald-500/10 border-emerald-500 text-emerald-500" 
                            : "bg-transparent border-slate-300 opacity-60"
                        }`}
                      >
                        আয় (+)
                      </button>
                      <button
                        type="button"
                        onClick={() => { setTxType("expense"); setTxCategory("Food (খাবার খরচ)"); }}
                        className={`flex-1 text-[11px] font-extrabold py-1.5 rounded-lg border transition ${
                          txType === "expense" 
                            ? "bg-rose-500/10 border-rose-500 text-rose-500" 
                            : "bg-transparent border-slate-300 opacity-60"
                        }`}
                      >
                        ব্যয় (-)
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[9px] opacity-70 mb-0.5 block">টাকার পরিমাণ (TK)</label>
                        <input 
                          type="number" 
                          required
                          placeholder="৳ ৫০০"
                          value={txAmount}
                          onChange={(e) => setTxAmount(e.target.value)}
                          className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                        />
                      </div>
                      <div>
                        <label className="text-[9px] opacity-70 mb-0.5 block">ক্যাটেগরি</label>
                        <select 
                          value={txCategory} 
                          onChange={(e) => setTxCategory(e.target.value)}
                          className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                        >
                          {txType === "income" ? (
                            <>
                              <option value="Salary (মাসিক বেতন)">Salary (বেতন)</option>
                              <option value="Freelancing (মুক্তপেশা)">Freelancing (মুক্তপেশা)</option>
                              <option value="Investments (বিনিয়োগ)">Investments (বিনিয়োগ রিফান্ড)</option>
                              <option value="Others (অন্যান্য)">Others (অন্যান্য)</option>
                            </>
                          ) : (
                            <>
                              <option value="Food (খাবার খরচ)">Food (খাবার খরচ)</option>
                              <option value="Rent (বাসা ভাড়া)">Rent (বাসা ভাড়া)</option>
                              <option value="Utilities (বিল)">Utilities (ইউটিলিটি বিল)</option>
                              <option value="Medical (চিকিৎসা)">Medical (চিকিৎসা ও ওষুধ)</option>
                              <option value="Education (শিক্ষা)">Education (শিক্ষা ও বইপত্র)</option>
                              <option value="Entertainment (বিনোদন)">Entertainment (বিনোদন/ভ্রমণ)</option>
                              <option value="Others (অন্যান্য)">Others (অন্যান্য)</option>
                            </>
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] opacity-70 mb-0.5 block">নোট বা বিবরণ</label>
                      <input 
                        type="text" 
                        placeholder="বাজার খরচ বা বন্ধুদের চা খাওয়ানো..."
                        value={txNote}
                        onChange={(e) => setTxNote(e.target.value)}
                        className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2 rounded-lg transition"
                    >
                      সাবমিট করুন
                    </button>
                  </form>
                ) : (
                  // HISTORY LIST
                  <div className={`p-3 rounded-xl border flex flex-col gap-2 ${cardThemeClass}`}>
                    <span className="text-[11px] font-bold border-b pb-1">লেনদেন ইতিহাস (History)</span>
                    <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                      {transactions.map(t => (
                        <div key={t.id} className="flex justify-between items-center text-[10px] p-1.5 rounded border border-dashed border-slate-200 hover:bg-slate-50">
                          <div className="flex flex-col">
                            <span className="font-bold">{t.note}</span>
                            <span className="opacity-60">{t.category} | {t.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`font-bold ${t.type === "income" ? "text-emerald-500" : "text-rose-500"}`}>
                              {t.type === "income" ? "+" : "-"} ৳ {t.amount}
                            </span>
                            <button onClick={() => handleDeleteTransaction(t.id)} className="text-red-500 hover:text-red-700">×</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* EXTREMELY POLISHED CUSTOM DYNAMIC SVG CHART (Income vs Expense comparing) */}
                <div className={`p-3.5 rounded-xl border flex flex-col gap-3 ${cardThemeClass}`} id="emulator-analytics-visual-graph">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-extrabold uppercase opacity-80 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
                      বাজেট বিশ্লেষণ (Pie & Bar Metric charts)
                    </span>
                    {totalExpensePctOfIncome >= 70 && (
                      <span className="text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-extrabold animate-pulse">
                        ⚠️ বাজেট সংকট সতর্কবাণী!
                      </span>
                    )}
                  </div>

                  {/* 2 Way Charts: Left is radial SVG circular percentage consumed, Right is Category breakdown */}
                  <div className="grid grid-cols-5 gap-3 items-center">
                    
                    {/* Ring Circle Gauge */}
                    <div className="col-span-2 flex flex-col items-center justify-center">
                      <div className="relative w-20 h-20">
                        {/* Underlay Circle */}
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-slate-200 stroke-current"
                            strokeWidth="3.5"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          {/* Colored percentage consumed fill path */}
                          <motion.path
                            initial={{ strokeDasharray: "0 100" }}
                            animate={{ strokeDasharray: `${totalExpensePctOfIncome} 100` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`${totalExpensePctOfIncome > 75 ? "text-red-500" : "text-emerald-500"} stroke-current`}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                          <span className="text-xs font-extrabold text-teal-600">{totalExpensePctOfIncome}%</span>
                          <span className="text-[7px] opacity-70 mt-0.5">খরচ সীম</span>
                        </div>
                      </div>
                      <span className="text-[8px] text-center opacity-60 mt-1 font-semibold">খরচের অনুপাত</span>
                    </div>

                    {/* Horizontal Bar breakdown charts */}
                    <div className="col-span-3 space-y-1.5 self-center">
                      <div className="text-[9px] font-bold opacity-75 border-b pb-0.5 mb-1 flex justify-between">
                        <span>ব্যয় বিভাগ</span>
                        <span>টাকা</span>
                      </div>
                      {Object.keys(categoriesMap).length > 0 ? (
                        Object.entries(categoriesMap).slice(0, 3).map(([cat, val], idx) => {
                          const pct = Math.round((val / (totalExpenseSum || 1)) * 100);
                          const barColors = ["bg-rose-500", "bg-amber-500", "bg-blue-500"];
                          return (
                            <div key={cat} className="space-y-0.5">
                              <div className="flex justify-between items-center text-[8.5px]">
                                <span className="font-medium truncate max-w-[70px]">{cat.split(" ")[0]}</span>
                                <span className="font-bold opacity-90">৳ {val} ({pct}%)</span>
                              </div>
                              <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  className={`h-full ${barColors[idx % barColors.length]}`}
                                />
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-[9px] opacity-60 py-2">
                          বিভাগীয় চার্ট দেখতে ব্যয় যোগ করুন।
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Ledger mini row */}
                  <div className="text-[9px] flex justify-between bg-slate-100 p-1.5 rounded-lg text-slate-800">
                    <span>আজকের দৈনিক বরাদ্দ: <strong>৳ ৩,০০০</strong></span>
                    <span>সঞ্চয় রেট: <strong className="text-emerald-600">উত্তম (+৪০%)</strong></span>
                  </div>
                </div>
              </div>
            )}

            {/* MODULE D: GOAL PLANNER */}
            {activeTab === "goals" && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                      <Award className="w-4 h-4 text-emerald-500" />
                      আমার লক্ষ্য ও পরিকল্পনা (My Goals)
                    </h2>
                    <p className="text-[11px] opacity-75">আর্থিক লক্ষ্য যেমন: বাড়ি তৈরি, পড়াশোনা বা আপদকালীন সঞ্চয় ট্র্যাকার।</p>
                  </div>
                  <button 
                    onClick={() => setIsGoalModalOpen(!isGoalModalOpen)}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-[10px] px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 shrink-0"
                  >
                    <Plus className="w-3 h-3" />
                    পরিকল্পনা
                  </button>
                </div>

                {/* Create Goal Form */}
                {isGoalModalOpen && (
                  <form onSubmit={handleCreateGoal} className={`p-3 rounded-xl border flex flex-col gap-2 ${cardThemeClass}`}>
                    <h3 className="text-xs font-bold border-b pb-1 text-teal-600">নতুন পরিকল্পনা যুক্ত করুন</h3>
                    <div className="space-y-2">
                      <div>
                        <label className="text-[9px] opacity-70 mb-0.5 block">পরিকল্পনার নাম</label>
                        <input 
                          type="text" 
                          required
                          placeholder="দোকান সম্প্রসারণ / বাড়ি বানানো"
                          value={newGoalTitle}
                          onChange={(e) => setNewGoalTitle(e.target.value)}
                          className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] opacity-70 mb-0.5 block">টার্গেট বাজেট (৳)</label>
                          <input 
                            type="number" 
                            required
                            placeholder="১,৫০,০০০"
                            value={newGoalTarget}
                            onChange={(e) => setNewGoalTarget(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] opacity-70 mb-0.5 block">বর্তমান সঞ্চয় (৳)</label>
                          <input 
                            type="number" 
                            placeholder="২০,০০০"
                            value={newGoalSaved}
                            onChange={(e) => setNewGoalSaved(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] opacity-70 mb-0.5 block">টার্গেট মেয়াদ</label>
                          <input 
                            type="text" 
                            placeholder="ডিসেম্বর ২০২৬"
                            value={newGoalTimeline}
                            onChange={(e) => setNewGoalTimeline(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div className="flex items-end">
                          <button 
                            type="submit"
                            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-1.5 rounded-md whitespace-nowrap"
                          >
                            দাখিল করুন
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                )}

                {/* Goals Progress list */}
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {goals.map(g => {
                    const percent = Math.min(100, Math.round((g.savedAmount / g.targetBudget) * 100));
                    return (
                      <div key={g.id} className={`p-3.5 rounded-xl border flex flex-col gap-2 ${cardThemeClass}`}>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[8px] bg-teal-500/10 text-teal-600 font-bold px-1.5 py-0.5 rounded-sm mr-1">
                              {g.category}
                            </span>
                            <span className="text-[9px] opacity-60">টার্গেট: {g.timeline}</span>
                          </div>
                          
                          {/* Contribute triggers popup contribution inline */}
                          {contributingGoalId === g.id ? (
                            <div className="flex items-center gap-1">
                              <input 
                                type="number" 
                                placeholder="টাকা" 
                                value={goalContributionAmount}
                                onChange={(e) => setGoalContributionAmount(e.target.value)}
                                className="w-14 text-[9px] p-1 border rounded"
                              />
                              <button onClick={submitGoalContribution} className="p-1 bg-emerald-500 text-white rounded"><Check className="w-2.5 h-2.5" /></button>
                              <button onClick={() => setContributingGoalId(null)} className="p-1 bg-slate-300 text-slate-800 rounded">×</button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => handleContributeToGoal(g.id)}
                              className="text-[9px] font-bold text-emerald-600 border border-emerald-500 px-1.5 py-0.5 rounded-lg hover:bg-emerald-50"
                            >
                              + সঞ্চয়
                            </button>
                          )}
                        </div>

                        <h4 className="text-[11.5px] font-extrabold text-ellipsis overflow-hidden">{g.title}</h4>
                        
                        {/* Progressive Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[9px] font-bold opacity-80">
                            <span>৳ {g.savedAmount.toLocaleString("en-US")} সঞ্চিত</span>
                            <span>টার্গেট: ৳ {g.targetBudget.toLocaleString("en-US")} ({percent}%)</span>
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${percent}%` }}
                              className="h-full bg-emerald-500"
                            />
                          </div>
                        </div>

                        {g.notes && <p className="text-[9.5px] opacity-60 italic">{g.notes}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE E: DAILY ROUTINE TRACKER & ALARMS */}
            {activeTab === "routine" && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      দৈনন্দিন কাজের রুটিন (Routine Planner)
                    </h2>
                    <p className="text-[11px] opacity-75">দিনের নির্দিষ্ট সময়সূচী সাজান; কাজের সময় মনে করিয়ে দেবে অ্যালার্ট এলার্ম!</p>
                  </div>
                  <button 
                    onClick={() => setIsRoutineModalOpen(!isRoutineModalOpen)}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-[10px] px-2.5 py-1.5 rounded-lg flex items-center gap-0.5 shrink-0"
                  >
                    <Plus className="w-3 h-3" />
                    রুটিন
                  </button>
                </div>

                {/* Form addition */}
                {isRoutineModalOpen && (
                  <form onSubmit={handleCreateRoutine} className={`p-3 rounded-xl border flex flex-col gap-2 ${cardThemeClass}`}>
                    <h3 className="text-xs font-bold border-b pb-1 text-teal-600">নতুন কাজের সূচি</h3>
                    <div className="space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1">
                          <label className="text-[9px] opacity-70 mb-0.5 block">সময় (HH:MM)</label>
                          <input 
                            type="text" 
                            required
                            placeholder="১৮:৩০"
                            value={newRoutineTime}
                            onChange={(e) => setNewRoutineTime(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="text-[9px] opacity-70 mb-0.5 block">কাজের বিবরণ</label>
                          <input 
                            type="text" 
                            required
                            placeholder="আজকের খরচের হিসাব আপডেট..."
                            value={newRoutineName}
                            onChange={(e) => setNewRoutineName(e.target.value)}
                            className={`w-full text-xs p-1.5 rounded-md border outline-none ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-300"}`}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center bg-slate-100 p-1.5 rounded-md">
                        <span className="text-[9px] text-slate-700">ডিফল্ট এলার্ম:</span>
                        <span className="text-[9px] font-bold text-teal-700 bg-teal-50 px-1 rounded">সক্রিয় (Active)</span>
                        <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-[10px] px-3 py-1 rounded">
                          নিশ্চিত
                        </button>
                      </div>
                    </div>
                  </form>
                )}

                {/* Routine grid display */}
                <div className={`rounded-xl border ${cardThemeClass}`}>
                  <div className="grid grid-cols-12 text-[10px] uppercase font-extrabold tracking-tight opacity-75 border-b p-2 leading-none bg-slate-100 dark:bg-slate-800">
                    <span className="col-span-3 text-center">সময়</span>
                    <span className="col-span-7 pl-1">কাজ</span>
                    <span className="col-span-2 text-center">স্ট্যাটাস</span>
                  </div>
                  
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[300px] overflow-y-auto">
                    {routines.map(r => (
                      <div key={r.id} className="grid grid-cols-12 items-center p-2.5 text-xs">
                        <div className="col-span-3 text-center font-bold text-teal-600 font-mono">
                          {r.time}
                        </div>
                        <div className={`col-span-7 pl-1 font-medium select-none truncate ${r.completed ? "line-through opacity-50" : ""}`}>
                          {r.taskName}
                        </div>
                        <div className="col-span-2 flex justify-center">
                          <button
                            onClick={() => {
                              setRoutines(prev => prev.map(item => item.id === r.id ? { ...item, completed: !item.completed } : item));
                            }}
                            className={`p-1.5 rounded-full transition ${
                              r.completed ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-400 hover:bg-emerald-50"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trigger Manual Simulate Notice Button */}
                <button 
                  onClick={() => {
                    const r = routines[Math.floor(Math.random() * routines.length)];
                    setActiveAlert(`রুটিন অ্যালার্ট (সিমিউলেশন): এটি "${r.taskName}" করার সময় (${r.time})!`);
                    setAlertOpen(true);
                  }}
                  className="w-full text-[10px] font-bold text-center py-2 border border-dashed rounded-lg flex items-center justify-center gap-1 text-teal-600 hover:bg-teal-50"
                >
                  <Clock className="w-3.5 h-3.5 text-teal-500 animate-spin" />
                  ঘড়ির এলার্ম ট্রিগার টেস্ট করুন
                </button>
              </div>
            )}

            {/* MODULE F: INTERACTIVE FAQ CHATBOT */}
            {activeTab === "chat" && (
              <div className="space-y-3 flex flex-col h-[460px]">
                <div className="shrink-0">
                  <h2 className="text-sm font-extrabold text-teal-600 flex items-center gap-1">
                    <MessageSquare className="w-4 h-4 text-emerald-500" />
                    সহায়িকা চ্যাটবট ও ১০টি FAQ (FAQ Bot)
                  </h2>
                  <p className="text-[11px] opacity-75">নীচের ১০টি কমন প্রশ্নে ক্লিক করে ইনস্ট্যান্ট উত্তর বা কাস্টম চ্যাট করুন।</p>
                </div>

                {/* Interactive FAQ Tap panel */}
                <div className="shrink-0 flex gap-1.5 overflow-x-auto pb-1 border-b select-none scrollbar-none">
                  {faqData.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => handleFaqTap(faq)}
                      className={`text-[9.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap transition border ${
                        isDarkMode ? "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800" : "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                      }`}
                    >
                      {faq.question.split(" ")[0]} {faq.question.substring(faq.question.indexOf(" ") + 1, 15)}...
                    </button>
                  ))}
                </div>

                {/* Chat Message Scroll frame */}
                <div 
                  id="chat-scroll-container"
                  className={`flex-1 overflow-y-auto p-2 rounded-xl space-y-2 border text-[11px] ${cardThemeClass}`}
                >
                  {chatMessages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-[80%] rounded-xl px-2.5 py-1.5 leading-snug shadow-xs ${
                        msg.sender === "user" 
                          ? "bg-teal-600 text-white rounded-br-none" 
                          : isDarkMode ? "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700" : "bg-slate-100 text-slate-800 rounded-bl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Post Input Box */}
                <form onSubmit={handleCustomChatSubmit} className="shrink-0 flex gap-1.5">
                  <input 
                    type="text" 
                    placeholder="হিসাব বা সাহায্য নিয়ে কিছু লিখুন..."
                    value={userCustomMessage}
                    onChange={(e) => setUserCustomMessage(e.target.value)}
                    className={`flex-1 text-xs p-2 rounded-xl border outline-none font-medium focus:ring-1 focus:ring-teal-500 ${cardThemeClass}`}
                  />
                  <button 
                    type="submit"
                    className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-[11px] px-3.5 py-2 rounded-xl"
                  >
                    পাঠান
                  </button>
                </form>
              </div>
            )}
            
          </motion.div>
        </AnimatePresence>
        
        {/* BONUS VALUE 1 & 2: WEATHER & DAILY VALUE-ADDED WIDGET */}
        <div className={`p-3 rounded-2xl border ${cardThemeClass} flex flex-col gap-2`} id="emulator-bonus-weather-widget">
          <div className="flex justify-between items-center border-b pb-1">
            <span className="text-[9.5px] font-extrabold opacity-75 flex items-center gap-1">
              <CloudRain className="w-3.5 h-3.5 text-blue-500" />
              আবহাওয়া ও কৃষি বার্তা (Weather Alert)
            </span>
            <span className="text-[9px] font-bold bg-amber-500/10 text-amber-500 px-1.5 py-0.5 rounded">
              {weatherAlerts[weatherIndex].location}
            </span>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-[15px] font-extrabold text-blue-500 font-mono">
              {weatherAlerts[weatherIndex].temp}°C
            </span>
            <div className="flex-1 text-[10px] leading-tight font-medium">
              <p className="font-bold opacity-80">{weatherAlerts[weatherIndex].condition}</p>
              <p className="opacity-75 italic text-slate-500">{weatherAlerts[weatherIndex].agriTip}</p>
            </div>
            <button 
              onClick={() => setWeatherIndex((prev) => (prev + 1) % weatherAlerts.length)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-800"
              title="অন্যান্য শহর বদল"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* MOTIVATIONAL BANNER */}
        <div className="bg-emerald-600 text-white p-2.5 rounded-2.5xl flex items-center justify-between text-[10.5px] leading-snug shadow-sm">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-emerald-500 rounded text-yellow-300">💡</div>
            <div>
              <p className="font-extrabold text-[9px] opacity-75 uppercase">আজকের সচেতন মূল বাণী ও পরামর্শ</p>
              <p className="font-medium">{motivationalQuotes[quoteIndex]}</p>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER TAB NAVIGATION BAR */}
      <div className={`h-[56px] border-t flex justify-around select-none z-20 ${
        isDarkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-200 text-slate-600"
      }`} id="emulator-bottom-navigation-tabs">
        
        {/* Tab Buttons */}
        <button 
          onClick={() => setActiveTab("emergency")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "emergency" ? "text-teal-600 bg-teal-500/5 font-extrabold border-t-2 border-teal-600" : "font-medium"
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span className="text-[9px]">জরুরী নম্বর</span>
        </button>

        <button 
          onClick={() => setActiveTab("blood")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "blood" ? "text-red-500 bg-red-500/5 font-extrabold border-t-2 border-red-500" : "font-medium"
          }`}
        >
          <Heart className="w-4 h-4 text-red-500" />
          <span className="text-[9px]">রক্তদান</span>
        </button>

        <button 
          onClick={() => setActiveTab("finance")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "finance" ? "text-emerald-600 bg-emerald-500/5 font-extrabold border-t-2 border-emerald-600" : "font-medium"
          }`}
        >
          <Wallet className="w-4 h-4 text-emerald-500" />
          <span className="text-[9px]">হি সাব</span>
        </button>

        <button 
          onClick={() => setActiveTab("goals")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "goals" ? "text-amber-500 bg-amber-500/5 font-extrabold border-t-2 border-amber-500" : "font-medium"
          }`}
        >
          <Award className="w-4 h-4 text-amber-500" />
          <span className="text-[9px]">পরিকল্পনা</span>
        </button>

        <button 
          onClick={() => setActiveTab("routine")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "routine" ? "text-purple-600 bg-purple-500/5 font-extrabold border-t-2 border-purple-600" : "font-medium"
          }`}
        >
          <Calendar className="w-4 h-4 " />
          <span className="text-[9px]">রুটিন</span>
        </button>

        <button 
          onClick={() => setActiveTab("chat")}
          className={`flex-1 flex flex-col justify-center items-center gap-0.5 text-center ${
            activeTab === "chat" ? "text-blue-500 bg-blue-500/5 font-extrabold border-t-2 border-blue-500" : "font-medium"
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span className="text-[9px]">সহায়িকা</span>
        </button>
      </div>

      {/* AUTH REGISTRATION DIALOG MODAL */}
      {isAuthModalOpen && (
        <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className={`p-4 rounded-3xl border w-full max-w-[320px] shadow-2xl relative ${cardThemeClass}`}>
            <button 
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-3 right-3 text-sm font-bold opacity-60 hover:opacity-100"
            >
              ✕
            </button>
            <h3 className="text-sm font-extrabold text-teal-600 mb-3 text-center">
              {authTab === "login" ? "অ্যাকাউন্টে লগইন করুন" : "নতুন অ্যাকাউন্ট রেজিস্ট্রেশন"}
            </h3>
            
            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authTab === "signup" && (
                <div>
                  <label className="text-[9px] opacity-70 mb-0.5 block">পূর্ণ নাম</label>
                  <input 
                    type="text" 
                    required
                    placeholder="ইমরান হোসেন"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border outline-none bg-slate-100 dark:bg-slate-800"
                  />
                </div>
              )}
              
              <div>
                <label className="text-[9px] opacity-70 mb-0.5 block">ইমেইল ঠিকানা</label>
                <input 
                  type="email" 
                  required
                  placeholder="imran@email.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border outline-none bg-slate-100 dark:bg-slate-800"
                />
              </div>

              {authTab === "signup" && (
                <div>
                  <label className="text-[9px] opacity-70 mb-0.5 block">মোবাইল নম্বর</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="01711-223344"
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border outline-none bg-slate-100 dark:bg-slate-800"
                  />
                </div>
              )}

              <div>
                <label className="text-[9px] opacity-70 mb-0.5 block">পাসওয়ার্ড</label>
                <div className="relative">
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border outline-none bg-slate-100 dark:bg-slate-800"
                  />
                  <Lock className="w-3 h-3 absolute right-3 top-3 opacity-50" />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-2 rounded-xl mt-2 transition"
              >
                {authTab === "login" ? "লগইন করুন" : "নিবন্ধন সম্পূর্ণ করুন"}
              </button>
            </form>

            <div className="mt-3 text-center text-[10px]">
              <span className="opacity-75">
                {authTab === "login" ? "প্রথমবার ব্যবহার করছেন?" : "ইতিমধ্যেই অ্যাকাউন্ট আছে?"}
              </span>{" "}
              <button 
                onClick={() => setAuthTab(authTab === "login" ? "signup" : "login")}
                className="font-extrabold text-teal-600 underline"
              >
                {authTab === "login" ? "অ্যাকাউন্ট তৈরি করুন" : "এখানে লগইন করুন"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIRTUAL HOME SPACING LINE ACCENT INDICATOR */}
      <div className="absolute bottom-1.5 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-slate-400 opacity-60 rounded-full z-30"></div>
    </div>
  );
}

// Simple supporting icon
function PhoneCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
