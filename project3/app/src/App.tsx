import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  addEvent,
  clearEvents,
  countToday,
  formatTime,
  last7Days,
  lastEvent,
  loadEvents,
  removeEvent,
  type CoughEvent,
} from "./lib/storage";
import "./App.css";

function App() {
  const [events, setEvents] = useState<CoughEvent[]>(() => loadEvents());
  const [toast, setToast] = useState("");

  const today = countToday(events);
  const latest = lastEvent(events);
  const week = useMemo(() => last7Days(events), [events]);
  const recent = events.slice(0, 12);

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 1600);
  }

  function onLog() {
    setEvents((prev) => addEvent(prev));
    flash("已记录一次咳嗽");
  }

  function onUndo(id: string) {
    setEvents((prev) => removeEvent(prev, id));
    flash("已撤销");
  }

  function onClear() {
    if (!window.confirm("确定清空本机全部咳嗽记录？此操作不可恢复。")) return;
    setEvents(clearEvents());
    flash("已清空");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="brand">咳记 CoughLog</p>
          <h1>今日咳嗽</h1>
        </div>
        <button type="button" className="text-btn" onClick={onClear}>
          清空
        </button>
      </header>

      <section className="today-card">
        <strong className="today-count">{today}</strong>
        <p className="today-meta">
          {latest ? `上次记录 ${formatTime(latest.ts)}` : "今天还没有记录"}
        </p>
        <button type="button" className="log-btn" onClick={onLog}>
          记一次咳嗽
        </button>
        <p className="disclaimer">用于个人观察，不提供医疗诊断。</p>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>近 7 日</h2>
        </div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={week}>
              <XAxis dataKey="label" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} width={28} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ fill: "rgba(26,138,154,0.08)" }}
                formatter={(value) => [`${value ?? 0} 次`, "咳嗽"]}
              />
              <Bar dataKey="count" fill="#1a8a9a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>最近记录</h2>
          <span>{events.length} 次累计</span>
        </div>
        {recent.length === 0 ? (
          <p className="empty">点上方按钮开始记录</p>
        ) : (
          <ul className="event-list">
            {recent.map((e) => (
              <li key={e.id}>
                <span>{formatTime(e.ts)}</span>
                <button type="button" className="text-btn" onClick={() => onUndo(e.id)}>
                  撤销
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}

export default App;
