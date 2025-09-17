// 个人主页逻辑文件
Page({
  /**
   * 页面的初始数据
   */
  data: {
    userInfo: {
      avatar: '/images/user-avatar.png', // 用户头像
      nickname: '校园用户', // 用户昵称
      school: 'XX大学', // 学校名称
      studentId: '20230001', // 学号
      joinTime: '2023-09-01' // 注册时间
    },
    stats: {
      published: 12, // 已发布商品数
      sold: 8, // 已售出商品数
      collected: 25, // 收藏商品数
      chats: 18 // 聊天消息数
    },
    myPublished: [], // 我发布的商品列表
    myCollected: [], // 我收藏的商品列表
    showPublished: true, // 是否显示发布列表
    loading: false // 是否正在加载数据
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.loadUserData();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    // 每次显示页面时，可以选择重新加载数据
    if (this.data.myPublished.length === 0) {
      this.loadUserData();
    }
  },

  /**
   * 加载用户数据
   */
  loadUserData: function() {
    const that = this;
    
    // 模拟数据加载
    this.setData({
      loading: true
    });

    // 模拟网络请求延迟
    setTimeout(function() {
      // 模拟我发布的商品数据
      const myPublished = [
        {
          id: '6',
          title: 'MacBook Pro 2020 13寸',
          price: 5800,
          images: '/images/iphone.jpg',
          status: 'selling', // 出售状态：selling(出售中), sold(已售出)
          time: '3天前',
          likes: 35
        },
        {
          id: '7',
          title: '专业相机 佳能EOS 80D',
          price: 4200,
          images: '/images/iphone.jpg',
          status: 'selling',
          time: '1周前',
          likes: 22
        },
        {
          id: '8',
          title: '机械键盘 青轴 RGB背光',
          price: 150,
          images: '/images/iphone.jpg',
          status: 'sold',
          time: '2周前',
          likes: 12
        }
      ];

      // 模拟我收藏的商品数据
      const myCollected = [
        {
          id: '1',
          title: 'iPhone 12 128G 蓝色 9成新',
          price: 3299,
          images: '/images/iphone.jpg',
          seller: {
            id: 's1',
            name: '小明',
            avatar: '/images/user-avatar.png'
          },
          time: '2小时前',
          likes: 42
        },
        {
          id: '4',
          title: '耐克运动鞋 42码 8成新',
          price: 150,
          images: '/images/iphone.jpg',
          seller: {
            id: 's4',
            name: '小王',
            avatar: '/images/user-avatar.png'
          },
          time: '3天前',
          likes: 23
        }
      ];

      that.setData({
        myPublished: myPublished,
        myCollected: myCollected,
        loading: false
      });
    }, 1000);
  },

  /**
   * 切换显示发布/收藏列表
   */
  switchTab: function(e) {
    const showPublished = e.currentTarget.dataset.type === 'published';
    this.setData({
      showPublished: showPublished
    });
  },

  /**
   * 查看商品详情
   */
  viewGoodsDetail: function(e) {
    const goodsId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/detail/detail?id=' + goodsId
    });
  },

  /**
   * 编辑商品
   */
  editGoods: function(e) {
    const goodsId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: '/pages/publish/publish?id=' + goodsId
    });
  },

  /**
   * 删除商品
   */
  deleteGoods: function(e) {
    const goodsId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这件商品吗？',
      success: res => {
        if (res.confirm) {
          const myPublished = this.data.myPublished;
          const newPublished = myPublished.filter(goods => goods.id !== goodsId);
          
          this.setData({
            myPublished: newPublished,
            stats: {
              ...this.data.stats,
              published: this.data.stats.published - 1
            }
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
   * 取消收藏
   */
  cancelCollect: function(e) {
    const goodsId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认取消收藏',
      content: '确定要取消收藏这件商品吗？',
      success: res => {
        if (res.confirm) {
          const myCollected = this.data.myCollected;
          const newCollected = myCollected.filter(goods => goods.id !== goodsId);
          
          this.setData({
            myCollected: newCollected,
            stats: {
              ...this.data.stats,
              collected: this.data.stats.collected - 1
            }
          });
          
          wx.showToast({
            title: '已取消收藏',
            icon: 'success'
          });
        }
      }
    });
  },

  /**
   * 查看我的订单
   */
  viewMyOrders: function() {
    wx.showToast({
      title: '我的订单页开发中',
      icon: 'none'
    });
  },

  /**
   * 查看我的设置
   */
  viewMySettings: function() {
    wx.showToast({
      title: '设置页面开发中',
      icon: 'none'
    });
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function() {
    this.loadUserData();
    wx.stopPullDownRefresh();
  }
})