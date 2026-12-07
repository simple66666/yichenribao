import Vue from 'vue'
import axios from "axios";


// axios根路径（通过 vue.config.js 代理到 https://news-at.zhihu.com/api/4）
axios.defaults.baseURL = '/api'

// 2.解决前端向后端发送数据时，显示xx is required
axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
// 把挂载到全局中axios
Vue.prototype.$http = axios

export default axios