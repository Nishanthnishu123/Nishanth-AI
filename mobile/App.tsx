import React, { useEffect, useState } from "react";
import { Modal, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, BarChart3, Bell, Calendar, Check, ChevronLeft, Clock, Home, MessageCircle, Mic, Plus, ReceiptText, Search, Send, Settings, User, Wallet, Music, Utensils, MapPin } from "lucide-react-native";
import { useAppStore } from "./src/stores/appStore";
import { colors } from "./src/theme/colors";

type Screen = "welcome" | "home" | "alarms" | "checklist" | "expenses" | "voice" | "chat" | "profile";

function Gradient({ children }: { children: React.ReactNode }) {
  return <LinearGradient colors={["#263E38", "#52786B", "#A5C8B5", "#142923"]} locations={[0, 0.55, 0.82, 1]} start={{ x: 0.2, y: 0 }} end={{ x: 0.8, y: 1 }} style={{ flex: 1 }}>{children}</LinearGradient>;
}
function Glass({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[s.glass, style]}>{children}</View>;
}
function Header({ title, back }: { title: string; back: () => void }) {
  return <View style={s.header}><Pressable onPress={back} hitSlop={12}><ChevronLeft color={colors.text} size={26} /></Pressable><Text style={s.headerTitle}>{title}</Text><View style={{ width: 26 }} /></View>;
}

export default function App() {
  const store = useAppStore();
  const [screen, setScreen] = useState<Screen>("welcome");
  const [taskModal, setTaskModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [transactionModal, setTransactionModal] = useState(false);
  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState<"expense" | "income">("expense");

  useEffect(() => {
    store.hydrate().then(() => { if (useAppStore.getState().onboarded) setScreen("home"); });
  }, []);
  useEffect(() => { store.persist(); }, [store.tasks, store.alarms, store.checklist, store.transactions, store.name]);

  const navigate = (next: Screen) => setScreen(next);
  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : h < 21 ? "Good Evening" : "Good Night";
  };
  const addTask = () => {
    if (!taskTitle.trim()) return;
    store.addTask(taskTitle.trim(), "New time");
    setTaskTitle(""); setTaskModal(false);
  };
  const addTransaction = () => {
    const value = Number(amount);
    if (!value) return;
    store.addTransaction({ type: transactionType, amount: value, category: transactionType === "expense" ? "Food" : "Salary", description: transactionType === "expense" ? "Lunch" : "Income", date: new Date().toISOString() });
    setAmount(""); setTransactionModal(false);
  };

  if (screen === "welcome") return <Welcome onStart={() => navigate("home")} />;

  return (
    <Gradient>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1 }}>
        {screen === "home" && <HomeScreen name={store.name} greeting={greeting()} tasks={store.tasks} navigate={navigate} onAddTask={() => setTaskModal(true)} onToggleTask={store.toggleTask} />}
        {screen === "alarms" && <Alarms alarms={store.alarms} toggle={store.toggleAlarm} back={() => navigate("home")} />}
        {screen === "checklist" && <Checklist items={store.checklist} toggle={store.toggleChecklist} back={() => navigate("home")} />}
        {screen === "expenses" && <Expenses transactions={store.transactions} add={() => setTransactionModal(true)} back={() => navigate("home")} />}
        {screen === "voice" && <Voice back={() => navigate("home")} />}
        {screen === "chat" && <Chat name={store.name} back={() => navigate("home")} />}
        {screen === "profile" && <Profile name={store.name} />}
        <BottomNav active={screen} navigate={navigate} />
      </SafeAreaView>
      <Modal visible={taskModal} transparent animationType="fade"><View style={s.modalBackdrop}><Glass style={s.modalCard}><Text style={s.modalTitle}>Add Today's Task</Text><TextInput value={taskTitle} onChangeText={setTaskTitle} placeholder="Task title" placeholderTextColor={colors.secondaryText} style={s.input} /><Pressable style={s.primaryButton} onPress={addTask}><Text style={s.primaryButtonText}>Add Task</Text></Pressable><Pressable onPress={() => setTaskModal(false)}><Text style={s.linkText}>Cancel</Text></Pressable></Glass></View></Modal>
      <Modal visible={transactionModal} transparent animationType="fade"><View style={s.modalBackdrop}><Glass style={s.modalCard}><Text style={s.modalTitle}>Add Transaction</Text><View style={s.segment}><Pressable style={[s.segmentItem, transactionType === "expense" && s.segmentActive]} onPress={() => setTransactionType("expense")}><Text style={s.segmentText}>Expense</Text></Pressable><Pressable style={[s.segmentItem, transactionType === "income" && s.segmentActive]} onPress={() => setTransactionType("income")}><Text style={s.segmentText}>Income</Text></Pressable></View><TextInput value={amount} onChangeText={setAmount} placeholder="Amount in rupees" placeholderTextColor={colors.secondaryText} keyboardType="numeric" style={s.input} /><Pressable style={s.primaryButton} onPress={addTransaction}><Text style={s.primaryButtonText}>Save Transaction</Text></Pressable><Pressable onPress={() => setTransactionModal(false)}><Text style={s.linkText}>Cancel</Text></Pressable></Glass></View></Modal>
    </Gradient>
  );
}

