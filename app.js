// 小程序入口文件
App({
  /**
   * 小程序初始化时执行，全局只触发一次
   */
  onLaunch: function() {
    console.log('小程序启动');
    // 可以在这里进行一些初始化操作，比如登录、获取用户信息等
    // 注释掉云开发配置，因为这是一个演示项目
    // wx.cloud.init({
    //   env: 'dev-xxxx', // 实际项目中需要替换为真实的环境ID
    //   traceUser: true
    // })
  },

  /**
   * 小程序显示时触发
   */
  onShow: function() {
    console.log('小程序显示');
  },

  /**
   * 小程序隐藏时触发
   */
  onHide: function() {
    console.log('小程序隐藏');
  },

  /**
   * 小程序发生错误时触发
   */
  onError: function(error) {
    console.error('小程序发生错误:', error);
  },

  // 全局数据
  globalData: {
    userInfo: null,
    hasLogin: false
  }
})