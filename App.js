import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, ScrollView, TouchableOpacity, TextInput,
  StatusBar, StyleSheet, Alert
} from "react-native";

const PURPLE = "#9B5CFF";
const BG = "#090711";
const PANEL = "#171224";
const MUTED = "#A79BB9";

const initialTournaments = [
  { id: "BR-01", mode: "BR SQUAD", title: "Nightfall Battle Royale", type: "Battle Royale", format: "Squad • 4 players", entry: "Free", prize: "Practice event", time: "Today • 8:30 PM", slots: "8 / 12 teams", status: "Open" },
  { id: "CS-02", mode: "CS 4V4", title: "Purple Clash Series", type: "Clash Squad", format: "4 vs 4", entry: "Free", prize: "Practice event", time: "Tomorrow • 7:00 PM", slots: "5 / 8 teams", status: "Open" },
  { id: "BR-03", mode: "BR SOLO", title: "Solo Survival Cup", type: "Battle Royale", format: "Solo • 1 player", entry: "Free", prize: "Practice event", time: "Tomorrow • 9:00 PM", slots: "21 / 48 players", status: "Filling fast" },
];

function Pill({ children, color = PURPLE }) {
  return <View style={[styles.pill, { borderColor: color + "88", backgroundColor: color + "20" }]}><Text style={[styles.pillText, { color }]}>{children}</Text></View>;
}
function Button({ title, onPress, secondary = false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.button, secondary && styles.buttonSecondary]}><Text style={[styles.buttonText, secondary && { color: "#D8C7F5" }]}>{title}</Text></TouchableOpacity>;
}
function Header({ title, subtitle }) {
  return <View style={styles.header}><Text style={styles.brand}>SOLOX<Text style={{ color: PURPLE }}>ESPORTS</Text></Text><Text style={styles.heading}>{title}</Text>{subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}</View>;
}
function TournamentCard({ item, onJoin }) {
  return <View style={styles.card}>
    <View style={styles.cardTop}><Pill>{item.mode}</Pill><Text style={styles.status}>{item.status}</Text></View>
    <Text style={styles.cardTitle}>{item.title}</Text>
    <Text style={styles.sub}>{item.format}  ·  {item.time}</Text>
    <View style={styles.statsRow}>
      <View><Text style={styles.statLabel}>ENTRY</Text><Text style={styles.statValue}>{item.entry}</Text></View>
      <View><Text style={styles.statLabel}>PRIZE</Text><Text style={styles.statValue}>{item.prize}</Text></View>
      <View><Text style={styles.statLabel}>SLOTS</Text><Text style={styles.statValue}>{item.slots}</Text></View>
    </View>
    <Button title="View & register" onPress={() => onJoin(item)} />
  </View>;
}

