<template>
  <div class="box" :class="{ 'is-dark': isDark }">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="header">
          <!-- 头部导航栏 -->
          <van-nav-bar :fixed="true" :placeholder="true" class="top1">
              <template #left>
                  <div class="header-left-wrap">
                      <!-- 左上角日期 -->
                      <div class="header-left">
                          <div class="header-day">{{day}}</div>
                          <div class="header-month">{{month}}月</div>
                      </div>
                      <!-- 根据时间变化的提示词 -->
                      <div class="header-left-2" ref="headerTime" v-if="hour > 6 && hour < 12">早上好!</div>
                      <div class="header-left-2" ref="headerTime" v-else-if="hour >= 12 && hour < 18">知乎日报</div>
                      <div class="header-left-2" ref="headerTime" v-else-if="hour >= 18 && hour < 23">晚上好!</div>
                      <div class="header-left-2" ref="headerTime" v-else>深夜了~早点休息喔!</div>
                  </div>
              </template>
              <template #right>
                  <!-- 用户头像 -->
                  <img :src="userAvatar" alt="用户头像" class="headers" @click="showPopup">
              </template>
          </van-nav-bar>
      </div>
      
      <!-- 轮播图 -->
      <div class="swiper">
          <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white" @change="onChange">
            <van-swipe-item v-for="item in swiper" :key="item.id"  @click="enterList(item.id)">
            <!-- 图片 -->
            <van-image fit='cover' :src="item.image"></van-image>
            <!-- 底部渐变模糊 -->
            <div class="footer">
                <div class="img" :style="{
                    background: `linear-gradient(to top, #${item.image_hue.substr(2, 8)} 0%, #${item.image_hue.substr(2, 8)}e6 55%, #${item.image_hue.substr(2, 8)}00 100%)`
                }"></div>
            </div>
            <!-- 图片标题 -->
            <div class="swiper-title">{{item.title}}</div>
            <!-- 作者 -->
            <div class="swiper-hint">{{item.hint}}</div>
            </van-swipe-item>
            <!-- 轮播图指示器 -->
              <template #indicator>
                <div class="custom-indicator">
                    <span :class="{'active' : current == index}"  v-for="(item,index) in swiper " :key="index"></span>
                </div>
            </template>
          </van-swipe>
      </div>
      
      <div class="content-list" v-for="item in ListContent" :key="item.id" @click="enterList(item.id)">
        <div class="content-left">
            <!-- 文章标题 -->
            <div class="title">{{item.title}}</div>
            <!-- 作者+时间-->
            <span>{{item.hint}}</span> 
        </div>
        <div class="content-right">
            <!-- 文章图片 -->
            <img :src="item.images[0]" alt="">
        </div> 
      </div>  
    <!-- </div> -->
     <!-- 时间 -->
     <!-- <div>时间</div> -->
    </van-pull-refresh>
    <!-- 上拉加载提示 -->
    <div class="load">
        <van-loading size="24px" :color="isDark ? '#8e8e93' : '#969799'">加载中...</van-loading>
    </div>
     <!-- 点击头像右侧弹出层 -->
     <van-popup v-model="show" position="right" :class="['popup', { 'is-dark': isDark }]" closeable
  close-icon-position="top-left" close-icon="arrow-left" >
     <div class="popup-top">
        <div class="avatar-wrapper">
            <img :src="userAvatar" alt="用户头像">
            <span class="avatar-edit-badge" @click="triggerAvatarUpload" title="更换头像">
                <van-icon name="photograph" size="14" color="#fff" />
            </span>
        </div>
        <div class="popup-admin">{{ userNickname }}</div>
        <div class="avatar-tip" @click="openNicknameDialog">点击更换昵称</div>
        <input
            ref="avatarInput"
            type="file"
            accept="image/*"
            class="avatar-file-input"
            @change="onAvatarChange"
        >
     </div>
     <div class="popup-bottom">
        <!-- 夜间模式  -->
        <div class="night" v-if="!isDark" @click="showDayOrNight">
            <div>
                <img src="../assets/night.png" alt="">
            </div>
            <div class="mode">夜间模式</div>
        </div>
        <!-- 日间模式 -->
        <div class="night" v-else @click="showDayOrNight">
            <div>
                <img src="../assets/day.png" alt="">
            </div>
            <div class="mode">日间模式</div>
        </div>
        <!-- 设置  -->
        <div class="setting" @click="showPopup5">
            <div>
                <img src="../assets/setting.png" alt="">
            </div>
            <div class="mode">设置</div>
        </div>
     </div>
     </van-popup>

    <!-- 更换昵称弹窗 -->
    <van-popup v-model="showNickname" :class="['nickname-dialog', { 'is-dark': isDark }]" round>
        <div class="nickname-title">更换昵称</div>
        <input
            v-model.trim="nicknameDraft"
            type="text"
            maxlength="16"
            placeholder="请输入新昵称"
            class="nickname-input"
            @keyup.enter="saveNickname"
        >
        <div class="nickname-actions">
            <button class="nickname-btn cancel" @click="showNickname = false">取消</button>
            <button class="nickname-btn confirm" @click="saveNickname">确定</button>
        </div>
    </van-popup>

    <!-- 点击设置右侧弹出层  -->
    <van-popup v-model="show5" position="right" :class="['popup', 'setting-popup', { 'is-dark': isDark }]" closeable
    close-icon-position="top-left" close-icon="arrow-left" >
        <div class="pop-title">设置</div>
        <setting></setting>
    </van-popup>
    
    <!-- 点击回到顶部按钮 -->
    <div class="ball" @click="goBackTop" v-if="PageTop > 100" title="回到顶部">
        <van-icon name="arrow-up" class="ball-icon" size="20"/>
    </div>
  </div>
