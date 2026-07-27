import { motion } from "framer-motion";
import "./Why.css";

export function Why() {
  return (
    <section className="section why" id="why">
      <div className="container why-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Why count</span>
          <h2 className="section-title">咳嗽很常见，却很少被认真数过</h2>
          <p className="section-lead">
            「好像咳得更多了」往往只是感觉。咳记把模糊印象变成可回顾的次数与趋势，方便你与家人或医生沟通时有据可依。
          </p>
        </motion.div>
        <motion.p
          className="why-note"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          咳记用于个人观察与习惯记录，不提供诊断，也不能替代专业医疗建议。
        </motion.p>
      </div>
    </section>
  );
}
