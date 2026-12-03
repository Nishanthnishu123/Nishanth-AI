import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Task = { id: string; title: string; time: string; completed: boolean };
export type Alarm = { id: string; title: string; time: string; enabled: boolean; repeat: string };
export type ChecklistItem = { id: string; title: string; packed: boolean };
export type Transaction = { id: string; type: "income" | "expense"; amount: number; category: string; description: string; date: string };

type AppState = {
  onboarded: boolean;
  name: string;
  language: string;
  tasks: Task[];
  alarms: Alarm[];
  checklist: ChecklistItem[];
  transactions: Transaction[];
  wakeUpTime: string;
  officeTime: string;
  divineMusic: boolean;
  motivation: boolean;
  hydrate: () => Promise<void>;
  persist: () => Promise<void>;
  setOnboarding: (name: string, language: string, wakeUpTime: string, officeTime: string) => void;
  toggleTask: (id: string) => void;
  addTask: (title: string, time: string) => void;
  toggleAlarm: (id: string) => void;
  toggleChecklist: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
};

const initialTasks: Task[] = [
  { id: "1", title: "Office Work", time: "9:30 AM", completed: false },
  { id: "2", title: "Team Meeting", time: "11:00 AM", completed: false },
  { id: "3", title: "Project Update", time: "3:00 PM", completed: false },
];

const initialAlarms: Alarm[] = [
  { id: "1", title: "Wake Up", time: "6:30 AM", enabled: true, repeat: "Mon - Fri" },
  { id: "2", title: "Office Departure", time: "9:00 AM", enabled: true, repeat: "Daily" },
  { id: "3", title: "Lunch Reminder", time: "1:00 PM", enabled: true, repeat: "Daily" },
  { id: "4", title: "Evening Routine", time: "8:00 PM", enabled: false, repeat: "Daily" },
];

const initialChecklist: ChecklistItem[] = [
  { id: "1", title: "Lunch Box", packed: true },
  { id: "2", title: "Bike Key", packed: true },
  { id: "3", title: "Metro Pass", packed: true },
  { id: "4", title: "Water Bottle", packed: true },
  { id: "5", title: "Mobile Charger", packed: true },
  { id: "6", title: "Helmet", packed: true },
];

export const useAppStore = create<AppState>((set, get) => ({
  onboarded: false,
  name: "Nishanth",
  language: "English",
  tasks: initialTasks,
  alarms: initialAlarms,
  checklist: initialChecklist,
  transactions: [],
  wakeUpTime: "6:30 AM",
  officeTime: "9:00 AM",
  divineMusic: true,
  motivation: true,
  hydrate: async () => {
    const raw = await AsyncStorage.getItem("nishanth-ai-state");
    if (raw) set(JSON.parse(raw));
  },
  persist: async () => {
    const state = get();
    await AsyncStorage.setItem("nishanth-ai-state", JSON.stringify({
      onboarded: state.onboarded, name: state.name, language: state.language,
      tasks: state.tasks, alarms: state.alarms, checklist: state.checklist,
      transactions: state.transactions, wakeUpTime: state.wakeUpTime,
      officeTime: state.officeTime, divineMusic: state.divineMusic, motivation: state.motivation,
    }));
  },
  setOnboarding: (name, language, wakeUpTime, officeTime) => set({ onboarded: true, name, language, wakeUpTime, officeTime }),
  toggleTask: (id) => set({ tasks: get().tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task) }),
  addTask: (title, time) => set({ tasks: [...get().tasks, { id: Date.now().toString(), title, time, completed: false }] }),
  toggleAlarm: (id) => set({ alarms: get().alarms.map((alarm) => alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm) }),
  toggleChecklist: (id) => set({ checklist: get().checklist.map((item) => item.id === id ? { ...item, packed: !item.packed } : item) }),
  addTransaction: (transaction) => set({ transactions: [{ ...transaction, id: Date.now().toString() }, ...get().transactions] }),
}));