</template>

<script>
import { Toast } from 'vant';
import { mapState,mapMutations } from 'vuex'
import Setting from '../components/Setting.vue'
export default {
    // 设置组件注册 
    components:{
        'Setting': Setting
    },
    // 发送axios请求获取列表信息
    created(){
        this.getContentList()
        this.getTime()
        this.bindScroll() //首次调用
        this.getNowHour() //获取当前小时数
        this.show5 = false
        // 每分钟自动刷新时间与问候语
        this.hourTimer = setInterval(() => {
            this.getNowHour()
            this.getTime()
        }, 60000)
    },
    
    destroyed() {
        this.clearScroll()  //页面销毁之前 清除scroll事件
        if (this.hourTimer) {
            clearInterval(this.hourTimer)
            this.hourTimer = null
        }
    },
    mounted() {
        this.getNowHour()
    },
    // 计算属性
    computed:{
    ...mapState(['ListContentAll','nowtime','EnterListAll','dayOrnight','TextColor','isDark','userAvatar','userNickname'])
    },
    data(){
        return {
            // 获取的数据
            ListContent : [],
            // 日期
            Time:{
                month: '',
                day: 0,
            },
            // 轮播图
            swiper : [],
            // 顶部信息的日期
            nowdate: '',
            // 拆解出来的年
            nowyear: 0,
            // 拆解出来的月
            nowmonth: 0,
            // 拆解出来的日
            nowday: 0,
            // 判断是否重复加载
            flag : true,
            // 点击头像弹出层
            show: false,
            // 更换昵称弹窗
            showNickname: false,
            nicknameDraft: '',
            // 下拉刷新
            loading: false,
            finished: false,
            refreshing: false,
            // 轮播图
            current: 0,
            // 设置
            show5: false,
            // 距离顶部的距离
            PageTop: 0,
            // 当前的小时时间
            hour: 0,
            hourTimer: null,
        }
    },
    methods:{
        ...mapMutations(['setListContentAll','setTimeNow','setDayNight','setUserAvatar','setUserNickname']),
        async getContentList(){
            const { data: res} = await this.$http.get('/news/latest')
            console.log(res);
            // 获取列表内容信息
            this.ListContent = res.stories
            // 获取轮播图数据
            this.swiper = res.top_stories
            // 获取当前时间
            this.nowdate = res.date
            // this.nowdate = toString(this.nowtime)
            console.log('今天是',this.nowdate);
            // 获取当前年
            this.nowyear = parseInt(this.nowdate.slice(0,4))
            // console.log('当前年份是:',this.nowyear);
            // 获取当前月
            this.nowmonth = parseInt(this.nowdate.slice(4,6)) > 9 ? parseInt(this.nowdate.slice(4,6)) : '0' + parseInt(this.nowdate.slice(4,6))
            // console.log('当前月份是:',this.nowmonth);
            var day = parseInt(this.nowdate.slice(6,8))
            this.nowday = day > 9 ? day : '0' + day
            // console.log('当前日期是:',this.nowday);
            // console.log(this.swiper);
            this.setListContentAll(this.ListContent)
        },
        getTime(){
            var nowdate = new Date()
            var month1 = nowdate.getMonth() + 1
            var day1 = nowdate.getDate() 
            
            // this.month = month1
            if(month1 == 1){
                this.month = '一'
            }
            else if(month1 == 2){
                this.month = '二'
            }
            else if(month1 == 3){
                this.month = '三'
            }
            else if(month1 == 4){
                this.month = '四'
            }
            else if(month1 == 5){
                this.month = '五'
            }
            else if(month1 == 6){
                this.month = '六'
            }
            else if(month1 == 7){
                this.month = '七'
            }
            else if(month1 == 8){
                this.month = '八'
            }
            else if(month1 == 9){
                this.month = '九'
            }
            else if(month1 == 10){
                this.month = '十'
            }
            else if(month1 == 11){
                this.month = '十一'
            }
            else{
                this.month = '十二'
            }
            this.day = day1
            
        },
        async enterList(id){
            // 获取内容列表的id
            console.log(id)
            var strId = id.toString()
            const {data : res} = await this.$http.get('/news/' + strId)
            console.log(res)
            // 使用params传参更加安全
            this.$router.push({path:'/Detail/:id',query: {contentId: id}})
            
            
        },
         // 绑定scroll事件
        bindScroll(){
          window.addEventListener("scroll",this.scrollHande)
        },
        // 清除scroll事件
        clearScroll(){
          window.removeEventListener("scroll",this.scrollHande)
        },
         // 滚动的回调函数
        scrollHande(){
          // scroll和input滑动等都是高频率触发事件，所以在写这些事件的时候 尽量加上防抖和节流
          if(this.isLoading) return // 正在加载的时候，如果滚动时候不请求新数据
          var B = document.documentElement.scrollHeight //获取html内容的高度
          var H = window.innerHeight //获取窗口的高度
          var S = document.body.scrollTop ||document.documentElement.scrollTop //滚出去的高度
          this.PageTop = document.documentElement.scrollTop
          if(B-H-S<2){
            // 快触底了 请求新数据
            // console.log('触底了');
            // 申请更多数据
            this.getMoreContentList()
          }
    
        },
        // 触底加载更多数据
        async getMoreContentList(){
            const {data: res} = await this.$http.get('/news/before/' + this.nowdate)
            console.log(res);
            // 判断数据是否存在
            if(res.stories.length > 0){
                // var flag = false
                for(var i=0;i<this.ListContent.length;i++){
                    // 如果存在之前的ListContent数组中已经存在了下拉获取的数据内容，则不再重复添加列表
                        if(this.ListContent[i].id == res.stories[1].id){
                            this.flag = false
                        }
                }
                if(this.flag == true){
                    // 把下拉新获取的内容push进入ListContent数组
                    for(var i=0;i<res.stories.length;i++){
                        res.stories[i].day = 0
                        res.stories[i].month = 0
                    }
                    this.ListContent.push(...res.stories)
                    console.log('啦啦啦啦啦',this.ListContent);
                    this.nowdate = res.date
                    this.nowyear = parseInt(this.nowdate.slice(0,4))
                    this.nowmonth = parseInt(this.nowdate.slice(4,6)) > 9 ? parseInt(this.nowdate.slice(4,6)) : '0' + parseInt(this.nowdate.slice(4,6))
                    var day1 = parseInt(this.nowdate.slice(6,8))
                    this.nowday = day1 > 9 ? day1 : '0' + day1
                    console.log('最新的nowday:',this.nowday);
                    console.log('最新的nowdate:',this.nowdate);
                    console.log('最新的nowmonth:',this.nowmonth);
                    this.setListContentAll(res.stories)
                    console.log('vuex定义的全局数据是',this.ListContentAll);
                    this.setTimeNow(this.nowdate)
                    console.log('vuex定义的全局时间是:',this.nowtime);
                }
                else{
                    console.log('此数据已加载');
                    this.flag = true
                }
            }
        },
        // 导航栏根据时间动态获取
        getNowHour(){
            var nowdate = new Date()
            this.hour = nowdate.getHours()
            console.log('小时数',this.hour);
        },
        // 点击头像展示我的
        showPopup(){
            this.show = true
        },
        // 打开更换昵称弹窗
        openNicknameDialog(){
            this.nicknameDraft = this.userNickname
            this.showNickname = true
        },
        // 保存新昵称
        saveNickname(){
            const nextName = (this.nicknameDraft || '').trim()
            if (!nextName) {
                Toast('昵称不能为空')
                return
            }
            this.setUserNickname(nextName)
            this.showNickname = false
            Toast.success('昵称已更新')
        },
        // 下拉刷新
        onLoad() {
            setTimeout(() => {
                if (this.refreshing) {
                    this.ListContent = []
                    this.refreshing = false;
                }
                // 获取数据
                this.getContentList()
                this.loading = false;
            }, 1000);
        },
        onRefresh() {
            // 清空列表数据
            this.finished = false;

            // 重新加载数据
            // 将 loading 设置为 true，表示处于加载状态
            this.loading = true;
            this.onLoad();
        },
        showDayOrNight(){   
            if(this.isDark){
                this.setDayNight('#F6F6F6')
            }
            else{                
                this.setDayNight('#000000')    
            }
        },
        showPopup5(){
            this.show5 = true
        },
        // 轮播图
        onChange(index) {
            this.current = index;
        },
        // 触发本地文件选择更换头像
        triggerAvatarUpload(){
            if (this.$refs.avatarInput) {
                this.$refs.avatarInput.click()
            }
        },
        // 处理本地头像文件上传并压缩保存
        onAvatarChange(event){
            const file = event.target.files && event.target.files[0]
            if (!file) return
            if (!file.type.startsWith('image/')) {
                Toast.fail('请选择图片文件')
                event.target.value = ''
                return
            }
            const reader = new FileReader()
            reader.onload = (e) => {
                const img = new Image()
                img.onload = () => {
                    const maxSize = 300
                    let width = img.width
                    let height = img.height
                    if (width > height && width > maxSize) {
                        height = Math.round((height * maxSize) / width)
                        width = maxSize
                    } else if (height >= width && height > maxSize) {
                        width = Math.round((width * maxSize) / height)
                        height = maxSize
                    }
                    const canvas = document.createElement('canvas')
                    canvas.width = width
                    canvas.height = height
                    const ctx = canvas.getContext('2d')
                    ctx.drawImage(img, 0, 0, width, height)
                    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85)
                    this.setUserAvatar(compressedDataUrl)
                    Toast.success('头像更换成功')
                }
                img.onerror = () => {
                    Toast.fail('图片读取失败，请重试')
                }
                img.src = e.target.result
            }
            reader.readAsDataURL(file)
            event.target.value = ''
        },
        //悬浮球回到顶部
        goBackTop(){
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            })
        },
        
        
    }
}
</script>

