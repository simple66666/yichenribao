const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: "./",
  devServer:{
    open: true,
    host: "localhost",
    proxy: {
      '/api': {
        target: 'https://news-at.zhihu.com',
        changeOrigin: true,
        pathRewrite: {
          '^/api': '/api/4'
        },
        onProxyReq(proxyReq) {
          proxyReq.removeHeader('x-forwarded-proto')
          proxyReq.removeHeader('x-forwarded-host')
          proxyReq.removeHeader('x-forwarded-for')
        }
      }
    }
  }
})
