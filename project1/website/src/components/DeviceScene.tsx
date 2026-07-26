import { motion } from "framer-motion";
import "./DeviceScene.css";

export function DeviceScene() {
  return (
    <div className="device-scene" aria-hidden="true">
      <div className="scene-surface" />
      <motion.div
        className="device"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="device-bezel">
          <div className="device-screen">
            <div className="screen-header">家庭备忘</div>
            <ul className="screen-list">
              <li>买牛奶 · 鸡蛋</li>
              <li>晚 7 点家长会</li>
              <li>倒垃圾 · 周三</li>
            </ul>
            <div className="screen-footer">
              <span>电量 86%</span>
              <span>已同步</span>
            </div>
          </div>
        </div>
        <div className="device-magnet" />
      </motion.div>
      <motion.div
        className="phone-hint"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55, duration: 0.7 }}
      >
        <div className="phone-body">
          <div className="phone-notch" />
          <div className="phone-ui">
            <strong>墨贴</strong>
            <p>推送更新</p>
            <span className="phone-pulse" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