<style lang="less" scoped>
    .box{
        width: 100%;
        height: auto;
        background-color: #ffffff;
    }
    .header{
        ::v-deep .van-nav-bar{
            height: 56px;
            background-color: #ffffff;
            box-shadow: 0 1px 8px rgba(0, 0, 0, 0.06);
        }
        ::v-deep .van-nav-bar__placeholder{
            height: 56px !important;
        }
        ::v-deep .van-nav-bar__content{
            height: 56px;
        }
        ::v-deep .van-nav-bar__left{
            padding: 0 14px;
        }
        ::v-deep .van-nav-bar__right{
            padding: 0 14px;
        }
    }
    .header-left-wrap{
        display: flex;
        align-items: center;
        height: 100%;
    }
    .header-left{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        border-right: 1px solid #e5e5e5;
        min-width: 44px;
        padding-right: 12px;
        margin-right: 12px;
        line-height: 1.15;
        text-align: center;
        white-space: nowrap;
        .header-day{
            font-size: 19px;
            font-weight: 700;
            color: #1a1a1a;
        }
        .header-month{
            font-size: 11px;
            font-weight: 500;
            color: #666666;
            margin-top: 2px;
            white-space: nowrap;
        }
    }
    .header-left-2{
        font-size: 18px;
        font-weight: 600;
        color: #1a1a1a;
        letter-spacing: 0.4px;
        white-space: nowrap;
    }

    .my-swipe .van-swipe-item {
    color: #fff;
    font-size: 20px;
    text-align: left;
    background-color: #1f2937;
    height: 300px;
    width: 100%;
    position: relative;
    overflow: hidden;
    .van-image{
        width: 100%;
        height: 100%;
        z-index: 1;
        position: absolute;
        top: 0;
        left: 0;
        display: block;
    }
    ::v-deep .van-image__img{
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        display: block;
    }
    .swiper-title{
        z-index: 999;
        position: absolute;
        left: 16px;
        right: 16px;
        bottom: 38px;
        font-size: 19px;
        line-height: 1.38;
        font-weight: 600;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }
    .swiper-hint{
        z-index: 999;
        position: absolute;
        left: 16px;
        right: 88px;
        bottom: 14px;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.85);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
  }
    
    .custom-indicator span{
        display: block;
        width: 5px;
        height: 5px;
        border-radius: 50px;
        background-color: rgba(255, 255, 255, 0.45);
        margin: 0 3px;
        z-index: 999;
        transition: width 0.25s ease, background-color 0.25s ease;
    }

    .custom-indicator span.active{
        background: #ffffff;
        width: 16px;
    }
     .custom-indicator {
    position: absolute;
    right: 14px;
    bottom: 16px;
    padding: 2px 4px;
    display: flex;
    align-items: center;
    z-index: 999;
  }

  .content-list{
      width: 100%;
      min-height: 94px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 16px;
      box-sizing: border-box;
      border-bottom: 1px solid #f2f2f2;
      transition: background-color 0.2s ease;
      cursor: pointer;
      &:active{
          background-color: #f7f8fa;
      }
      .content-left{
          flex: 1;
          min-width: 0;
          padding-right: 14px;
          .title{
              font-size: 15px;
              line-height: 1.45;
              font-weight: 600;
              color: #1f2329;
              margin-bottom: 6px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
          }
          span{
              font-size: 12px;
              color: #8f959e;
          }
      }

      .content-right{
          flex-shrink: 0;
          img{
              width: 72px;
              height: 72px;
              border-radius: 6px;
              object-fit: cover;
              display: block;
          }
      }
  }
  .headers {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid #f0f0f0;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
    cursor: pointer;
  }

  .van-skeleton {
    display: -webkit-box;
    display: -webkit-flex;
    display: flex;
    padding: 0px 0px;
    }

    .popup{
        color: #1a1a1a;
        background-color: #ffffff;
        width: 100%;
        height: 100%;
        // 头部文字和头像
        .popup-top{
            margin-top: 64px;
            margin-bottom: 28px;
            text-align: center;
            .avatar-wrapper{
                position: relative;
                display: inline-block;
                width: 84px;
                height: 84px;
                img{
                    width: 84px;
                    height: 84px;
                    border-radius: 50%;
                    object-fit: cover;
                    border: 2px solid #ffffff;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
                    display: block;
                }
                .avatar-edit-badge{
                    position: absolute;
                    right: 0;
                    bottom: 0;
                    width: 26px;
                    height: 26px;
                    border-radius: 50%;
                    background: #0084ff;
                    border: 2px solid #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 2px 6px rgba(0, 132, 255, 0.35);
                    cursor: pointer;
                }
            }
            .popup-admin{
                font-size: 18px;
                font-weight: 600;
                margin: 12px 0 6px;
            }
            .avatar-tip{
                font-size: 12px;
                color: #0084ff;
                cursor: pointer;
            }
            .avatar-file-input{
                display: none;
            }
        }
        // 下方索引列表
        .popup-list{
        height: 40px;
        line-height: 40px;
        border-top: 1px solid #ececec;
        padding-left: 10px;
        display: flex;
        justify-content: space-between;
        transition: all 0.5s;
        .right{
            padding-right: 15px;
            font-size: 20px;
            color: #989898;
        }
        }
        .popup-list:hover{
            background-color: #e5e5e5;
        }
        .popup-bottom{
            text-align: center;
            width: 100%;
            height: 60px;
            // background-color: #e5e5e5;
            bottom: 20px;
            position: fixed;
            display: flex;
            justify-content: center;
            .night{
                margin-right: 80px;
                img{
                    height: 30px;
                    width: 30px;
                    
                }
                .mode{
                    margin-top: 5px;
                    font-size: 13px;
                }
            }
            .setting{
                img{
                    height: 30px;
                    width: 30px;
                }
                .mode{
                    margin-top: 5px;
                    font-size: 13px;
                }
            }
        }
        .list-none{
            color: #cccccc;
            text-align: center;
            height: 50px;
            // background: red;
            line-height: 50px;
        }
    }
    
    .pop-title{
        height: 50px;
        line-height: 50px;
        // background-color: pink;
        text-align: center;
        font-weight: bold;
        border-bottom: 1px solid #e5e5e5;
        background-color: white;
    }
    .pop-list{
        display: flex;
        height: 12vh;
        // background-color: pink;
        background-color: white;
        border-bottom: 1px solid #e5e5e5;
        .pop-list-left{
            width: 80vw;
            // border-right: 1px solid red;
            margin: auto 5px auto 5px;
            color: #9a9a9a;
        }
        .pop-list-right{
            width: 20vw;
            // border-left: 1px solid red;
            text-align: center;
            padding-top: 7px;
            img{
                width: 66px;
                height: 66px;    
            }
        }
        
    }
    // Home页面轮播图模糊样式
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
    // 悬浮球回到顶部按钮
    .ball{
        width: 44px;
        height: 44px;
        position: fixed;
        right: 16px;
        bottom: 28px;
        z-index: 999;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(255, 255, 255, 0.94);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0, 0, 0, 0.06);
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
        cursor: pointer;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
        &:active{
            transform: scale(0.94);
        }
        .ball-icon{
            color: #0084ff;
        }
    }
    // 上拉加载文案加icon
    .load{
        text-align: center;
        padding: 14px 0 20px;
        background-color: #ffffff;
    }

    .content-top{
        display: flex;
        color: #979797;
        .content-top-left{
            padding-left: 10px;
            flex: 3;
            // border-right: 1px solid #000000;
        }
        .content-top-right{
            flex: 15;
            // border-bottom: 1px solid red;
            // background: pink;
            .line{
                // width: 100%;
                border-bottom: 1px solid #ebebeb;
                transform: translateY(10px);
            }
        }
    }

    
    
    .setting-popup{
        background-color: #f6f6f6;
    }
    .nickname-dialog{
        width: 80%;
        max-width: 320px;
        padding: 20px 18px 16px;
        box-sizing: border-box;
        background-color: #ffffff;
        color: #1a1a1a;
        .nickname-title{
            font-size: 16px;
            font-weight: 600;
            text-align: center;
            margin-bottom: 14px;
        }
        .nickname-input{
            width: 100%;
            height: 40px;
            padding: 0 12px;
            box-sizing: border-box;
            border: 1px solid #dcdfe6;
            border-radius: 8px;
            font-size: 14px;
            outline: none;
            background-color: #f9fafb;
            color: #1a1a1a;
            &:focus{
                border-color: #0084ff;
                background-color: #ffffff;
            }
        }
        .nickname-actions{
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 16px;
            .nickname-btn{
                flex: 1;
                height: 36px;
                border-radius: 8px;
                border: none;
                font-size: 14px;
                cursor: pointer;
                &.cancel{
                    background-color: #f2f3f5;
                    color: #606266;
                }
                &.confirm{
                    background-color: #0084ff;
                    color: #ffffff;
                }
            }
        }
        &.is-dark{
            background-color: #1e1e20;
            color: #f2f2f2;
            .nickname-input{
                background-color: #2c2c2e;
                border-color: #3a3a3c;
                color: #f2f2f2;
            }
            .nickname-actions .nickname-btn.cancel{
                background-color: #2c2c2e;
                color: #d1d5db;
            }
        }
    }

    // 夜间模式全局适配（主页、顶部栏、列表、悬浮球、侧边栏）
    .box.is-dark{
        background-color: #121212;
        color: #e5e5e5;
        .header{
            ::v-deep .van-nav-bar{
                background-color: #1c1c1e;
                box-shadow: 0 1px 8px rgba(0, 0, 0, 0.4);
            }
            ::v-deep .van-hairline--bottom::after{
                border-bottom-color: #2c2c2e;
            }
        }
        .header-left{
            border-right-color: #3a3a3c;
            .header-day{
                color: #f2f2f2;
            }
            .header-month{
                color: #9ca3af;
            }
        }
        .header-left-2{
            color: #f2f2f2;
        }
        .headers{
            border-color: #3a3a3c;
        }
        .content-list{
            background-color: #121212;
            border-bottom-color: #242426;
            &:active{
                background-color: #1e1e20;
            }
            .content-left{
                .title{
                    color: #ececec;
                }
                span{
                    color: #8e8e93;
                }
            }
        }
        .load{
            background-color: #121212;
            ::v-deep .van-loading__text{
                color: #8e8e93;
            }
        }
        .ball{
            background-color: rgba(36, 36, 38, 0.94);
            border-color: #3a3a3c;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
            .ball-icon{
                color: #4da6ff;
            }
        }
    }
    .popup.is-dark{
        background-color: #1c1c1e;
        color: #f2f2f2;
        .pop-title{
            background-color: #1c1c1e;
            color: #f2f2f2;
            border-bottom-color: #2c2c2e;
        }
        ::v-deep .van-popup__close-icon{
            color: #e5e5e5;
        }
    }
    .setting-popup.is-dark{
        background-color: #121212;
    }
</style>>

