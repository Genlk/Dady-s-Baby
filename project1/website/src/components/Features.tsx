import { motion } from "framer-motion";
import "./Features.css";

const features = [
  {
    title: "手机远程编辑",
    body: "文字、待办、图片与二维码，随时在 App 或微信小程序里改，一键推送到墨水屏。",
  },
  {
    title: "磁吸随处贴",
    body: "背面磁吸 + 防滑硅胶，冰箱门、白板、金属柜门轻轻一贴，不占桌面。",
  },
  {
    title: "长续航低打扰",
    body: "墨水屏静态显示、深度睡眠唤醒，目标续航 1–3 个月，日常几乎无感耗电。",
  },
];

export function Features() {
  return (
    <section className="section features" id="features">
      <div className="container">
        <motion.div
          className="features-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">Why InkPad</span>
          <h2 className="section-title">为真实生活设计的远程备忘</h2>
          <p className="section-lead">
            备忘不该困在手机通知里。墨贴把关键信息留在视线所及之处，用 App
            远程更新，让家庭与团队始终同频。
          </p>
        </motion.div>

        <div className="features-list">
          {features.map((item, index) => (
            <motion.article
              key={item.title}
              className="feature-row"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <span className="feature-index">0{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
