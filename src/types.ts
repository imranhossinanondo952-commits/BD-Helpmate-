export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

export interface EmergencyContact {
  id: string;
  type: "police" | "fire";
  name: string; // Station/District Name
  location: string; // Subdivision/City
  number: string; // Live standard contact
  alternativeNumber?: string;
}

export interface BloodDonor {
  id: string;
  name: string;
  bloodGroup: string; // e.g. A+, O-, etc.
  location: string;
  contactNumber: string;
  lastDonationDate: string; // YYYY-MM-DD
}

export interface FinanceTransaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  note: string;
  date: string; // YYYY-MM-DD
}

export interface GoalPlan {
  id: string;
  title: string;
  targetBudget: number;
  savedAmount: number;
  category: string;
  timeline: string; // Target month/year
  notes?: string;
}

export interface RoutineTask {
  id: string;
  time: string; // HH:MM
  taskName: string;
  days: string[]; // e.g. ["Sat", "Sun", "Mon"] or "Daily"
  alertTriggered?: boolean;
  completed?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export interface FAQPair {
  id: string;
  question: string;
  answer: string;
}

export interface WeatherReport {
  temp: number;
  condition: string; // Rainy, Sunny, Calm
  location: string;
  agriTip: string;
}
