# 云端服务

技术栈（见设计方案）：FastAPI + PostgreSQL + Redis，文件存储可用 MinIO / 对象存储。

## 规划模块

- 用户与设备管理
- 备忘内容管理
- 定时任务调度
- 图片 / 文字排版（服务端渲染位图）
- HTTPS / MQTT
- OTA 升级

## 设备同步协议（摘要）

设备上报示例：

```json
{
  "device_id": "NOTE-00125",
  "firmware": "1.0.3",
  "content_version": 152,
  "battery": 78,
  "wifi_rssi": -61
}
```

服务端返回示例：

```json
{
  "has_update": true,
  "content_version": 153,
  "image_url": "https://server/content/153.bin",
  "refresh_mode": "full",
  "next_wakeup": 3600
}
```

## 本地开发（待实现）

```bash
# 依赖与启动方式将在阶段一补充
```
