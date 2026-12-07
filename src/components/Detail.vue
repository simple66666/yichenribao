<template>
  <div class="box" :class="{ 'is-dark': isDark }">
      <!-- 轮播图 -->
      <div class="swiper">
          <van-swipe class="my-swipe" @change="change" :initial-swipe="inde" ref="swipe" :show-indicators="false">
            <van-swipe-item v-for="(item,index) in ListContent" :key="index" @change="change">
                <div class="top-img">
                    <!-- 图片 -->
                    <!-- <img  alt=""> -->
                    <van-image  :src="Content.image" fit="cover"></van-image>
                    <!-- 底部渐变模糊 -->
                  <div class="footer">
                      <div class="img" :style="{
                        background: `linear-gradient(to top, #${item.image_hue.substr(2, 8)} 0%, #${item.image_hue.substr(2, 8)}e6 55%, #${item.image_hue.substr(2, 8)}00 100%)`
                      }">
                  </div>
            </div>
                    <!-- 图片标题 -->
                    <div class="title">{{Content.title}}</div>                  
                </div>
                <!-- 黑夜 -->
                <div class="content-top" v-html="html" v-if="dayOrnight == '#000000'"></div> 
                <!-- 白天 -->
                <div class="content-top" v-html="html" v-else></div> 
            </van-swipe-item>  
          </van-swipe>
      </div>
      
      <!-- 底部操作栏 -->
      <div class="bottom">
        <!-- 返回键 -->
        <router-link to="/home" class="bottom-item bottom-back">
          <van-icon name="arrow-left" size="20px"/>
        </router-link>
        <div class="bottom-divider"></div>
        <!-- 评论 -->
        <div class="bottom-item" @click="enterComments">
          <van-icon name="chat-o" size="20px"/>
          <span class="bottom-label">评论</span>
          <span class="bottom-badge" v-if="comments > 0">{{ comments }}</span>
        </div>
        <!-- 分享 -->
        <div class="bottom-item" @click="showShare = true">
          <van-icon name="share-o" size="20px"/>
          <span class="bottom-label">分享</span>
        </div>
      </div>
      <!-- 分享面板 -->
      <van-share-sheet
        v-model="showShare"
        title="分享这篇文章"
        :options="options"
        class="custom-share-sheet"
        @select="onSelect"
      ></van-share-sheet>
  </div>
</template>