function Welcome({ onStart }: { onStart: () => void }) {
  const store = useAppStore();
  const [step, setStep] = useState<"welcome" | "onboarding">("welcome");
  const [name, setName] = useState(store.name);
  if (step === "welcome") return <Gradient><SafeAreaView style={s.welcomeSafe}><View style={s.brand}><View style={s.brandMark}><View style={s.brandInner} /></View><Text style={s.brandText}>Nishanth AI</Text></View><Text style={s.welcomeTitle}>Your{"\n"}Personal{"\n"}Life Assistant</Text><Text style={s.subtitle}>Plan · Remind · Track · Talk · Grow</Text><View style={{ flex: 1, justifyContent: "center" }}><Glass style={s.featurePill}><Calendar size={20} color={colors.lightMint} /><Text style={s.featureText}>Daily Routine</Text></Glass><Glass style={s.featurePill}><Bell size={20} color={colors.lightMint} /><Text style={s.featureText}>Reminders</Text></Glass><Glass style={s.featurePill}><ReceiptText size={20} color={colors.lightMint} /><Text style={s.featureText}>Expense Tracker</Text></Glass></View><Pressable style={s.welcomeButton} onPress={() => setStep("onboarding")}><Text style={s.welcomeButtonText}>Get Started</Text><ArrowRight size={19} color={colors.darkText} /></Pressable></SafeAreaView></Gradient>;
  return <Gradient><SafeAreaView style={s.welcomeSafe}><Text style={[s.welcomeTitle, { fontSize: 38 }]}>Personalize{"\n"}your day</Text><Glass style={s.modalCard}><Text style={s.fieldLabel}>Preferred name</Text><TextInput value={name} onChangeText={setName} style={s.input} placeholder="Your name" placeholderTextColor={colors.secondaryText} /><Text style={s.fieldLabel}>Morning wake-up</Text><TextInput value={store.wakeUpTime} editable={false} style={s.input} /><Text style={s.fieldLabel}>Office departure</Text><TextInput value={store.officeTime} editable={false} style={s.input} /></Glass><Pressable style={s.welcomeButton} onPress={() => { store.setOnboarding(name || "Nishanth", store.language, store.wakeUpTime, store.officeTime); store.persist(); onStart(); }}><Text style={s.welcomeButtonText}>Continue</Text><ArrowRight size={19} color={colors.darkText} /></Pressable></SafeAreaView></Gradient>;
}

