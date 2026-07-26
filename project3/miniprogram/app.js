App({
  onLaunch() {
    const stored = wx.getStorageSync("coughlog.events.v1");
    if (!stored) {
      wx.setStorageSync("coughlog.events.v1", []);
    }
  },
});
