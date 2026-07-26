import { motion } from "framer-motion";
import "./Stats.css";

const stats = [
  { value: "1–3 月", label: "目标续航" },
  { value: "4.2\"", label: "墨水屏" },
  { value: "秒级", label: "手机推送" },
  { value: "多设备", label: "家庭共享" },
];

export function Stats() {
  return (
    <section className="stats" aria-label="产品亮点数据">
      <div className="container stats-grid">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            className="stat-item"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
