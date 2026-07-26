import { motion } from "framer-motion";
import "./AppSection.css";

const capabilities = [
  "设备绑定与 Wi-Fi 配网",
  "文字 / 待办 / 二维码编辑",
  "立即推送与定时任务",
  "模板复用与历史回看",
  "电量与在线状态",
  "家庭成员共享设备",
];

export function AppSection() {
  return (
    <section className="section app-section" id="app">
      <div className="container app-grid">
        <motion.div
          className="app-copy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">Companion App</span>
          <h2 className="section-title">手机在手，备忘随心</h2>
          <p className="section-lead">
            微信小程序与 App 同步能力：编辑内容、安排定时、查看设备状态，把墨贴真正融入日常。
          </p>
          <ul className="app-caps">
            {capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="app-actions">
            <a className="btn btn-teal" href="#contact">
              预约体验
            </a>
            <a className="btn btn-ghost" href="#tech">
              查看技术细节
            </a>
          </div>
        </motion.div>

        <motion.div
          className="app-visual"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <div className="app-phone">
            <div className="app-phone-screen">
              <header>
                <span>我的设备</span>
                <em>+ 添加</em>
              </header>
              <div className="app-device-card">
                <strong>客厅冰箱 · 墨贴</strong>
                <p>今日备忘 · 已同步</p>
                <div className="app-meter">
                  <span style={{ width: "86%" }} />
                </div>
                <small>电量 86% · Wi-Fi 良好</small>
              </div>
              <div className="app-quick">
                <button type="button">编辑内容</button>
                <button type="button">定时推送</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
