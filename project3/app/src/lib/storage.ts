export type CoughEvent = {
  id: string;
  ts: number;
};

const STORAGE_KEY = "coughlog.events.v1";

function uid() {
  return `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function loadEvents(): CoughEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CoughEvent[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((e) => typeof e?.ts === "number" && typeof e?.id === "string");
  } catch {
    return [];
  }
}

export function saveEvents(events: CoughEvent[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export function addEvent(events: CoughEvent[]): CoughEvent[] {
  const next = [{ id: uid(), ts: Date.now() }, ...events];
  saveEvents(next);
  return next;
}

export function removeEvent(events: CoughEvent[], id: string): CoughEvent[] {
  const next = events.filter((e) => e.id !== id);
  saveEvents(next);
  return next;
}

export function clearEvents(): CoughEvent[] {
  saveEvents([]);
  return [];
}

function startOfDay(ts: number) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function countToday(events: CoughEvent[], now = Date.now()) {
  const start = startOfDay(now);
  return events.filter((e) => e.ts >= start).length;
}

export function lastEvent(events: CoughEvent[]) {
  return events[0] ?? null;
}

export function last7Days(events: CoughEvent[], now = Date.now()) {
  const days: { key: string; label: string; count: number }[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const start = d.getTime();
    const end = start + 24 * 60 * 60 * 1000;
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    const key = d.toISOString().slice(0, 10);
    const count = events.filter((e) => e.ts >= start && e.ts < end).length;
    days.push({ key, label, count });
  }
  return days;
}

export function formatTime(ts: number) {
  const d = new Date(ts);
  const hh = `${d.getHours()}`.padStart(2, "0");
  const mm = `${d.getMinutes()}`.padStart(2, "0");
  const ss = `${d.getSeconds()}`.padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}:${ss}`;
}