function HomeScreen({ name, greeting, tasks, navigate, onAddTask, onToggleTask }: any) {
  const features = [
    ["My Routine", Calendar, "alarms"], ["Alarms", Clock, "alarms"], ["Reminders", Bell, "checklist"],
    ["Expenses", BarChart3, "expenses"], ["Voice Search", Mic, "voice"], ["AI Friend", MessageCircle, "chat"],
  ];
  return (
    <ScrollView contentContainerStyle={s.homeContent} showsVerticalScrollIndicator={false}>
      <View style={s.homeHeader}><View style={s.orbSmall}><View style={s.orbSmallCore} /></View><View style={{ flex: 1 }}><Text style={s.greeting}>{greeting}</Text><Text style={s.greetingName}>{name} 👋</Text></View><Pressable style={s.bell}><Bell color={colors.text} size={21} /></Pressable></View>
      <View style={s.hero}><View style={s.sun} /><View style={s.mountainBack} /><View style={s.mountainFront} /><Text style={s.heroText}>Let's make today productive!</Text></View>
      <View style={s.featureGrid}>{features.map(([label, Icon, target]: any) => <Pressable key={label} style={s.featureCard} onPress={() => navigate(target)}><Icon color={colors.lightMint} size={28} /><Text style={s.featureCardText}>{label}</Text></Pressable>)}</View>
      <Glass style={s.planCard}><View style={s.planHeader}><Text style={s.planTitle}>Today's Plan</Text><Pressable onPress={onAddTask}><Text style={s.viewAll}>View All</Text></Pressable></View>{tasks.map((task: any) => <Pressable key={task.id} style={s.taskRow} onPress={() => onToggleTask(task.id)}><View style={[s.checkbox, task.completed && s.checkboxDone]}>{task.completed && <Check size={12} color={colors.darkText} />}</View><Text style={[s.taskTitle, task.completed && s.taskDone]}>{task.title}</Text><Text style={s.taskTime}>{task.time}</Text></Pressable>)}</Glass>
    </ScrollView>
  );
}

function Alarms({ alarms, toggle, back }: any) {
  return <ScrollView contentContainerStyle={s.screenContent}><Header title="Alarms" back={back} /><View style={{ height: 10 }} />{alarms.map((alarm: any) => <Glass key={alarm.id} style={s.rowCard}><View style={{ flex: 1 }}><Text style={s.rowTitle}>{alarm.title}</Text><Text style={s.rowSubtitle}>{alarm.repeat}</Text></View><Text style={s.alarmTime}>{alarm.time}</Text><Pressable onPress={() => toggle(alarm.id)} style={[s.toggle, alarm.enabled && s.toggleOn]}><View style={[s.toggleKnob, alarm.enabled && s.toggleKnobOn]} /></Pressable></Glass>)}<Pressable style={s.primaryWide}><Plus size={21} color={colors.darkText} /><Text style={s.primaryWideText}>Add Alarm</Text></Pressable><Text style={s.sectionTitle}>Wake Up Experience</Text><Glass style={s.settingRow}><Music size={21} color={colors.lightMint} /><View style={{ flex: 1, marginLeft: 12 }}><Text style={s.rowTitle}>Play Divine Music</Text><Text style={s.rowSubtitle}>(e.g. Suprabhatam, Bhajans)</Text></View><View style={[s.toggle, s.toggleOn]}><View style={[s.toggleKnob, s.toggleKnobOn]} /></View></Glass><Glass style={s.settingRow}><Text style={{ fontSize: 24 }}>🪷</Text><View style={{ flex: 1, marginLeft: 12 }}><Text style={s.rowTitle}>Show Motivation Message</Text></View><View style={[s.toggle, s.toggleOn]}><View style={[s.toggleKnob, s.toggleKnobOn]} /></View></Glass></ScrollView>;
}