<script>
import { Toast } from 'vant';
import { mapState,mapMutations } from 'vuex'
export default {
  created(){
    // 获取当前页面id
    this.getId()
    // 获取文本内容
    this.getContentList()
    // 获取点赞和评论数量
    this.getLike_Comments()
    // 获取附近页面
    this.getContentLists()
    console.log('yanse',this.dayOrnight);
  },
  computed:{
    ...mapState(['ListContentAll','EnterListAll','dayOrnight','TextColor','isDark'])
  },
  data(){
    return{
      // 获取当前页面的id值
      id: 0,
      // 当前列表的数据
      Content : [],
      // body中的html数据
      html: '',
      // 收藏点击
      flag: true,
      inde:0,
      // 点赞
      flag1: true,
      // 点击分享
      showShare: false,
      // 分享选项（均为网页端可用的实际功能）
      options: [
        { name: '复制链接', icon: 'link', action: 'copy-link' },
        { name: '分享文案', icon: 'poster', action: 'copy-text' },
        { name: '微博', icon: 'weibo', action: 'weibo' },
        { name: 'QQ', icon: 'qq', action: 'qq' },
      ],
      // 点赞数量
      popularity: 0,
      // 评论数量
      comments : 0,
      ListContent: [],
      swipernowId: 0,
      // 判断是否加入
      flagdata: true,
      // 顶部信息的日期
      nowdate: '',
      // 拆解出来的年
      nowyear: 0,
      // 拆解出来的月
      nowmonth: 0,
      // 拆解出来的日
      nowday: 0,
      // 判断是否重复加载
      flag3 : true,
      // 加载的次数
      page: 1,
      // index值
      indexNum: 0,
      flag5: true,
      // 新加载后的数据
      NewList: []
    }
  },
  methods: {
    ...mapMutations(['setEnterList']),
    // 获取当前页面的id
    getId(){
      // 接收主页的router的query传值
      this.id = this.$route.query.contentId
      console.log('当前页面的id值为: ' + this.id);
    },
    // 获取页面数据
    async getContentList(){
      const {data : res} = await this.$http.get('/news/' + this.id)
      // 获取页面图片和图片标题内容
      this.Content = res     
      // 获取html标签内容
      this.html = res.body
      
    },
    // 点击收藏
    collectArticle(){
      console.log(this.id);
      // console.log(this.EnterListAll[0].length);
      for(var i=0;i<this.EnterListAll[0].length;i++){
        // console.log(this.EnterListAll[0][i].id);
        if(this.id == this.EnterListAll[0][i].id){
          console.log('i是啥',i)
          // this.EnterListAll[0][i].isComment = 2;
          if(this.EnterListAll[0][i].isComment == 1){
            this.EnterListAll[0][i].isComment = 2;
            this.EnterListAll[0].splice(i,1,this.EnterListAll[0][i])
            Toast({
              message: '已收藏',
              position: 'bottom',
            });
          }
          else if(this.EnterListAll[0][i].isComment == 2){
            console.log(1);
            this.EnterListAll[0][i].isComment = 1;
            this.EnterListAll[0].splice(i,1,this.EnterListAll[0][i])
            Toast({
              message: '已取消收藏',
              position: 'bottom',
            });
          }
          // this.EnterListAll[0].splice(i,1,this.EnterListAll[0][i])
          console.log(this.EnterListAll[0][i].isComment)
          console.log(this.EnterListAll[0][this.indexNum].isComment)
          console.log(typeof this.EnterListAll[0][i].isComment);
        }
      }    
    },
    // 点赞
    giveLike(){
      this.flag1 = !this.flag1
      console.log(this.indexNum);
    },
    // 通用复制到剪贴板（兼容无 clipboard API 的环境）
    copyToClipboard(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          Toast.success(successMsg)
        }).catch(() => {
          this.fallbackCopy(text, successMsg)
        })
      } else {
        this.fallbackCopy(text, successMsg)
      }
    },
    fallbackCopy(text, successMsg) {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        Toast.success(successMsg)
      } catch (e) {
        Toast.fail('复制失败，请手动复制')
      }
      document.body.removeChild(textarea)
    },
    // 点击分享触发实际动作
    onSelect(option) {
      const shareUrl = (this.Content && this.Content.share_url) || window.location.href
      const title = (this.Content && this.Content.title) || '知乎日报文章'
      if (option.action === 'copy-link') {
        this.copyToClipboard(shareUrl, '链接已复制')
      } else if (option.action === 'copy-text') {
        this.copyToClipboard(`《${title}》\n${shareUrl}`, '分享文案已复制，可直接粘贴给好友')
      } else if (option.action === 'weibo') {
        const url = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`
        window.open(url, '_blank', 'noopener,noreferrer')
      } else if (option.action === 'qq') {
        const url = `https://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`
        window.open(url, '_blank', 'noopener,noreferrer')
      }
      this.showShare = false
    },
    // 获取文章评论和点赞数量
    async getLike_Comments(){
      const {data : res} = await this.$http.get('/story-extra/' + this.id)
      // console.log(res);
      this.popularity = res.popularity
      this.comments = res.comments
      console.log('点赞的数量是:',res.popularity);
      console.log('评论的数量是:',res.comments);
    },
    // 点击评论进入评论页面
    enterComments(){
      // this.$router.push({ name: 'Review', params: { commentsId: this.id }})
      this.$router.push({path:'/Detail/:id/Review',query: {contentId: this.id}})
      console.log('id是啥?',this.id);
    },
    async getContentLists(){
            const { data: res} = await this.$http.get('/news/latest')
            console.log(res);
            // 获取列表内容信息
            this.ListContent = res.stories
            console.log('啦啦啦啦啦啦',this.ListContent);
             // 获取当前时间
            this.nowdate = res.date
            console.log('今天是',this.nowdate);
            // 获取当前年
            this.nowyear = parseInt(this.nowdate.slice(0,4))
            // 获取当前月
            this.nowmonth = parseInt(this.nowdate.slice(4,6)) > 9 ? parseInt(this.nowdate.slice(4,6)) : '0' + parseInt(this.nowdate.slice(4,6))
            // 获取当前日
            var day = parseInt(this.nowdate.slice(6,8))
            this.nowday = day > 9 ? day : '0' + day
            const {data : res2} = await this.$http.get('/news/' + this.id)
            this.Content = res2
            console.log('当前页面数据是:',this.Content);
            // 获取html标签内容
            this.html = res2.body
            // console.log('点击进入后页面的id值为',this.id);
            for(var i=0;i<this.ListContent.length;i++){
              if(this.id == this.ListContent[i].id){
                // console.log(this.id)
                // console.log(this.ListContent[i].id);
                this.flagdata = false
              }
              
            }
            if(this.flagdata == true){
              console.log(this.flagdata);
              this.ListContent.unshift(this.Content)
            }
            for(var i=0;i<this.ListContent.length;i++){
              this.ListContent[i].isComment = 1
              this.ListContent[i].isLike = 1
              console.log(i);
            }
            console.log('插入数据后的新数组是:',this.ListContent);
            console.log(this.EnterListAll.length);
            if(this.EnterListAll.length > 0){
                for(var i = 0;i<this.ListContent.length;i++){
                  // 检验EnterListAll数据是否重复插入
                  if(this.EnterListAll[0][0].id == this.ListContent[i].id){
                    this.flag5 = false
                    console.log('加载过啦数据',this.EnterListAll);
                  }
              }
            }
            
            if(this.flag5 == true){
              // console.log(this.flag5);
              this.setEnterList(this.ListContent)
            }
            // console.log(this.EnterListAll[0][0])
            console.log('详情页面的全局数据是啥',this.EnterListAll)
    },
    // 轮播图切换
    async change(index){
      console.log('当前轮播图的位置是',index)
      this.indexNum = index
      this.id = this.ListContent[index].id
      // 获取页面内容
      this.getContentList()
      // 获取评论和点赞数量
      this.getLike_Comments()
      // 加载更多页面
      if(index == 5 * this.page){
        this.getMoreContentList()
        console.log('当前index是啥',index);
      }
      // 路由跳转
      this.$router.push({path:'/Detail/:id',query: {contentId: this.id}})
    },
    // 加载更多数据
      async getMoreContentList(){
          const {data: res} = await this.$http.get('/news/before/' + this.nowdate)
          console.log(res);
          // 判断数据是否存在
          if(res.stories.length > 0){
              // var flag = false
              for(var i=0;i<this.ListContent.length;i++){
                  // 如果存在之前的ListContent数组中已经存在了下拉获取的数据内容，则不再重复添加列表
                      if(this.ListContent[i].id == res.stories[1].id){
                          this.flag3 = false
                      }
              }
              if(this.flag3 == true){
                  // 把下拉新获取的内容push进入ListContent数组
                  this.ListContent = this.ListContent.concat(res.stories)
                  this.inde = 5 * this.page;
                  // this.page = this.page + 1
                  for(var i=0;i<res.stories.length;i++){
                    res.stories[i].isComment = 1
                    res.stories[i].isLike = 1
                    console.log(i);
                  }
                  this.page = this.page + 1
                  console.log('获取新数据后的内容数组',this.ListContent);
                  this.nowdate = res.date
                  this.nowyear = parseInt(this.nowdate.slice(0,4))
                  this.nowmonth = parseInt(this.nowdate.slice(4,6)) > 9 ? parseInt(this.nowdate.slice(4,6)) : '0' + parseInt(this.nowdate.slice(4,6))
                  var day1 = parseInt(this.nowdate.slice(6,8))
                  this.nowday = day1 > 9 ? day1 : '0' + day1
                  // console.log('最新的nowday:',this.nowday)
                  // console.log('最新的nowdate:',this.nowdate)
                  // console.log('最新的nowmonth:',this.nowmonth)
                  // 申请的数据加入到全局变量中
                  console.log('申请的数据',res.stories);
                  this.EnterListAll[0] = this.EnterListAll[0].concat(res.stories)
                  for(var i=0;i<this.EnterListAll[0].length;i++){
                    this.EnterListAll[0].splice(i,1,this.EnterListAll[0][i])
                    // console.log('啦啦啦啦',i);
                  }
                  console.log('插入申请的数据之后的全局内容',this.EnterListAll);
              }
              else{
                  console.log('此数据已加载');
                  this.flag3 = true
              }
          }
      },
  },
  share(index){
    console.log(index);
  }
}
</script>

