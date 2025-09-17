// 发布页面逻辑文件
Page({
  /**
   * 页面的初始数据
   */
  data: {
    title: '', // 商品标题
    description: '', // 商品描述
    price: '', // 商品价格
    category: '', // 商品分类
    location: '', // 交易地点
    images: [], // 上传的图片列表
    maxImages: 9, // 最多上传9张图片
    categories: ['数码', '服饰', '书籍', '运动', '其他'] // 可选分类
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    // 可以在这里初始化一些数据
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function() {
    // 页面显示时的逻辑
  },

  /**
   * 输入标题
   */
  inputTitle: function(e) {
    this.setData({
      title: e.detail.value
    });
  },

  /**
   * 输入描述
   */
  inputDescription: function(e) {
    this.setData({
      description: e.detail.value
    });
  },

  /**
   * 输入价格
   */
  inputPrice: function(e) {
    // 只允许输入数字和小数点
    let price = e.detail.value;
    price = price.replace(/[^\d.]/g, '');
    // 确保只有一个小数点
    const parts = price.split('.');
    if (parts.length > 2) {
      price = parts[0] + '.' + parts[1];
    }
    this.setData({
      price: price
    });
  },

  /**
   * 选择分类
   */
  selectCategory: function(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      category: category
    });
  },

  /**
   * 输入交易地点
   */
  inputLocation: function(e) {
    this.setData({
      location: e.detail.value
    });
  },

  /**
   * 上传图片
   */
  uploadImage: function() {
    const that = this;
    
    if (that.data.images.length >= that.data.maxImages) {
      wx.showToast({
        title: '最多只能上传9张图片',
        icon: 'none'
      });
      return;
    }

    wx.chooseImage({
      count: that.data.maxImages - that.data.images.length,
      sizeType: ['compressed'], // 压缩图
      sourceType: ['album', 'camera'], // 从相册选择或拍照
      success: function(res) {
        // 临时文件路径数组
        const tempFilePaths = res.tempFilePaths;
        
        // 添加到已选图片列表
        that.setData({
          images: [...that.data.images, ...tempFilePaths]
        });
      }
    });
  },

  /**
   * 删除图片
   */
  deleteImage: function(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({
      images: images
    });
  },

  /**
   * 预览图片
   */
  previewImage: function(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.images[index],
      urls: this.data.images
    });
  },

  /**
   * 提交发布
   */
  submitPublish: function() {
    // 表单验证
    if (!this.data.title) {
      wx.showToast({
        title: '请输入商品标题',
        icon: 'none'
      });
      return;
    }

    if (!this.data.description) {
      wx.showToast({
        title: '请输入商品描述',
        icon: 'none'
      });
      return;
    }

    if (!this.data.price) {
      wx.showToast({
        title: '请输入商品价格',
        icon: 'none'
      });
      return;
    }

    if (!this.data.category) {
      wx.showToast({
        title: '请选择商品分类',
        icon: 'none'
      });
      return;
    }

    if (!this.data.location) {
      wx.showToast({
        title: '请输入交易地点',
        icon: 'none'
      });
      return;
    }

    if (this.data.images.length === 0) {
      wx.showToast({
        title: '请至少上传一张图片',
        icon: 'none'
      });
      return;
    }

    // 显示加载提示
    wx.showLoading({
      title: '发布中...',
    });

    // 模拟提交数据到服务器
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 2000,
        success: () => {
          // 延迟返回首页
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/index/index'
            });
          }, 2000);
        }
      });
    }, 1500);
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function() {
    // 页面卸载时的清理工作
  }
})