function Checklist({ items, toggle, back }: any) {
  const count = items.filter((item: any) => item.packed).length;
  return <ScrollView contentContainerStyle={s.screenContent}><Header title="Leaving Office Reminder" back={back} /><View style={s.checklistHero}><MapPin size={32} color={colors.lightMint} /><Text style={s.checklistHeroTitle}>It's time to leave office!</Text><Text style={s.rowSubtitle}>Don't forget your essentials.</Text></View><Glass style={s.checklistCard}>{items.map((item: any) => <Pressable key={item.id} style={s.checklistRow} onPress={() => toggle(item.id)}><Text style={s.checklistIcon}>{item.title === "Lunch Box" ? "▣" : item.title === "Bike Key" ? "⚿" : item.title === "Metro Pass" ? "▰" : item.title === "Water Bottle" ? "♜" : item.title === "Mobile Charger" ? "⌁" : "◉"}</Text><Text style={s.checklistTitle}>{item.title}</Text><View style={[s.miniCheck, item.packed && s.miniCheckDone]}>{item.packed && <Check size={13} color={colors.darkText} />}</View></Pressable>)  }</Glass><Pressable style={s.primaryWide}><Text style={s.primaryWideText}>All Set ✓</Text></Pressable><Text style={s.completedText}>{count} of {items.length} items packed</Text></ScrollView>;
}

function Expenses({ transactions, add, back }: any) {
  const income = transactions.filter((t: any) => t.type === "income").reduce((sum: number, t: any) => sum + t.amount, 0);
  const expense = transactions.filter((t: any) => t.type === "expense").reduce((sum: number, t: any) => sum + t.amount, 0);
  return <ScrollView contentContainerStyle={s.screenContent}><Header title="Expenses & Income" back={back} /><View style={s.segment}><Text style={[s.segmentText, { color: colors.mint }]}>Overview</Text><Text style={s.segmentText}>Expenses</Text><Text style={s.segmentText}>Income</Text></View><Glass style={s.financeCard}><View style={s.donut}><Text style={s.donutAmount}>₹{income - expense}</Text><Text style={s.rowSubtitle}>Balance</Text></View><View style={{ flex: 1 }}><View style={s.financeRow}><Text style={s.rowSubtitle}>Income</Text><Text style={s.incomeText}>₹{income}</Text></View><View style={s.financeRow}><Text style={s.rowSubtitle}>Expenses</Text><Text style={s.expenseText}>₹{expense}</Text></View></View></Glass><Pressable style={[s.primaryWide, { marginTop: 14 }]} onPress={add}><Plus size={20} color={colors.darkText} /><Text style={s.primaryWideText}>Add Transaction</Text></Pressable><Text style={s.sectionTitle}>Recent Transactions</Text>{transactions.length === 0 ? <Glass style={s.empty}><Text style={s.rowSubtitle}>No transactions yet</Text></Glass> : transactions.slice(0, 8).map((t: any) => <Glass key={t.id} style={s.transactionRow}><View style={s.transactionIcon}>{t.type === "income" ? <Wallet size={18} color={colors.mint} /> : <Utensils size={18} color={colors.mint} />}</View><View style={{ flex: 1 }}><Text style={s.rowTitle}>{t.description}</Text><Text style={s.rowSubtitle}>{t.category}</Text></View><Text style={t.type === "income" ? s.incomeText : s.expenseText}>{t.type === "income" ? "+" : "-"}₹{t.amount}</Text></Glass>)}</ScrollView>;
}

function Voice({ back }: any) {
  const [state, setState] = useState("Idle");
  const commands = ["Remind me to call manager at 4 PM", "Add expense ₹120 for lunch", "What's my schedule today?"];
  return <ScrollView contentContainerStyle={s.screenContent}><Header title="Voice Search" back={back} /><View style={{ alignItems: "center", marginTop: 10 }}><Pressable style={s.micOrb} onPress={() => setState(state === "Idle" ? "Listening..." : "Idle")}><Mic size={48} color={colors.text} /></Pressable><Text style={s.micTitle}>{state === "Listening..." ? "Listening..." : "Tap and Speak"}</Text><Text style={s.micSubtitle}>Search, set reminder, add expense,{`\n`}create task, or just talk.</Text></View><View style={{ marginTop: 22 }}>{commands.map((command, i) => <Glass key={command} style={s.commandCard}>{i === 0 ? <Calendar size={20} color={colors.lightMint} /> : i === 1 ? <ReceiptText size={20} color={colors.lightMint} /> : <Search size={20} color={colors.lightMint} />}<Text style={s.commandText}>{command}</Text></Glass>)}</View></ScrollView>;
}