<style scoped lang="less">
*{
  margin: 0;
  padding: 0;
}

.swiper{
  background-color: #ffffff;
}

.box{
  background-color: #ffffff;
  min-height: 100vh;
}
::v-deep .view-more a {
  color: #fff;
}
  .top-img{
    width: 100%;
    height: 300px;
    color: white;
    text-align: left;
    position: relative;
    overflow: hidden;
    
    .van-image{
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      display: block;
    }
    .title{
        z-index: 10;
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 18px;
        font-size: 20px;
        line-height: 1.4;
        font-weight: 600;
        letter-spacing: 1px;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }
  }
  .content-top{
    padding-bottom: 72px;
    ::v-deep .headline,
    ::v-deep .img-place-holder {
      display: none !important;
      height: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    ::v-deep .content-inner {
      background-color: #ffffff;
      color: #333333;
      padding-top: 12px;
    }
    ::v-deep .question-title,
    ::v-deep .meta .author {
      color: #1a1a1a;
    }
    ::v-deep .content {
      color: #333333;
    }
    ::v-deep .view-more a {
      color: #0084ff;
      background-color: #f4f5f7;
    }
  }
  .bottom{
    display: flex;
    align-items: center;
    width: 100%;
    height: 52px;
    bottom: 0;
    left: 0;
    right: 0;
    position: fixed;
    z-index: 1000;
    background-color: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
    border-top: 1px solid #f0f0f0;
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.05);
    padding: 0 8px;
    box-sizing: border-box;

    .bottom-item{
      flex: 1;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      color: #333333;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease;
      &:active{
        color: #0084ff;
      }
      .bottom-label{
        font-size: 13px;
        font-weight: 500;
      }
      .bottom-badge{
        font-size: 11px;
        font-weight: 600;
        line-height: 1;
        padding: 3px 6px;
        border-radius: 999px;
        background-color: rgba(0, 132, 255, 0.12);
        color: #0084ff;
      }
    }
    .bottom-back{
      flex: 0 0 56px;
      color: #333333;
    }
    .bottom-divider{
      width: 1px;
      height: 20px;
      background-color: #e5e7eb;
      margin-right: 4px;
    }
    ::v-deep .van-info{
      background-color: #0084ff;
      color: #ffffff;
      font-size: 10px;
      min-width: 16px;
      line-height: 14px;
      padding: 0 4px;
      border: 1.5px solid #ffffff;
    }
  }

  .box.is-dark{
    background-color: #121212;
    color: #e5e5e5;
    .swiper{
      background-color: #121212;
    }
    .content-top{
      ::v-deep .content-inner {
        background-color: #121212 !important;
        color: #d4d4d8;
      }
      ::v-deep .question-title,
      ::v-deep .meta .author {
        color: #f2f2f2;
      }
      ::v-deep .meta .bio {
        color: #9ca3af;
      }
      ::v-deep .content,
      ::v-deep .content p {
        color: #d4d4d8;
      }
      ::v-deep .content blockquote {
        color: #a1a1aa;
        border-left-color: #3a3a3c;
      }
      ::v-deep .question + .question {
        border-top-color: #242426;
      }
      ::v-deep .view-more a {
        color: #4da6ff;
        background-color: #1e1e20;
      }
    }
    .bottom{
      background-color: rgba(28, 28, 30, 0.96);
      border-top-color: #2c2c2e;
      box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.4);
      .bottom-item,
      .bottom-back{
        color: #e5e5e5;
      }
      .bottom-divider{
        background-color: #3a3a3c;
      }
      ::v-deep .van-info{
        border-color: #1c1c1e;
      }
    }
  }

    .footer{
        position: absolute;
        left: 0;
        right: 0;
        bottom: -1px;
        height: 58%;
        padding: 0;
        margin: 0;
        z-index: 2;
        pointer-events: none;
    }
    .img{
        width: 100%;
        height: 100%;
    }

    ::v-deep .custom-share-sheet{
      .van-share-sheet__options{
        display: flex;
        justify-content: space-around;
        padding: 18px 12px 14px;
      }
      .van-share-sheet__option{
        flex: 1;
        align-items: center;
      }
      .van-share-sheet__icon{
        margin: 0 auto;
      }
      .van-share-sheet__name{
        margin-top: 8px;
        font-size: 12px;
      }
    }
</style>

<style>
@import "../assets/css/Detail.css";
  .headline{
    border: none;
  }
</style>
