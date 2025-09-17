// 首页逻辑文件
Page({
  /**
   * 页面的初始数据
   */
  data: {
    goodsList: [], // 商品列表数据
    categories: ['全部', '数码', '服饰', '书籍', '运动', '其他'], // 商品分类
    currentCategory: 0, // 当前选中的分类
    loading: false, // 是否正在加载数据
    page: 1, // 当前页码
    hasMore: true, // 是否还有更多数据
    searchKeyword: '', // 搜索关键词
    
    // 筛选相关状态
    priceFilter: '', // 价格筛选条件
    conditionFilter: '', // 成色筛选条件
    timeFilter: '', // 时间筛选条件
    sortFilter: '', // 排序筛选条件
    
    // 筛选弹窗显示状态
    showPriceModal: false,
    showConditionModal: false,
    showTimeModal: false,
    showSortModal: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    this.loadGoodsList();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    // 每次显示页面时，可以选择重新加载数据
    if (this.data.goodsList.length === 0) {
      this.loadGoodsList();
    }
  },

  /**
   * 加载商品列表
   */
  loadGoodsList: function() {
    const that = this;
    
    // 获取当前筛选条件
    const { currentCategory, searchKeyword, priceFilter, conditionFilter, timeFilter, sortFilter } = this.data;
    
    // 模拟数据加载
    this.setData({
      loading: true
    });

    // 模拟网络请求延迟
    setTimeout(function() {
      // 模拟商品数据
      let mockGoods = [
        {
          id: '1',
          title: 'iPhone 12 128G 蓝色 9成新',
          price: 3299,
          images: '/images/iphone.jpg',
          category: '数码',
          location: '东区宿舍',
          time: '2小时前',
          seller: {
            id: 's1',
            name: '小明',
            avatar: '/images/user-avatar.png'
          },
          likes: 42,
          condition: 'likeNew'
        },
        {
          id: '2',
          title: '全新未拆封机械键盘 青轴',
          price: 199,
          images: '/images/iphone.jpg',
          category: '数码',
          location: '图书馆',
          time: '5小时前',
          seller: {
            id: 's2',
            name: '小红',
            avatar: '/images/user-avatar.png'
          },
          likes: 18,
          condition: 'brandNew'
        },
        {
          id: '3',
          title: 'Python编程从入门到精通 第二版',
          price: 39,
          images: '/images/iphone.jpg',
          category: '书籍',
          location: '西区教学楼',
          time: '昨天',
          seller: {
            id: 's3',
            name: '小李',
            avatar: '/images/user-avatar.png'
          },
          likes: 8,
          condition: 'good'
        },
        {
          id: '4',
          title: '耐克运动鞋 42码 8成新',
          price: 150,
          images: '/images/iphone.jpg',
          category: '运动',
          location: '南区操场',
          time: '3天前',
          seller: {
            id: 's4',
            name: '小王',
            avatar: '/images/user-avatar.png'
          },
          likes: 23,
          condition: 'good'
        },
        {
          id: '5',
          title: '冬季加厚羽绒服 黑色 M码',
          price: 220,
          images: '/images/iphone.jpg',
          category: '服饰',
          location: '北区食堂',
          time: '1周前',
          seller: {
            id: 's5',
            name: '小张',
            avatar: '/images/user-avatar.png'
          },
          likes: 15,
          condition: 'normal'
        },
        {
          id: '6',
          title: '华为 Mate 40 Pro 5G 256G 8成新',
          price: 4599,
          images: '/images/iphone.jpg',
          category: '数码',
          location: '研究生楼',
          time: '今天',
          seller: {
            id: 's6',
            name: '小刘',
            avatar: '/images/user-avatar.png'
          },
          likes: 37,
          condition: 'good'
        },
        {
          id: '7',
          title: '二手自行车 变速 9成新',
          price: 350,
          images: '/images/iphone.jpg',
          category: '运动',
          location: '自行车棚',
          time: '2天前',
          seller: {
            id: 's7',
            name: '小陈',
            avatar: '/images/user-avatar.png'
          },
          likes: 52,
          condition: 'likeNew'
        },
        {
          id: '8',
          title: 'C++ Primer Plus 第6版 全新',
          price: 88,
          images: '/images/iphone.jpg',
          category: '书籍',
          location: '书店',
          time: '4天前',
          seller: {
            id: 's8',
            name: '小郑',
            avatar: '/images/user-avatar.png'
          },
          likes: 12,
          condition: 'brandNew'
        }
      ];

      // 应用分类筛选
      if (currentCategory > 0) {
        const categoryName = that.data.categories[currentCategory];
        mockGoods = mockGoods.filter(goods => goods.category === categoryName);
      }

      // 应用搜索关键词筛选
      if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase();
        mockGoods = mockGoods.filter(goods => 
          goods.title.toLowerCase().includes(keyword) || 
          goods.category.toLowerCase().includes(keyword)
        );
      }

      // 应用价格筛选
      if (priceFilter && priceFilter !== 'all') {
        if (priceFilter === 'asc') {
          mockGoods.sort((a, b) => a.price - b.price);
        } else if (priceFilter === 'desc') {
          mockGoods.sort((a, b) => b.price - a.price);
        } else {
          const [min, max] = priceFilter.split('-');
          if (max === '+') {
            mockGoods = mockGoods.filter(goods => goods.price >= parseInt(min));
          } else {
            mockGoods = mockGoods.filter(goods => 
              goods.price >= parseInt(min) && goods.price <= parseInt(max)
            );
          }
        }
      }

      // 应用成色筛选
      if (conditionFilter && conditionFilter !== 'all') {
        mockGoods = mockGoods.filter(goods => goods.condition === conditionFilter);
      }

      // 应用时间筛选
      if (timeFilter && timeFilter !== 'all') {
        // 这里简化处理，实际应用中应该根据时间进行筛选
        if (timeFilter === 'today') {
          mockGoods = mockGoods.filter(goods => goods.time.includes('小时前') || goods.time.includes('今天'));
        } else if (timeFilter === 'week') {
          mockGoods = mockGoods.filter(goods => 
            goods.time.includes('小时前') || 
            goods.time.includes('今天') || 
            goods.time.includes('昨天') || 
            goods.time.includes('天前')
          );
        }
      }

      // 应用排序筛选
      if (sortFilter && sortFilter !== 'default') {
        if (sortFilter === 'priceAsc') {
          mockGoods.sort((a, b) => a.price - b.price);
        } else if (sortFilter === 'priceDesc') {
          mockGoods.sort((a, b) => b.price - a.price);
        } else if (sortFilter === 'newest') {
          // 简化处理，根据时间字符串排序
          const timeOrder = {
            '小时前': 0,
            '今天': 1,
            '昨天': 2,
            '天前': 3,
            '周前': 4
          };
          mockGoods.sort((a, b) => {
            const aTime = Object.keys(timeOrder).find(key => a.time.includes(key)) || '周前';
            const bTime = Object.keys(timeOrder).find(key => b.time.includes(key)) || '周前';
            return timeOrder[aTime] - timeOrder[bTime];
          });
        } else if (sortFilter === 'hottest') {
          mockGoods.sort((a, b) => b.likes - a.likes);
        }
      }

      // 模拟分页
      const pageSize = 10;
      const startIndex = (that.data.page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const pageGoods = mockGoods.slice(startIndex, endIndex);

      that.setData({
        goodsList: that.data.page === 1 ? pageGoods : [...that.data.goodsList, ...pageGoods],
        loading: false,
        hasMore: endIndex < mockGoods.length // 检查是否还有更多数据
      });
    }, 1000);
  },

  /**
   * 切换分类
   */
  switchCategory: function(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentCategory: index,
      page: 1,
      goodsList: []
    });
    // 重新加载对应分类的商品
    this.loadGoodsList();
  },

  /**
   * 查看商品详情
   */
  viewGoodsDetail: function(e) {
    const goodsId = e.currentTarget.dataset.id;
    wx.showToast({
      title: '商品详情页开发中',
      icon: 'none'
    });
  },

  /**
   * 上拉触底事件，加载更多数据
   */
  onReachBottom: function() {
    if (!this.data.loading && this.data.hasMore) {
      this.setData({
        page: this.data.page + 1
      });
      this.loadGoodsList();
    }
  },

  /**
   * 搜索商品
   */
  onSearch: function(e) {
    const keyword = e.detail.value || e.detail.text;
    if (keyword) {
      this.setData({
        searchKeyword: keyword,
        page: 1,
        goodsList: []
      });
      this.loadGoodsList();
      wx.showToast({
        title: '搜索：' + keyword,
        icon: 'none'
      });
    }
  },
  
  /**
   * 显示价格筛选弹窗
   */
  showPriceFilter: function() {
    this.setData({
      showPriceModal: true
    });
  },
  
  /**
   * 隐藏价格筛选弹窗
   */
  hidePriceFilter: function() {
    this.setData({
      showPriceModal: false
    });
  },
  
  /**
   * 选择价格筛选条件
   */
  selectPriceFilter: function(e) {
    const value = e.currentTarget.dataset.value;
    this.setData({
      priceFilter: value
    });
  },
  
  /**
   * 重置价格筛选条件
   */
  resetPriceFilter: function() {
    this.setData({
      priceFilter: 'all'
    });
  },
  
  /**
   * 确认价格筛选条件
   */
  confirmPriceFilter: function() {
    this.setData({
      showPriceModal: false,
      page: 1,
      goodsList: []
    });
    this.loadGoodsList();
  },
  
  /**
   * 显示成色筛选弹窗
   */
  showConditionFilter: function() {
    this.setData({
      showConditionModal: true
    });
  },
  
  /**
   * 隐藏成色筛选弹窗
   */
  hideConditionFilter: function() {
    this.setData({
      showConditionModal: false
    });
  },
  
  /**
   * 选择成色筛选条件
   */
  selectConditionFilter: function(e) {
    const value = e.currentTarget.dataset.value;
    this.setData({
      conditionFilter: value
    });
  },
  
  /**
   * 重置成色筛选条件
   */
  resetConditionFilter: function() {
    this.setData({
      conditionFilter: 'all'
    });
  },
  
  /**
   * 确认成色筛选条件
   */
  confirmConditionFilter: function() {
    this.setData({
      showConditionModal: false,
      page: 1,
      goodsList: []
    });
    this.loadGoodsList();
  },
  
  /**
   * 显示时间筛选弹窗
   */
  showTimeFilter: function() {
    this.setData({
      showTimeModal: true
    });
  },
  
  /**
   * 隐藏时间筛选弹窗
   */
  hideTimeFilter: function() {
    this.setData({
      showTimeModal: false
    });
  },
  
  /**
   * 选择时间筛选条件
   */
  selectTimeFilter: function(e) {
    const value = e.currentTarget.dataset.value;
    this.setData({
      timeFilter: value
    });
  },
  
  /**
   * 重置时间筛选条件
   */
  resetTimeFilter: function() {
    this.setData({
      timeFilter: 'all'
    });
  },
  
  /**
   * 确认时间筛选条件
   */
  confirmTimeFilter: function() {
    this.setData({
      showTimeModal: false,
      page: 1,
      goodsList: []
    });
    this.loadGoodsList();
  },
  
  /**
   * 显示排序筛选弹窗
   */
  showSortFilter: function() {
    this.setData({
      showSortModal: true
    });
  },
  
  /**
   * 隐藏排序筛选弹窗
   */
  hideSortFilter: function() {
    this.setData({
      showSortModal: false
    });
  },
  
  /**
   * 选择排序筛选条件
   */
  selectSortFilter: function(e) {
    const value = e.currentTarget.dataset.value;
    this.setData({
      sortFilter: value
    });
  },
  
  /**
   * 重置排序筛选条件
   */
  resetSortFilter: function() {
    this.setData({
      sortFilter: 'default'
    });
  },
  
  /**
   * 确认排序筛选条件
   */
  confirmSortFilter: function() {
    this.setData({
      showSortModal: false,
      page: 1,
      goodsList: []
    });
    this.loadGoodsList();
  },
  
  /**
   * 阻止事件冒泡
   */
  stopPropagation: function() {
    // 阻止事件冒泡到父元素
  }
})