function Chat({ name, back }: any) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { mine: false, text: `Hi ${name}! 👋\nI'm here for you - your friend, planner, and personal assistant.\nYou can talk to me anytime about your work, plans, feelings, or anything on your mind. 😊` },
    { mine: true, text: "I'm feeling a bit stressed today." },
    { mine: false, text: "I'm here with you, Nishanth. 💙\nIt's totally normal to feel stressed sometimes.\nHow about taking a short break and focusing on one simple task?" },
  ]);
  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { mine: true, text: input.trim() }]); setInput("");
  };
  return <View style={{ flex: 1 }}><Header title="My AI Friend" back={back} /><ScrollView contentContainerStyle={s.chatContent}>{messages.map((msg, i) => <View key={i} style={[s.chatBubble, msg.mine ? s.userBubble : s.aiBubble]}><Text style={[s.chatText, msg.mine && { color: colors.darkText }]}>{msg.text}</Text></View>)}</ScrollView><View style={s.chatInputWrap}><Mic size={20} color={colors.secondaryText} /><TextInput value={input} onChangeText={setInput} placeholder="Type a message..." placeholderTextColor={colors.secondaryText} style={s.chatInput} /><Pressable style={s.sendButton} onPress={send}><Send size={19} color={colors.darkText} /></Pressable></View></View>;
}

function Profile({ name }: any) {
  const items = ["My Routines & Tasks", "Expense & Income", "Reminders", "Alarm Settings", "AI Friend Settings", "App Preferences", "Backup & Sync", "About"];
  const icons = [Calendar, ReceiptText, Bell, Clock, MessageCircle, Settings, User, Settings];
  return <ScrollView contentContainerStyle={s.profileContent}><View style={s.profileHeader}><View style={s.profilePhoto}><Text style={{ fontSize: 32 }}>N</Text></View><Text style={s.profileName}>{name} KM</Text><Text style={s.editProfile}>Edit Profile</Text></View><View style={{ marginTop: 12 }}>{items.map((item, i) => { const Icon = icons[i]; return <Pressable key={item} style={s.profileRow}><Icon size={21} color={colors.lightMint} /><Text style={s.profileRowText}>{item}</Text><Text style={s.profileArrow}>›</Text></Pressable>; })}</View></ScrollView>;
}

function BottomNav({ active, navigate }: any) {
  const items: [string, Screen, any][] = [["Home", "home", Home], ["Routine", "alarms", Calendar], ["Voice", "voice", Mic], ["Expenses", "expenses", ReceiptText], ["Profile", "profile", User]];
  return <View style={s.bottomNav}>{items.map(([label, target, Icon]) => target === "voice" ? <Pressable key={label} style={s.navMic} onPress={() => navigate(target)}><Mic size={23} color={colors.darkText} /></Pressable> : <Pressable key={label} style={[s.navItem, active === target && s.navItemActive]} onPress={() => navigate(target)}><Icon size={20} color={active === target ? colors.darkText : colors.lightMint} /><Text style={[s.navText, active === target && { color: colors.darkText }]}>{label}</Text></Pressable>)}</View>;
}

