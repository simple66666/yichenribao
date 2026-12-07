<template>
  <div class="box" :class="{ 'is-dark': isDark }">
    <van-nav-bar :title="this.numComments+'条评论'" left-arrow @click-left="onClickLeft" :placeholder="true" :fixed="true"/>
     <div class="CommentList-top" v-if="LongCommentsList.length > 0">
        <span>&nbsp&nbsp{{this.LongCommentsList.length}}条长评</span>
    </div>
    <!--  -->
    <div class="commentList" v-for="(item,index) in LongCommentsList" :key="item.id">
        <!-- 评论左 -->
        <div class="commentList-left">
            <img :src="item.avatar" alt="">
            
        </div>
        <!-- 评论右 -->
        <div class="commentList-right">
            <!-- 评论作者 -->
            <div class="author">{{item.author}}</div>
            <!-- 评论内容 -->
            <div class="content">{{item.content}}</div>
            <!-- 评论底部 -->
            <div class="bottom" >
                <!-- 使用moment插件转换时间戳 -->
                <span class="time">{{item.time | datefmt("MM-DD HH:ss")}}</span>
                <!-- 点赞按钮 -->
                <span class="icon1" @click="addLike(index)">
                    <van-icon name="good-job-o" size="19px" :badge="item.likes" ref="icon1"/>
                    <van-icon name="good-job" size="17px" color="skyblue" :badge="item.likes + 1" class="addLike2" ref="icon2"/>
                </span>
            </div>
        </div>
    </div>
    <div class="CommentList-top">
        <span>&nbsp&nbsp{{this.CommentsList.length}}条短评</span>
    </div>
    <!--  -->
    <div class="commentList" v-for="(item,index) in CommentsList" :key="item.id">
        <!-- 评论左 -->
        <div class="commentList-left">
            <img :src="item.avatar" alt="">
            
        </div>
        <!-- 评论右 -->
        <div class="commentList-right">
            <!-- 评论作者 -->
            <div class="author">{{item.author}}</div>
            <!-- 评论内容 -->
            <div class="content">{{item.content}}</div>
            <!-- 评论底部 -->
            <div class="bottom">
                <!-- 使用moment插件转换时间戳 -->
                <span class="time">{{item.time | datefmt("MM-DD HH:ss")}}</span>
                <!-- 点赞按钮 -->
                <span class="icon1" @click="addLike(index)">
                    <van-icon name="good-job-o" size="19px" :badge="item.likes" ref="icon1"/>
                    <van-icon name="good-job" size="17px" color="skyblue" :badge="item.likes + 1" class="addLike2" ref="icon2"/>
                </span>
            </div>
        </div>
    </div>
    <!-- 底部提示 -->
    <div class="bottom-content">已显示全部内容</div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
    computed: {
        ...mapState(['isDark'])
    },
    created() {
        this.getId()
        this.getComments()
        this.getCommentsList()
        this.getLongCommentsList()
    },
    data(){
        return{
            id: 0,
            // 评论数量
            numComments : 0,
            // 评论内容
            CommentsList: [],
            // 判断旗
            flag : true,
            // 长评内容
            LongCommentsList: []
        }
    },
    methods: {
        onClickLeft() {
            // 返回上一页
            this.$router.go(-1)
        },
        getId(){
            // this.$router.push({name: xxx,{params: xxx}})params传参不会在网页路径中显示
            // this.id = this.$route.params.commentsId
            this.id = this.$route.query.contentId
            console.log('当前页面的id值为: ' + this.id)
        },
        // 获取文章评论和点赞数量
        async getComments(){
          const {data : res} = await this.$http.get('/story-extra/' + this.id)
        //   console.log(res);
          this.numComments = res.comments
          console.log('评论的数量是:',this.numComments);
        },
        // 获取文章短评内容
        async getCommentsList(){
            const {data : res} = await this.$http.get('/story/' + this.id + '/short-comments')
            // console.log(res);
            this.CommentsList = res.comments
            console.log(this.CommentsList);
            
        },
        // 获取长评内容
        async getLongCommentsList(){
            const {data : res} = await this.$http.get('/story/' + this.id + '/long-comments')
            // console.log(res);
            this.LongCommentsList = res.comments
            console.log('长评内容',this.LongCommentsList);
        },
        // 点赞
        addLike(index){
            console.log(index);
            if(this.flag = !this.flag){
                this.$refs.icon2[index].style.display = 'none'
                this.$refs.icon1[index].style.display = 'inline'
                console.log('取消点赞',this.flag);
            }
            else{
                this.$refs.icon1[index].style.display = 'none'
                this.$refs.icon2[index].style.display = 'inline'
                console.log('点赞',this.flag)
                
            }
        }
    },
}
</script>

<style scoped lang="less">
    .CommentList-top{
        font-size: 14px;
        font-weight: bold;
        width: 100%;
        height: 40px;
        line-height: 40px;
    }
    .commentList{
        width: 100%;
        height: auto;
        display: flex;
        border-top: 1px solid #ccc;
        box-sizing: border-box;
        .commentList-left{
            flex: 1;
            text-align: center;
            img{
                width: 30px;
                height: 30px;
                border-radius: 50%;
                margin-top: 15px;
            }
        }
        .commentList-right{
            flex: 7;
            padding-right: 20px;
            .author{
                margin-top: 15px;
                font-weight: bold;
                font-size: 14px;
            }
            .content{
                font-size: 14px;
            }
            .bottom{
                margin: 10px 0px;
                display: flex;
                width: 100%;
                height: 30px;
                line-height: 30px;
                .time{
                    width: 100%;
                    color: #ccc;
                    font-size: 14px;
                }
                .icon1{
                    margin-right: 30px;
                    color: #ccc;
                }
                .icon2{
                    padding-right: 10px;
                    color: #ccc;
                }
                // 点赞右上角文字
                .van-info{
                    background-color: #ffffff;
                    border: none;
                    font-size: 15px;
                    // border: 0px;
                    color: #ccc;
                    transform: translate(-20px,0px);
                }
                .addLike2{
                    display: none;
                }
            }
        }
    }
    .bottom-content{
        color: #c0c0c0;
        text-align: center;
        height: 44px;
        line-height: 44px;
        margin-bottom: 16px;
    }

    .box.is-dark{
        background-color: #121212;
        color: #e5e5e5;
        min-height: 100vh;
        ::v-deep .van-nav-bar{
            background-color: #1c1c1e;
        }
        ::v-deep .van-nav-bar__title,
        ::v-deep .van-nav-bar .van-icon{
            color: #f2f2f2;
        }
        .commentList{
            border-top-color: #242426;
        }
    }
</style>