export default function App() {
  const [tab, setTab] = useState("Home");
  const [filter, setFilter] = useState("All");
  const [joined, setJoined] = useState([]);
  const [playerName, setPlayerName] = useState("PlayerOne");
  const [uid, setUid] = useState("");
  const [team, setTeam] = useState("SoloX Squad");
  const [adminMode, setAdminMode] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [tournaments, setTournaments] = useState(initialTournaments);

  const visible = useMemo(() => tournaments.filter(t => filter === "All" || t.type === filter), [filter, tournaments]);

  const joinTournament = (item) => {
    Alert.alert(
      item.title,
      "This is a free demo registration. No entry fee, betting or cash wagering is collected.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Register", onPress: () => {
          if (!joined.includes(item.id)) setJoined([...joined, item.id]);
          Alert.alert("Registration saved", "You are registered in this demo on this device.");
        }}
      ]
    );
  };

  const createTournament = () => {
    if (!newTitle.trim()) return Alert.alert("Add a title", "Enter a tournament name first.");
    const item = {
      id: "CUSTOM-" + (tournaments.length + 1),
      mode: "BR SQUAD", title: newTitle.trim(), type: "Battle Royale",
      format: "Squad • 4 players", entry: "Free", prize: "Practice event",
      time: "Schedule to be announced", slots: "0 / 12 teams", status: "Draft"
    };
    setTournaments([item, ...tournaments]);
    setNewTitle("");
    Alert.alert("Tournament created", "Your local demo tournament has been added.");
  };

  const Home = () => <ScrollView contentContainerStyle={styles.content}>
    <View style={styles.hero}>
      <Pill>SEASON 01 • COMMUNITY</Pill>
      <Text style={styles.heroTitle}>PLAY BOLD.{"\n"}RISE TO THE TOP.</Text>
      <Text style={styles.sub}>Your arena for Free Fire MAX community tournaments.</Text>
      <View style={styles.heroActions}><Button title="Explore tournaments" onPress={() => setTab("Tournaments")} /><Button title="Leaderboard" secondary onPress={() => setTab("Leaderboard")} /></View>
      <Text style={styles.glow}>✦  SOLOX ARENA  ✦</Text>
    </View>
    <Text style={styles.sectionTitle}>Featured matches</Text>
    {tournaments.slice(0, 2).map(item => <TournamentCard key={item.id} item={item} onJoin={joinTournament} />)}
    <Text style={styles.sectionTitle}>Your activity</Text>
    <View style={styles.card}><Text style={styles.statValue}>{joined.length} registrations</Text><Text style={styles.sub}>Your joined matches appear in your profile.</Text></View>
  </ScrollView>;

  const Tournaments = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Tournaments" subtitle="Choose your mode and enter the arena." />
    <View style={styles.filters}>{["All", "Battle Royale", "Clash Squad"].map(x => <TouchableOpacity key={x} onPress={() => setFilter(x)} style={[styles.filter, filter === x && styles.filterActive]}><Text style={[styles.filterText, filter === x && { color: "#fff" }]}>{x === "Battle Royale" ? "BR" : x === "Clash Squad" ? "CS" : x}</Text></TouchableOpacity>)}</View>
    {visible.map(item => <TournamentCard key={item.id} item={item} onJoin={joinTournament} />)}
    {visible.length === 0 && <Text style={styles.sub}>No tournaments in this category yet.</Text>}
  </ScrollView>;

  const Leaderboard = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Leaderboard" subtitle="Demo standings • reset each season" />
    {[["01", "ShadowX", "1,850"], ["02", "K4M1_FF", "1,620"], ["03", "NovaRush", "1,410"], ["04", "ToxicAim", "1,180"], ["05", "Your profile", "—"]].map((p, i) =>
      <View key={p[0]} style={styles.rankRow}><Text style={styles.rank}>{p[0]}</Text><View style={{ flex: 1 }}><Text style={styles.statValue}>{p[1]}</Text><Text style={styles.statLabel}>{i === 0 ? "SEASON LEADER" : "COMMUNITY PLAYER"}</Text></View><Text style={styles.points}>{p[2]}</Text></View>
    )}
    <Text style={styles.note}>Sample leaderboard data for the prototype. Connect a verified results backend before publishing real rankings.</Text>
  </ScrollView>;

  const Profile = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Player profile" subtitle="Set up your player identity." />
    <View style={styles.avatar}><Text style={styles.avatarText}>{(playerName[0] || "P").toUpperCase()}</Text></View>
    <Text style={styles.label}>PLAYER NAME</Text><TextInput value={playerName} onChangeText={setPlayerName} style={styles.input} placeholder="Enter player name" placeholderTextColor={MUTED} />
    <Text style={styles.label}>FREE FIRE MAX UID</Text><TextInput value={uid} onChangeText={setUid} style={styles.input} placeholder="Enter your in-game UID" placeholderTextColor={MUTED} keyboardType="number-pad" />
    <Text style={styles.label}>TEAM NAME</Text><TextInput value={team} onChangeText={setTeam} style={styles.input} placeholder="Enter team name" placeholderTextColor={MUTED} />
    <View style={styles.card}><Text style={styles.cardTitle}>My registrations</Text><Text style={styles.sub}>{joined.length ? joined.join("  •  ") : "You haven't joined a tournament yet."}</Text></View>
    <Button title={adminMode ? "Close admin dashboard" : "Open admin dashboard"} secondary onPress={() => setAdminMode(!adminMode)} />
    {adminMode && <View style={styles.card}>
      <Pill>ADMIN • LOCAL DEMO</Pill><Text style={styles.cardTitle}>Admin dashboard</Text>
      <Text style={styles.sub}>Create a free community tournament. This prototype does not include payments or live room credentials.</Text>
      <TextInput value={newTitle} onChangeText={setNewTitle} style={styles.input} placeholder="New tournament title" placeholderTextColor={MUTED} />
      <Button title="Create tournament" onPress={createTournament} />
      <Text style={styles.label}>TOURNAMENTS: {tournaments.length}</Text>
      {tournaments.map(t => <Text key={t.id} style={styles.sub}>• {t.title} — {t.status}</Text>)}
    </View>}
  </ScrollView>;

  const pages = { Home, Tournaments, Leaderboard, Profile };
  const Page = pages[tab];

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={BG} />
    <View style={styles.topGlow} />
    <Page />
    <View style={styles.nav}>{["Home", "Tournaments", "Leaderboard", "Profile"].map((x, i) =>
      <TouchableOpacity key={x} onPress={() => setTab(x)} style={styles.navItem}>
        <Text style={[styles.navIcon, tab === x && { color: PURPLE }]}>{["⌂", "⚔", "♛", "◉"][i]}</Text>
        <Text style={[styles.navText, tab === x && { color: "#fff" }]}>{x}</Text>
      </TouchableOpacity>
    )}</View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  topGlow: { position: "absolute", top: -100, right: -80, width: 260, height: 260, borderRadius: 130, backgroundColor: "#51218A", opacity: 0.18 },
  content: { padding: 20, paddingBottom: 110 },
  header: { marginTop: 14, marginBottom: 18 },
  brand: { color: "#fff", fontWeight: "900", letterSpacing: 2, fontSize: 13, marginBottom: 15 },
  heading: { color: "#fff", fontSize: 30, fontWeight: "900", letterSpacing: -0.7 },
  sub: { color: MUTED, fontSize: 13, lineHeight: 20, marginTop: 6 },
  hero: { backgroundColor: "#1B1230", borderWidth: 1, borderColor: "#7540B4", borderRadius: 26, padding: 22, marginTop: 10, overflow: "hidden" },
  heroTitle: { color: "#fff", fontSize: 35, lineHeight: 39, fontWeight: "900", marginTop: 22 },
  heroActions: { gap: 10, marginTop: 22 },
  glow: { color: "#B98BFF", letterSpacing: 3, fontWeight: "800", marginTop: 25, textAlign: "center", fontSize: 11 },
  pill: { alignSelf: "flex-start", borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 30 },
  pillText: { fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  sectionTitle: { color: "#fff", fontSize: 19, fontWeight: "800", marginTop: 25, marginBottom: 12 },
  card: { backgroundColor: PANEL, borderWidth: 1, borderColor: "#332547", borderRadius: 20, padding: 16, marginBottom: 13 },
  cardTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  status: { color: "#C6A5FF", fontSize: 11, fontWeight: "700" },
  cardTitle: { color: "#fff", fontWeight: "800", fontSize: 17, marginTop: 14 },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 18, marginBottom: 16 },
  statLabel: { color: "#8C7D9F", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  statValue: { color: "#fff", fontSize: 13, fontWeight: "800", marginTop: 5 },
  button: { backgroundColor: PURPLE, borderRadius: 13, paddingVertical: 13, paddingHorizontal: 16, alignItems: "center", justifyContent: "center" },
  buttonSecondary: { backgroundColor: "#2A1C40", borderWidth: 1, borderColor: "#67439A" },
  buttonText: { color: "#fff", fontSize: 13, fontWeight: "900" },
  filters: { flexDirection: "row", gap: 8, marginBottom: 16 },
  filter: { borderRadius: 20, borderWidth: 1, borderColor: "#443451", paddingVertical: 9, paddingHorizontal: 15 },
  filterActive: { backgroundColor: "#713CC0", borderColor: PURPLE },
  filterText: { color: MUTED, fontWeight: "800", fontSize: 12 },
  rankRow: { flexDirection: "row", alignItems: "center", backgroundColor: PANEL, borderColor: "#332547", borderWidth: 1, borderRadius: 16, padding: 16, marginBottom: 10 },
  rank: { color: PURPLE, fontSize: 19, fontWeight: "900", width: 48 },
  points: { color: "#D8C4FF", fontWeight: "900" },
  note: { color: MUTED, fontSize: 11, lineHeight: 18, marginTop: 15 },
  avatar: { width: 78, height: 78, borderRadius: 24, backgroundColor: "#39215C", borderColor: PURPLE, borderWidth: 1, alignItems: "center", justifyContent: "center", alignSelf: "center", marginVertical: 10 },
  avatarText: { color: "#fff", fontSize: 32, fontWeight: "900" },
  label: { color: "#B9A9CA", fontSize: 10, fontWeight: "900", letterSpacing: 1, marginTop: 17, marginBottom: 8 },
  input: { color: "#fff", backgroundColor: "#120D1C", borderWidth: 1, borderColor: "#443451", borderRadius: 12, padding: 13, marginBottom: 5 },
  nav: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#100B19", borderTopWidth: 1, borderTopColor: "#30213F", flexDirection: "row", justifyContent: "space-around", paddingTop: 10, paddingBottom: 14 },
  navItem: { alignItems: "center", minWidth: 70 },
  navIcon: { color: "#8D7D9E", fontSize: 21, fontWeight: "900" },
  navText: { color: "#8D7D9E", fontSize: 9, marginTop: 4, fontWeight: "700" },
});