const s = StyleSheet.create({
  glass: { backgroundColor: "rgba(185,220,205,0.16)", borderWidth: 1, borderColor: "rgba(215,240,226,0.22)", borderRadius: 18 },
  welcomeSafe: { flex: 1, paddingHorizontal: 32, paddingBottom: 28, paddingTop: 22 },
  brand: { flexDirection: "row", alignItems: "center", marginBottom: 34 },
  brandMark: { width: 34, height: 34, borderRadius: 17, borderWidth: 3, borderColor: colors.text, alignItems: "center", justifyContent: "center", marginRight: 12 },
  brandInner: { width: 13, height: 13, borderRadius: 7, backgroundColor: colors.text },
  brandText: { color: colors.text, fontSize: 18, fontWeight: "700" },
  welcomeTitle: { color: colors.text, fontSize: 44, lineHeight: 46, fontWeight: "800", letterSpacing: -1 },
  subtitle: { color: colors.secondaryText, fontSize: 15, marginTop: 12 },
  featurePill: { height: 62, marginBottom: 12, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", gap: 12 },
  featureText: { color: colors.text, fontSize: 15, fontWeight: "700", marginLeft: 10 },
  welcomeButton: { height: 66, borderRadius: 33, backgroundColor: "#EAF5EF", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 12 },
  welcomeButtonText: { color: colors.darkText, fontSize: 17, fontWeight: "800" },
  header: { height: 58, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20 },
  headerTitle: { color: colors.text, fontSize: 21, fontWeight: "800" },
  screenContent: { paddingHorizontal: 20, paddingBottom: 110 },
  homeContent: { paddingHorizontal: 20, paddingBottom: 110 },
  homeHeader: { height: 78, flexDirection: "row", alignItems: "center" },
  orbSmall: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: colors.lightMint, backgroundColor: "rgba(188,228,207,0.18)", alignItems: "center", justifyContent: "center", marginRight: 12 },
  orbSmallCore: { width: 28, height: 28, borderRadius: 14, borderWidth: 6, borderColor: "#DCEFE5" },
  greeting: { color: colors.secondaryText, fontSize: 13 },
  greetingName: { color: colors.text, fontSize: 19, fontWeight: "800", marginTop: 2 },
  bell: { width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(215,240,226,0.12)", alignItems: "center", justifyContent: "center" },
  hero: { height: 188, borderRadius: 24, overflow: "hidden", backgroundColor: "#6A9180", justifyContent: "flex-end", padding: 14 },
  sun: { position: "absolute", width: 70, height: 70, borderRadius: 35, backgroundColor: "#FFE0A3", right: 38, top: 24, opacity: 0.95 },
  mountainBack: { position: "absolute", width: 230, height: 130, borderRadius: 115, backgroundColor: "#415F55", left: -80, bottom: -45, transform: [{ rotate: "-14deg" }] },
  mountainFront: { position: "absolute", width: 220, height: 120, borderRadius: 110, backgroundColor: "#263F38", right: -75, bottom: -48, transform: [{ rotate: "12deg" }] },
  heroText: { color: colors.text, fontSize: 19, fontWeight: "800", textAlign: "center", zIndex: 2 },
  featureGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: 16 },
  featureCard: { width: "31.5%", height: 92, borderRadius: 16, backgroundColor: "rgba(16,37,28,0.42)", borderWidth: 1, borderColor: "rgba(215,240,226,0.12)", alignItems: "center", justifyContent: "center", marginBottom: 10 },
  featureCardText: { color: colors.text, fontSize: 12, fontWeight: "700", marginTop: 8 },
  planCard: { padding: 12, marginTop: 2 },
  planHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  planTitle: { color: colors.text, fontSize: 16, fontWeight: "800" },
  viewAll: { color: colors.secondaryText, fontSize: 12 },
  taskRow: { height: 42, flexDirection: "row", alignItems: "center" },
  checkbox: { width: 17, height: 17, borderRadius: 3, borderWidth: 1.5, borderColor: colors.lightMint, alignItems: "center", justifyContent: "center", marginRight: 12 },
  checkboxDone: { backgroundColor: colors.mint },
  taskTitle: { color: colors.text, fontSize: 14, flex: 1 },
  taskDone: { textDecorationLine: "line-through", color: colors.secondaryText },
  taskTime: { color: colors.text, fontSize: 13 },
  rowCard: { minHeight: 82, paddingHorizontal: 16, marginBottom: 10, flexDirection: "row", alignItems: "center" },
  rowTitle: { color: colors.text, fontSize: 15, fontWeight: "800" },
  rowSubtitle: { color: colors.secondaryText, fontSize: 12, marginTop: 4 },
  alarmTime: { color: colors.text, fontSize: 16, fontWeight: "700", marginRight: 12 },
  toggle: { width: 42, height: 24, borderRadius: 12, backgroundColor: "rgba(245,250,247,0.28)", padding: 3, justifyContent: "center" },
  toggleOn: { backgroundColor: colors.mint },
  toggleKnob: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#F7FCF9" },
  toggleKnobOn: { alignSelf: "flex-end", backgroundColor: "#FFFFFF" },
  primaryWide: { height: 64, borderRadius: 32, backgroundColor: "#DDF1E6", marginTop: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  primaryWideText: { color: colors.darkText, fontSize: 16, fontWeight: "800" },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: "800", marginTop: 24, marginBottom: 10 },
  settingRow: { height: 72, marginBottom: 8, paddingHorizontal: 14, flexDirection: "row", alignItems: "center" },
  checklistHero: { height: 126, borderRadius: 20, backgroundColor: "rgba(22,49,40,0.38)", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  checklistHeroTitle: { color: colors.text, fontSize: 18, fontWeight: "800", marginTop: 8 },
  checklistCard: { paddingHorizontal: 12 },
  checklistRow: { height: 56, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "rgba(215,240,226,0.08)" },
  checklistIcon: { width: 28, color: colors.lightMint, fontSize: 18 },
  checklistTitle: { color: colors.text, fontSize: 15, flex: 1 },
  miniCheck: { width: 20, height: 20, borderRadius: 4, borderWidth: 1, borderColor: colors.secondaryText, alignItems: "center", justifyContent: "center" },
  miniCheckDone: { backgroundColor: colors.mint, borderColor: colors.mint },
  completedText: { color: colors.secondaryText, fontSize: 12, textAlign: "center", marginTop: 8 },
  segment: { height: 44, borderRadius: 22, backgroundColor: "rgba(16,37,28,0.38)", flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 8, marginBottom: 10 },
  segmentItem: { flex: 1, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  segmentActive: { backgroundColor: "rgba(215,240,226,0.18)" },
  segmentText: { color: colors.text, fontSize: 13, fontWeight: "700" },
  financeCard: { height: 164, flexDirection: "row", alignItems: "center", padding: 16 },
  donut: { width: 122, height: 122, borderRadius: 61, borderWidth: 15, borderColor: colors.mint, alignItems: "center", justifyContent: "center", marginRight: 15 },
  donutAmount: { color: colors.text, fontSize: 18, fontWeight: "800" },
  financeRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  incomeText: { color: colors.success, fontSize: 15, fontWeight: "800" },
  expenseText: { color: colors.expense, fontSize: 15, fontWeight: "800" },
  empty: { height: 70, alignItems: "center", justifyContent: "center" },
  transactionRow: { height: 68, marginBottom: 8, paddingHorizontal: 12, flexDirection: "row", alignItems: "center" },
  transactionIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(215,240,226,0.12)", alignItems: "center", justifyContent: "center", marginRight: 10 },
  micOrb: { width: 150, height: 150, borderRadius: 75, backgroundColor: "rgba(215,240,226,0.12)", borderWidth: 3, borderColor: "#DDF4E8", alignItems: "center", justifyContent: "center", shadowColor: "#D7F0E2", shadowOpacity: 0.7, shadowRadius: 16 },
  micTitle: { color: colors.text, fontSize: 22, fontWeight: "800", marginTop: 18 },
  micSubtitle: { color: colors.secondaryText, fontSize: 14, textAlign: "center", marginTop: 8, lineHeight: 20 },
  commandCard: { height: 62, borderRadius: 17, marginBottom: 10, paddingHorizontal: 16, flexDirection: "row", alignItems: "center" },
  commandText: { color: colors.text, fontSize: 13, marginLeft: 12, flex: 1 },
  chatContent: { paddingHorizontal: 20, paddingBottom: 20, paddingTop: 8 },
  chatBubble: { maxWidth: "82%", borderRadius: 15, padding: 12, marginBottom: 10 },
  aiBubble: { alignSelf: "flex-start", backgroundColor: "rgba(185,220,205,0.16)", borderWidth: 1, borderColor: "rgba(215,240,226,0.14)" },
  userBubble: { alignSelf: "flex-end", backgroundColor: colors.mint },
  chatText: { color: colors.text, fontSize: 14, lineHeight: 21 },
  chatInputWrap: { height: 68, marginHorizontal: 18, marginBottom: 82, borderRadius: 34, backgroundColor: "rgba(16,37,28,0.42)", borderWidth: 1, borderColor: "rgba(215,240,226,0.14)", flexDirection: "row", alignItems: "center", paddingHorizontal: 16 },
  chatInput: { flex: 1, color: colors.text, marginHorizontal: 10 },
  sendButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.mint, alignItems: "center", justifyContent: "center" },
  profileContent: { paddingHorizontal: 20, paddingBottom: 110 },
  profileHeader: { alignItems: "center", paddingTop: 14 },
  profilePhoto: { width: 82, height: 82, borderRadius: 41, backgroundColor: "#CFA976", borderWidth: 3, borderColor: "rgba(255,255,255,0.7)", alignItems: "center", justifyContent: "center" },
  profileName: { color: colors.text, fontSize: 20, fontWeight: "800", marginTop: 10 },
  editProfile: { color: colors.secondaryText, fontSize: 12, marginTop: 4 },
  profileRow: { height: 56, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "rgba(215,240,226,0.12)" },
  profileRowText: { color: colors.text, fontSize: 15, flex: 1, marginLeft: 14 },
  profileArrow: { color: colors.secondaryText, fontSize: 28 },
  bottomNav: { position: "absolute", left: 0, right: 0, bottom: 0, height: 82, backgroundColor: "rgba(16,37,28,0.9)", flexDirection: "row", alignItems: "center", justifyContent: "space-around", borderTopWidth: 1, borderTopColor: "rgba(215,240,226,0.10)" },
  navItem: { width: 62, height: 58, borderRadius: 29, alignItems: "center", justifyContent: "center" },
  navItemActive: { backgroundColor: colors.lightMint },
  navText: { color: colors.lightMint, fontSize: 10, marginTop: 4 },
  navMic: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.lightMint, alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: "#A9CFBE", marginTop: -18 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(8,20,15,0.72)", alignItems: "center", justifyContent: "center", padding: 24 },
  modalCard: { width: "100%", padding: 20 },
  modalTitle: { color: colors.text, fontSize: 20, fontWeight: "800", marginBottom: 14 },
  input: { height: 52, borderRadius: 12, borderWidth: 1, borderColor: "rgba(215,240,226,0.22)", color: colors.text, paddingHorizontal: 14, backgroundColor: "rgba(16,37,28,0.35)", marginBottom: 12 },
  primaryButton: { height: 52, borderRadius: 26, backgroundColor: colors.mint, alignItems: "center", justifyContent: "center" },
  primaryButtonText: { color: colors.darkText, fontWeight: "800", fontSize: 15 },
  linkText: { color: colors.secondaryText, textAlign: "center", marginTop: 14 },
  fieldLabel: { color: colors.secondaryText, fontSize: 13, marginBottom: 7 },
});
