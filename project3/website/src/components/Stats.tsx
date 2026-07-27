import { motion } from "framer-motion";
import "./Stats.css";

const stats = [
  { value: "1 键", label: "记一次咳嗽" },
  { value: "7 日", label: "趋势一眼看清" },
  { value: "本地", label: "数据默认不出设备" },
  { value: "双端", label: "Web + 小程序" },
];

export function Stats() {
  return (
    <section className="stats" aria-label="产品亮点">
      <div className="container stats-grid">
        {stats.map((item, i) => (
          <motion.div
            key={item.label}
            className="stat-item"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
