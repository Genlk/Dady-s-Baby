const { loadEvents, saveEvents, formatTime } = require("../../utils/storage");

Page({
  data: {
    list: [],
    total: 0,
  },

  onShow() {
    this.refresh();
  },

  refresh() {
    const events = loadEvents();
    this.setData({
      total: events.length,
      list: events.slice(0, 100).map((e) => ({
        id: e.id,
        time: formatTime(e.ts),
      })),
    });
  },

  onUndo(e) {
    const { id } = e.currentTarget.dataset;
    const next = loadEvents().filter((item) => item.id !== id);
    saveEvents(next);
    this.refresh();
    wx.showToast({ title: "已撤销", icon: "none" });
  },
});
