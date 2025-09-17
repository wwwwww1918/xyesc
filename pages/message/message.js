// 消息页面逻辑文件
Page({
  /**
   * 页面的初始数据
   */
  data: {
    messageList: [], // 消息列表数据
    unreadCount: 0, // 未读消息总数
    loading: false // 是否正在加载数据
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.loadMessageList();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    // 每次显示页面时，可以选择重新加载数据
    if (this.data.messageList.length === 0) {
      this.loadMessageList();
    }
  },

  /**
   * 加载消息列表
   */
  loadMessageList: function() {
    const that = this;
    
    // 模拟数据加载
    this.setData({
      loading: true
    });

    // 模拟网络请求延迟
    setTimeout(function() {
      // 模拟消息数据
      const mockMessages = [
        {
          id: 'm1',
          type: 'chat', // 消息类型：chat(聊天消息), system(系统消息), notice(通知消息)
          fromUser: {
            id: 's1',
            name: '小明',
            avatar: '/images/user-avatar.png'
          },
          content: '你好，请问这个手机还在吗？',
          time: '10分钟前',
          unread: true,
          goodsId: '1',
          goodsTitle: 'iPhone 12 128G 蓝色 9成新'
        },
        {
          id: 'm2',
          type: 'chat',
          fromUser: {
            id: 's2',
            name: '小红',
            avatar: '/images/user-avatar.png'
          },
          content: '价格可以再便宜一点吗？',
          time: '30分钟前',
          unread: true,
          goodsId: '4',
          goodsTitle: '耐克运动鞋 42码 8成新'
        },
        {
          id: 'm3',
          type: 'system',
          title: '系统通知',
          content: '您的商品已成功发布！',
          time: '2小时前',
          unread: false
        },
        {
          id: 'm4',
          type: 'notice',
          title: '活动通知',
          content: '校园二手交易节开始啦，快来参加吧！',
          time: '昨天',
          unread: false
        },
        {
          id: 'm5',
          type: 'chat',
          fromUser: {
            id: 's3',
            name: '小李',
            avatar: '/images/user-avatar.png'
          },
          content: '我想了解一下这本书的具体情况',
          time: '3天前',
          unread: false,
          goodsId: '3',
          goodsTitle: 'Python编程从入门到精通 第二版'
        }
      ];

      // 计算未读消息数量
      let unreadCount = 0;
      mockMessages.forEach(message => {
        if (message.unread) {
          unreadCount++;
        }
      });

      that.setData({
        messageList: mockMessages,
        unreadCount: unreadCount,
        loading: false
      });
    }, 1000);
  },

  /**
   * 点击进入聊天详情
   */
  viewMessageDetail: function(e) {
    const messageId = e.currentTarget.dataset.id;
    const messageType = e.currentTarget.dataset.type;
    
    // 如果是聊天消息，显示提示信息
    if (messageType === 'chat') {
      wx.showToast({
        title: '聊天功能开发中',
        icon: 'none'
      });
    }
    // 如果是系统消息或通知，显示消息详情
    else {
      wx.showModal({
        title: e.currentTarget.dataset.title || '消息详情',
        content: e.currentTarget.dataset.content,
        showCancel: false
      });
    }
    
    // 将消息标记为已读
    this.markAsRead(messageId);
  },

  /**
   * 将消息标记为已读
   */
  markAsRead: function(messageId) {
    const messageList = this.data.messageList;
    let unreadCount = this.data.unreadCount;
    
    for (let i = 0; i < messageList.length; i++) {
      if (messageList[i].id === messageId && messageList[i].unread) {
        messageList[i].unread = false;
        unreadCount--;
        break;
      }
    }
    
    this.setData({
      messageList: messageList,
      unreadCount: unreadCount
    });
  },

  /**
   * 删除消息
   */
  deleteMessage: function(e) {
    const messageId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条消息吗？',
      success: res => {
        if (res.confirm) {
          const messageList = this.data.messageList;
          const newMessageList = messageList.filter(message => message.id !== messageId);
          
          this.setData({
            messageList: newMessageList
          });
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function() {
    this.loadMessageList();
    wx.stopPullDownRefresh();
  }
})