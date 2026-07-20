"""FastAPI 入口：阶段一先提供健康检查与设备同步占位接口。"""

from fastapi import FastAPI

app = FastAPI(
    title="E-Ink Memo Pad API",
    description="磁吸式远程墨水屏备忘贴云端服务",
    version="0.1.0",
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/devices/{device_id}/sync")
def device_sync(device_id: str, payload: dict) -> dict:
    """设备唤醒后同步内容版本（占位实现）。"""
    return {
        "has_update": False,
        "content_version": int(payload.get("content_version", 0)),
        "image_url": None,
        "refresh_mode": "none",
        "next_wakeup": 900,
        "device_id": device_id,
    }
