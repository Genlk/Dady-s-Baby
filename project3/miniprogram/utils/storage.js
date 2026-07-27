const STORAGE_KEY = "coughlog.events.v1";

function loadEvents() {
  return wx.getStorageSync(STORAGE_KEY) || [];
}

function saveEvents(events) {
  wx.setStorageSync(STORAGE_KEY, events);
}

function uid() {
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function formatTime(ts) {
  const d = new Date(ts);
  const p = (n) => `${n}`.padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function countToday(events) {
  const start = startOfDay(Date.now());
  return events.filter((e) => e.ts >= start).length;
}

function last7Days(events) {
  const days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const start = d.getTime();
    const end = start + 86400000;
    const count = events.filter((e) => e.ts >= start && e.ts < end).length;
    days.push({
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      count,
      height: Math.max(8, count * 12),
    });
  }
  const max = Math.max(1, ...days.map((d) => d.count));
  return days.map((d) => ({
    ...d,
    height: Math.max(8, Math.round((d.count / max) * 100)),
  }));
}

module.exports = {
  loadEvents,
  saveEvents,
  uid,
  formatTime,
  countToday,
  last7Days,
};
