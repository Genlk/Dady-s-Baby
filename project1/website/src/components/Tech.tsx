import { motion } from "framer-motion";
import "./Tech.css";

const techPoints = [
  {
    title: "端云协同渲染",
    body: "服务端完成中文排版与位图生成，设备只负责下载显示，稳定且省电。",
  },
  {
    title: "蓝牙配网 · Wi-Fi 同步",
    body: "首次一键配网，日常按周期唤醒联网，支持省电 / 平衡 / 实时三种模式。",
  },
  {
    title: "本地缓存不断显",
    body: "断网仍保留最近内容；OTA 签名升级，设备密钥独立隔离。",
  },
  {
    title: "隐私与权限",
    body: "用户间严格隔离设备权限，绑定需扫码或验证码，传输全程 HTTPS。",
  },
];

export function Tech() {
  return (
    <section className="section tech" id="tech">
      <div className="container">
        <motion.div
          className="tech-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">Technology</span>
          <h2 className="section-title">为长续航而生的技术底座</h2>
          <p className="section-lead">
            ESP32-S3 + 墨水屏 + 云端排版，让每一次刷新都可靠、省电、可扩展。
          </p>
        </motion.div>

        <div className="tech-grid">
          {techPoints.map((item, index) => (
            <motion.article
              key={item.title}
              className="tech-item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
