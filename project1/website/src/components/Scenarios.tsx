import { motion } from "framer-motion";
import "./Scenarios.css";

const scenarios = [
  {
    title: "冰箱门家庭备忘",
    body: "购物清单、放学接送、周末安排——全家人路过就能看到。",
  },
  {
    title: "工位任务提醒",
    body: "今日重点、会议时间、临时待办，从手机推到桌面一角。",
  },
  {
    title: "老人用药提醒",
    body: "大字清晰、无需翻手机，定时刷新今日药单与注意事项。",
  },
  {
    title: "商铺营业信息",
    body: "营业时间、促销公告、排队提示，远程更新，随时改版。",
  },
];

export function Scenarios() {
  return (
    <section className="section scenarios" id="scenarios">
      <div className="container">
        <motion.div
          className="scenarios-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">Scenes</span>
          <h2 className="section-title">一个屏幕，多种生活场景</h2>
          <p className="section-lead">
            从家庭到办公，从看护到门店——墨贴把信息留在该出现的地方。
          </p>
        </motion.div>

        <div className="scenarios-grid">
          {scenarios.map((item, index) => (
            <motion.article
              key={item.title}
              className="scenario-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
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
