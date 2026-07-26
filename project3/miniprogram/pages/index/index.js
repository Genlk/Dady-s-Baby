const {
  loadEvents,
  saveEvents,
  uid,
  formatTime,
  countToday,
  last7Days,
} = require("../../utils/storage");

Page({
  data: {
    todayCount: 0,
    latestText: "今天还没有记录",
    week: [],
  },

  onShow() {
    this.refresh();
  },

  refresh() {
    const events = loadEvents();
    const latest = events[0];
    this.setData({
      todayCount: countToday(events),
      latestText: latest ? `上次记录 ${formatTime(latest.ts)}` : "今天还没有记录",
      week: last7Days(events),
    });
  },

  onLog() {
    const events = loadEvents();
    events.unshift({ id: uid(), ts: Date.now() });
    saveEvents(events);
    this.refresh();
    wx.showToast({ title: "已记录", icon: "success" });
  },

  onClear() {
    wx.showModal({
      title: "清空数据",
      content: "确定清空本机全部咳嗽记录？",
      success: (res) => {
        if (!res.confirm) return;
        saveEvents([]);
        this.refresh();
        wx.showToast({ title: "已清空", icon: "none" });
      },
    });
  },
});
