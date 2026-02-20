/* ─── Save / Load / History system using localStorage ─────────────────────── */

const PREFIX = "no-exit";

// ─── Types ────────────────────────────────────────────────────────────────────

export type StoryId = "zoo" | "laundromat";

/** Complete denormalized snapshot stored per-story. */
export interface SaveSnapshot {
  storyId: StoryId;
  savedAt: number;                       // ms UTC timestamp
  state: Record<string, unknown>;        // full serialised GameState
  // Denormalised fields for quick display without deserialisation:
  sceneId: string;
  locationName: string;
  sceneCount: number;
  inventoryCount: number;
  inventory: string[];
  safetyLevel: number;
}

/** One completed playthrough, appended to the global history array. */
export interface HistoryEntry {
  id: string;
  storyId: StoryId;
  storyTitle: string;
  storyIcon: string;
  startedAt: number;
  endedAt: number;
  endingId: string;
  endingTitle: string;
  endingType: "good" | "bad" | "neutral" | "secret";
  sceneCount: number;
  inventory: string[];
}

// ─── Snapshot helpers ──────────────────────────────────────────────────────────

export function saveSnapshot(snapshot: SaveSnapshot): void {
  try {
    localStorage.setItem(
      `${PREFIX}:${snapshot.storyId}:save`,
      JSON.stringify(snapshot)
    );
  } catch {
    // storage full / private mode — silently ignore
  }
}

export function loadSnapshot(storyId: StoryId): SaveSnapshot | null {
  try {
    const raw = localStorage.getItem(`${PREFIX}:${storyId}:save`);
    if (!raw) return null;
    const snap = JSON.parse(raw) as SaveSnapshot;
    // Validate it's actually a playthrough (not just a title-screen save)
    if (!snap.state || snap.sceneId === "title") return null;
    return snap;
  } catch {
    return null;
  }
}

export function clearSnapshot(storyId: StoryId): void {
  try {
    localStorage.removeItem(`${PREFIX}:${storyId}:save`);
  } catch {}
}

// ─── History helpers ───────────────────────────────────────────────────────────

const HISTORY_KEY = `${PREFIX}:history`;
const HISTORY_MAX = 50;

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function pushHistory(entry: Omit<HistoryEntry, "id">): void {
  try {
    const history = getHistory();
    const newEntry: HistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    history.unshift(newEntry);
    if (history.length > HISTORY_MAX) history.splice(HISTORY_MAX);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {}
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {}
}

// ─── Display helpers ───────────────────────────────────────────────────────────

export function formatRelativeTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60_000) return "剛剛";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分鐘前`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小時前`;
  return `${Math.floor(diff / 86_400_000)} 天前`;
}

export function formatAbsoluteTime(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export const ENDING_TYPE_COLOR: Record<string, string> = {
  good: "text-emerald-400",
  neutral: "text-amber-400",
  bad: "text-red-400",
  secret: "text-purple-400",
};

export const ENDING_TYPE_BG: Record<string, string> = {
  good: "bg-emerald-500/10 border-emerald-500/30",
  neutral: "bg-amber-500/10 border-amber-500/30",
  bad: "bg-red-500/10 border-red-500/30",
  secret: "bg-purple-500/10 border-purple-500/30",
};
