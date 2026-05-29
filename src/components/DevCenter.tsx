import React, { useState } from "react";
import { 
  Database, 
  Code, 
  Layers, 
  Compass, 
  Check, 
  Copy, 
  Terminal, 
  BookOpen, 
  Cpu, 
  FileCode,
  Smartphone,
  Eye
} from "lucide-react";
import { flutterCodeSnippet, reactNativeCodeSnippet } from "../data/mockData";

export default function DevCenter() {
  const [activeTab, setActiveTab] = useState<"blueprint" | "schema" | "wireframes" | "code">("blueprint");
  const [schemaType, setSchemaType] = useState<"postgres" | "firestore">("postgres");
  const [codeType, setCodeType] = useState<"flutter" | "react_native">("flutter");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Postgres SQL schema string
  const postgresSchema = `-- Database Schema DDL for Bangladesh Service & Finance Tracker
-- Engine: PostgreSQL 15+ or ElephantSQL

-- 1. Users Table (Authentication Profile)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Personal Finances Table (Module C)
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
    amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
    category VARCHAR(50) NOT NULL,
    note TEXT,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast user queries & finance aggregates
CREATE INDEX idx_transactions_user_date ON transactions(user_id, date);

-- 3. Blood Donors Table (Module B)
CREATE TABLE blood_donors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registered_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    blood_group VARCHAR(5) NOT NULL CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-')),
    location VARCHAR(120) NOT NULL,
    contact_number VARCHAR(20) NOT NULL,
    last_donation_date DATEDB DEFAULT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for searching group and area matches
CREATE INDEX idx_donors_group_location ON blood_donors(blood_group, location);

-- 4. Goal Plans Table (Module D)
CREATE TABLE goal_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    target_budget DECIMAL(12, 2) NOT NULL CHECK (target_budget > 0),
    saved_amount DECIMAL(12, 2) DEFAULT 0.00 CHECK (saved_amount >= 0),
    category VARCHAR(50) DEFAULT 'General',
    timeline VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Daily Routines Table (Module E)
CREATE TABLE daily_routines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    task_time TIME NOT NULL, -- HH:MI
    task_name VARCHAR(255) NOT NULL,
    days VARCHAR(10)[] DEFAULT ARRAY['Daily'], -- Days of implementation
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
`;

  // Firestore JSON & Security Rules
  const firestoreSchema = `// Firestore Blueprint Collections & JSON Mockups

// 1. users Collection
// Path: /users/{userId}
{
  "name": "ইমরান হোসেন (Imran)",
  "phone": "01755-123456",
  "email": "imran@gmail.com",
  "createdAt": "2026-05-29T12:47:40Z"
}

// 2. transactions Collection
// Path: /users/{userId}/transactions/{txId}
{
  "type": "expense",
  "amount": 1500,
  "category": "Medical (চিকিৎসা)",
  "note": "আম্মার ওষুধ",
  "date": "2026-05-29",
  "sysCreated": "2026-05-29T12:47:40Z"
}

// 3. blood_donors Collection
// Path: /blood_donors/{donorId}
{
  "name": "আরিফুর রহমান",
  "bloodGroup": "A+",
  "location": "মিরপুর, ঢাকা",
  "contactNumber": "01712-345678",
  "lastDonationDate": "2026-03-15"
}

// ----------------------------------------------------
// GOOGLE FIRESTORE SECURITY RULES (firestore.rules)
// ----------------------------------------------------
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profile safety configuration
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // Transactions subgroup security boundaries
      match /transactions/{transactionId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
    
    // Public searchable directory for emergency matching
    match /blood_donors/{donorId} {
      allow read: if true; // anyone can query donors
      allow write: if request.auth != null; // logged-in users can volunteer
    }
  }
}
`;

  return (
    <div className="w-full h-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-3xl shadow-lg flex flex-col overflow-hidden" id="dev-workbench-card">
      
      {/* 1. DEV PANEL TABS CONTROL HEADER */}
      <div className="bg-slate-50 dark:bg-slate-800/60 p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-3">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-teal-600 dark:text-teal-400" />
          <div>
            <h2 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              ডেভেলপার কন্ট্রোল প্যানেল (Dev Portal)
              <span className="text-[10px] bg-teal-500/10 text-teal-600 dark:text-teal-400 font-normal px-2 py-0.5 rounded-sm">
                Pro Tools v3.5
              </span>
            </h2>
            <p className="text-[11px] opacity-75">মোবাইল অ্যাপ নকশা, ডাটাবেজ স্কিমা ও কোড এক্সপোর্ট ডিরেক্টরি।</p>
          </div>
        </div>

        {/* Action button toggling tabs */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setActiveTab("blueprint")}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${
              activeTab === "blueprint" 
                ? "bg-teal-600 text-white" 
                : "bg-slate-200/50 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            রুপরেখা (Blueprint)
          </button>
          
          <button
            onClick={() => setActiveTab("schema")}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${
              activeTab === "schema" 
                ? "bg-teal-600 text-white" 
                : "bg-slate-200/50 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            স্কিমা (Schema)
          </button>

          <button
            onClick={() => setActiveTab("wireframes")}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${
              activeTab === "wireframes" 
                ? "bg-teal-600 text-white" 
                : "bg-slate-200/50 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            UI/UX গাইডলাইন
          </button>

          <button
            onClick={() => setActiveTab("code")}
            className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${
              activeTab === "code" 
                ? "bg-teal-600 text-white" 
                : "bg-slate-200/50 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            কোড কপি (Code Export)
          </button>
        </div>
      </div>

      {/* 2. BODY OUTPUT PANEL */}
      <div className="flex-1 overflow-y-auto p-5" id="dev-portal-output">
        
        {/* T1: BLUEPRINT ARCHITECTURE */}
        {activeTab === "blueprint" && (
          <div className="space-y-6">
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b pb-2">
              <Cpu className="w-5 h-5 text-teal-600" />
              সিস্টেম স্ট্রাকচারাল ব্লু-প্রিন্ট ও আর্কিটেকচার (Comprehensive Architecture)
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                <span className="text-xs font-extrabold text-teal-600 uppercase">প্রযুক্তিগত ভিত্তি (Tech Stack)</span>
                <p className="text-xs leading-relaxed opacity-85">
                  এই অ্যাপ্লিকেশনটির আর্কিটেকচার একটি হাইপার-কনফিগারড <strong>MVVM (Model-View-ViewModel)</strong> ফ্রেমওয়ার্কে ডিজাইন করা হয়েছে যা একই সাথে লোকাল অফলাইন ডেটা স্টোরেজ ও ক্লাউড ডাটাবেজ সমন্বয় করতে সক্ষম:
                </p>
                <ul className="text-xs list-disc pl-5 space-y-1 opacity-80 pt-1">
                  <li><strong>Cross-Platform VM:</strong> Flutter / React Native দিয়ে রেন্ডারযোগ্য</li>
                  <li><strong>Offline Caching:</strong> SharedPreferences / AsyncStorage</li>
                  <li><strong>Secure Sync:</strong> Firebase JSON বা PostgreSQL Sync Engine</li>
                  <li><strong>Notification Hub:</strong> AlarmManager / WebPush API integration</li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                <span className="text-xs font-extrabold text-teal-600 uppercase">মডিউলার প্রজেক্ট ডিরেক্টরি (Components Tree)</span>
                <pre className="text-[10.5px] font-mono leading-tight bg-slate-900 text-teal-400 p-3 rounded-lg overflow-x-auto">
{`lib/
├── main.dart             # প্রজেক্ট স্টার্টআপ এন্ট্রি
├── core/
│   ├── config_theme.dart # কালার টোকেন & ডার্ক মোড
│   └── secure_storage.dart  # এনক্রিপ্ট সিক্রেট লেয়ার
└── modules/
    ├── emergency/        # ফায়ার সার্ভিস ও পুলিশ lookup
    ├── blood_donation/   # রক্তদাতা খোঁজা ও রেজিস্ট্রেশন
    ├── finance_tracker/  # আয়-ব্যয় ট্র্যাকিং & চার্ট
    ├── goal_planner/     # গোল প্ল্যানার ও অগ্রগতির ডেটা
    └── routine_alerts/   # রুটিন শিডিউলার ও পুশ অ্যালার্ম`}
                </pre>
              </div>
            </div>

            {/* Comprehensive feature breakdown steps */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">মডিউলভিত্তিক ডাটাফ্লো মেকানিজম (Dataflow Lifecycle)</h4>
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl flex flex-col gap-1.5 shadow-xs">
                  <div className="w-6 h-6 rounded-md bg-rose-500/10 text-rose-500 font-bold text-xs flex items-center justify-center">১</div>
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-100">ইনপুট ট্রিগার ও রিয়েল-টাইম হিসাব</span>
                  <p className="text-[11px] opacity-75">Finance Tracker-এ লেনদেন ইনপুট দেওয়ার সাথে সাথে লোকাল ডেটা আপডেট হয়ে টপ হেল্পার হেডারে [Balance | Expense]-এ প্রতিফলিত হয়।</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl flex flex-col gap-1.5 shadow-xs">
                  <div className="w-6 h-6 rounded-md bg-yellow-500/10 text-yellow-500 font-bold text-xs flex items-center justify-center">২</div>
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-100">রুটিন ও রিসিভার ব্যাকগ্রাউন্ড থ্রেড</span>
                  <p className="text-[11px] opacity-75">রুটিন শিডিউলার একটি ব্রডকাস্ট রিসিভার বা ব্যাকগ্রাউন্ড অ্যালার্ম সার্ভিস চালু রাখে যা নির্দিষ্ট সময় স্পর্শ করার সাথে সাথে পুশ অ্যালার্ট দেয়।</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl flex flex-col gap-1.5 shadow-xs">
                  <div className="w-6 h-6 rounded-md bg-blue-500/10 text-blue-500 font-bold text-xs flex items-center justify-center">৩</div>
                  <span className="font-bold text-xs text-slate-800 dark:text-slate-100">অ্যাডাপটিভ লোকাল সিংক্রোনাইজেশন</span>
                  <p className="text-[11px] opacity-75">লগইন বা অফলাইন থাকা অবস্থায় SQLite / SharedPreferences ডাটা স্টোর করে। নেট সচল হলে সরাসরি Firebase/PostgreSQL-এ রি-সিংক্রোনাইজ করে।</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* T2: DATABASE SCHEMA EXPORTS */}
        {activeTab === "schema" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Database className="w-5 h-5 text-teal-600" />
                ডাটাবেজ আর্কিটেকচার ও পূর্ণাঙ্গ স্কিমিং (Schema Export)
              </h3>
              
              {/* Database type switcher */}
              <div className="flex gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setSchemaType("postgres")}
                  className={`text-xs font-bold px-2.5 py-1 rounded transition ${
                    schemaType === "postgres" 
                      ? "bg-teal-600 text-white" 
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  PostgreSQL DDL
                </button>
                <button
                  onClick={() => setSchemaType("firestore")}
                  className={`text-xs font-bold px-2.5 py-1 rounded transition ${
                    schemaType === "firestore" 
                      ? "bg-teal-600 text-white" 
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  Firestore NoSQL
                </button>
              </div>
            </div>

            {/* Code Output Window with Copy Button */}
            <div className="relative">
              <button 
                onClick={() => handleCopy(schemaType === "postgres" ? postgresSchema : firestoreSchema)}
                className="absolute right-4 top-4 bg-slate-800 text-white hover:bg-slate-700 p-1.5 rounded-lg border border-slate-700 flex items-center gap-1 text-xs font-bold transition z-10"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "কপি হয়েছে!" : "কপি কোড"}
              </button>
              
              <pre className="text-xs font-mono leading-relaxed bg-slate-950 text-slate-100 p-5 rounded-2xl overflow-x-auto max-h-[480px]">
                <code>{schemaType === "postgres" ? postgresSchema : firestoreSchema}</code>
              </pre>
            </div>
            
            <p className="text-[11px] opacity-75 italic leading-tight">
              <strong>ডেভেলপার নোট:</strong> SQL মডেলে রেফারেন্সিয়াল ইন্টিগ্রিটি ও অন ডিলিট ক্যাসকেড মেথড ব্যবহার করা হয়েছে। ফায়ারস্টোর মডেলে সাব-কালেকশন ব্যবহারের মাধ্যমে ইউজারভিত্তিক কুয়েরীর পার্ফরমেন্স ৫০% বৃদ্ধি পাবে এবং সিকিউরিটি রুলস ডাটা ফাঁস প্রতিরোধ করবে।
            </p>
          </div>
        )}

        {/* T3: UI/UX WIREFRAME IDEAS */}
        {activeTab === "wireframes" && (
          <div className="space-y-6">
            <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b pb-2">
              <Compass className="w-5 h-5 text-teal-600" />
              UI/UX ডিজাইন থিওরি ও ইন্টারঅ্যাক্টিভ ওয়্যারফ্রেম গাইডলাইন
            </h3>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-dashed border-teal-600/30 bg-teal-500/5 space-y-1.5">
                <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-extrabold">টাইপোগ্রাফি স্কেল (Typography)</span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">ইন্টার ও বাংলা ডক ফন্টস</h4>
                <p className="text-[11px] opacity-80 leading-relaxed">
                  মোবাইল ডিজাইনে সর্বোত্তম লেজিবিলিটির জন্য ইন্টার (Inter) ফন্ট ব্যবহার করুন। বাংলা হরফের জন্য 'SolaimanLipi' বা 'Hind Siliguri' সবচেয়ে কমফোর্টেবল। প্রধান শিরোনাম ১৮-২৪px এবং বডি টেক্সট ১১-১৩px রাখুন।
                </p>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-rose-600/30 bg-rose-500/5 space-y-1.5">
                <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-extrabold font-mono">টাচ টার্গেটস (Touch Size)</span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">মিনিমাম ৪৪ × ৪৪ পিক্সেল</h4>
                <p className="text-[11px] opacity-80 leading-relaxed">
                  সবগুলো বাটন, ফর্ম সাবমিশন এবং নেভিগেশন আইটেমে আঙুলের নির্বিঘ্ন ব্যবহারের জন্য ন্যূনতম ৪৪px উচ্চতা দিতে হবে, যেমনটি আমাদের ভার্চুয়াল ফোনে ডিক্লেয়ার করা হয়েছে।
                </p>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-amber-600/30 bg-amber-500/5 space-y-1.5">
                <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-extrabold">ফাইনান্সিয়াল থ্রেশহোল্ড (Contrast)</span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">হাই-কন্ট্রাস্ট ভিজ্যুয়াল</h4>
                <p className="text-[11px] opacity-80 leading-relaxed">
                  আর্থিক ব্যয়ের রেড এলার্ট নোটিফিকেশনগুলো WCAG 2.1 AA স্ট্যান্ডার্ড গাইডলাইন অনুযায়ী অন্তত ৪.৫:১ কন্ট্রাস্ট রেশিও অনুসরণ করে যাতে রোদেও সহজে বোঝা যায়।
                </p>
              </div>
            </div>

            {/* Wireframe Flowchart Representation */}
            <div className="bg-slate-50 dark:bg-slate-800/20 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="font-extrabold text-xs uppercase opacity-80">অ্যাপ্লিকেশন ওয়্যারফ্রেম ইউজার জার্নি (User Journey Flow)</h4>
              <div className="flex md:flex-row flex-col justify-between items-center gap-2 text-center text-xs text-slate-700 dark:text-slate-200">
                <div className="p-2.5 bg-white dark:bg-slate-900 border rounded-xl flex-1 w-full font-bold">লগইন বা অতিথি ড্যাশবোর্ড</div>
                <div className="text-teal-600 font-extrabold">➔</div>
                <div className="p-2.5 bg-white dark:bg-slate-900 border rounded-xl flex-1 w-full font-bold">হোম [ব্যালেন্স ও ফাইন্যান্স চার্ট]</div>
                <div className="text-teal-600 font-extrabold">➔</div>
                <div className="p-2.5 bg-white dark:bg-slate-900 border rounded-xl flex-1 w-full font-bold">কাজের উদ্দেশ্য ও রুটিন ট্যাপ মডিউল</div>
                <div className="text-teal-600 font-extrabold">➔</div>
                <div className="p-2.5 bg-white dark:bg-slate-900 border rounded-xl flex-1 w-full font-bold text-teal-600 border-teal-500 bg-teal-500/5">রক্তদান বা জরুরি কল সাবমিশন</div>
              </div>
            </div>
          </div>
        )}

        {/* T4: CODE SNIPPET EXPORTER */}
        {activeTab === "code" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2 sm:flex-row flex-col gap-2">
              <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <FileCode className="w-5 h-5 text-teal-600 animate-pulse" />
                প্রোডাকশন-রেডি ফ্রন্টেন্ড সোর্স কোড রিসিভার (Flutter & React Native)
              </h3>

              {/* Framework Selectors */}
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  onClick={() => setCodeType("flutter")}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                    codeType === "flutter" 
                      ? "bg-teal-600 text-white" 
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  Flutter (Dart)
                </button>
                <button
                  onClick={() => setCodeType("react_native")}
                  className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                    codeType === "react_native" 
                      ? "bg-teal-600 text-white" 
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  React Native (TS)
                </button>
              </div>
            </div>

            <p className="text-xs leading-relaxed opacity-80">
              আপনি এক ক্লিকে সম্পূর্ণ অ্যাপ কাঠামো কপি করে আপনার লোকাল অ্যান্ডোয়েড স্টুডিও বা VS Code-এ ড্রপ করতে পারেন। এটি ম্যাটেরিয়াল ৩ ডিজাইন এবং অফলাইন লোকাল পারসিস্টেন্স রুলস অনুসরণ করে তৈরি।
            </p>

            {/* Dynamic code blocks showing snippets with custom copying */}
            <div className="relative">
              <button 
                onClick={() => handleCopy(codeType === "flutter" ? flutterCodeSnippet : reactNativeCodeSnippet)}
                className="absolute right-4 top-4 bg-teal-600 text-white hover:bg-teal-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-extrabold transition z-10 shadow-md"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "কপি সফল!" : "সোর্স কোড কপি করুন (Copy)"}
              </button>

              <pre className="text-xs font-mono leading-relaxed bg-slate-950 text-emerald-400 p-5 rounded-2xl overflow-x-auto max-h-[480px]">
                <code>{codeType === "flutter" ? flutterCodeSnippet : reactNativeCodeSnippet}</code>
              </pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
