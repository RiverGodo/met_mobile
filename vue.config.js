const path = require('path')
const fs = require('fs')
const CompressionWebpackPlugin = require('compression-webpack-plugin')
const UglifyJsPlugin = require('uglifyjs-webpack-plugin');

const resolve = dir => {
  return path.join(__dirname, dir)
}
// cdn预加载使用
const externals = {
  'vue': 'Vue',
  'vue-router': 'VueRouter',
  'vuex': 'Vuex',
  'axios': 'axios',
  'js-cookie': 'Cookies',
}
//静态资源地址
const cdn = {
    js: [
      'https://sfile.9mededu.com/libs/js/vue.min.js',
      'https://sfile.9mededu.com/libs/js/vue-router.min.js',
      'https://sfile.9mededu.com/libs/js/vuex.min.js',
      'https://sfile.9mededu.com/libs/js/axios.min.js',
      'https://sfile.9mededu.com/libs/js/cookie.min.js',
    ]
}
// 是否使用gzip
const productionGzip = true
// 需要gzip压缩的文件后缀
const productionGzipExtensions = ['js', 'css']

const env = process.env.NODE_ENV
//部署环境，新增portal环境
const deploy_env = process.env.DEPLOY_ENV

const isProduction = process.env.NODE_ENV === 'production';

if( env != 'development' ){
  fs.writeFileSync(
    path.join(__dirname, env),
    `export default '${env}'`
  )
}

//配置接口地址
let api_url = 'http://192.168.3.17:5520/met_test';
let healthUrl = 'https://m2.alliancebrh.com/';
switch (deploy_env) {
    case 'met_mobile':
        api_url = '//api.9mededu.com/met2';
        healthUrl = 'https://m.alliancebrh.com/';
        break;
    case 'met_mobile_portal':
        api_url = '//api.9mededu.com/met2';
        healthUrl = 'https://m.alliancebrh.com/';
        break;
    case 'met_mobile_test':
        api_url = '//api.9mededu.com/met2';
        healthUrl = 'https://m2.alliancebrh.com/';
        break;
    default:
        // api_url = 'http://192.168.3.17:5520/met_test';
        // api_url = '//api.9mededu.com/met2';
        api_url = '//api.9mededu.com/met2';
        healthUrl = 'https://m2.alliancebrh.com/';
        break;
}
//写入api路径
fs.writeFileSync(
  path.join(__dirname, '/config/healthUrl.js'),
  `export default '${healthUrl}'`
)
//配置卫健委访问地址
fs.writeFileSync(
  path.join(__dirname, '/config/url.js'),
  `export default '${api_url}'`
)
let deployEnv = deploy_env == undefined ? 'local' : deploy_env
console.log('deployEnv',deployEnv);
fs.writeFileSync(
  path.join(__dirname, '/config/deplovDev.js'),
  `export default '${deployEnv}'`
)

// 项目部署基础
// 默认情况下，我们假设你的应用将被部署在域的根目录下,
// 例如：https://www.my-app.com/
// 默认：'/'
// 如果您的应用程序部署在子路径中，则需要在这指定子路径
// 例如：https://www.foobar.com/my-app/
// 需要将它改为'/my-app/'

const BASE_URL = env === 'production' ? '//sfile.9mededu.com/'+ deploy_env +'/dist/' : '/'

const config = {
 devServer: {
    host: '0.0.0.0',
    port: 8002,
    open: true,
  },
  outputDir: './public/dist',
  publicPath: BASE_URL,
  assetsDir: './', // 静态资源目录
  configureWebpack: config => {
    const myConfig = {}
    if (isProduction) {
      // 1. 生产环境npm包转CDN
      myConfig.externals = externals
      myConfig.plugins = []
      //构建时开启gzip，降低服务器压缩对CPU资源的占用，服务器也要相应开启gzip
      productionGzip && myConfig.plugins.push(
        new CompressionWebpackPlugin({
          test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
          threshold: 8192,
          minRatio: 0.8
        })
      )
      myConfig.performance = {
        hints:false
      }
      myConfig.optimization = {
        splitChunks: {
          cacheGroups: {
            'vender-base': {
              name: 'vender-base',
              test: 'vender-base',
              chunks: 'all'
            },
            'vender-exten': {
              name: 'vender-exten',
              test: 'vender-exten',
              chunks: 'all'
            }
          }
        },
        minimizer: [
          new UglifyJsPlugin({
            test: /\.js(\?.*)?$/i,
            include: /\/includes/,
            exclude: /\/excludes/,
            cache: true,
            parallel: true,
            sourceMap: true,
            uglifyOptions: {
              warnings: false,
              mangle: true, // Note `mangle.properties` is `false` by default.
              toplevel: false,
              ie8: false,
              keep_fnames: false
            }
          })
        ]
      }
    }
    return myConfig
  },
  chainWebpack: config => {
    config.resolve.alias
      .set('@', resolve('src')) // key,value自行定义，比如.set('@@', resolve('src/components'))
      .set('_c', resolve('src/components'))
      .set('_conf', resolve('config'))
      .set('_static', resolve('static'))
      .set('_api', resolve('src/api'))
    config.plugin('html').tap(args => {
      args[0].favicon = resolve('public/favicon.ico')
      args[0].chunksSortMode = 'none'
      if (isProduction) {  args[0].cdn = cdn } //添加CDN参数到htmlWebpackPlugin配置中
      return args
    })
    // Vue CLI 3 自动处理样式加载器，不需要手动配置
    // 如果需要自定义 less 处理，可以通过 css.loaderOptions.less 配置
    if (isProduction) { // 生产环境下代码拆分打包
      config.entry('vender-base').add(resolve('src/vendors/vendors.base.js')).end()
      config.entry('vender-exten').add(resolve('src/vendors/vendors.exten.js')).end()
    }
  },
  css: {
    sourceMap: env === 'development',
    loaderOptions: { // 向 CSS 相关的 loader 传递选项
      less: {
        javascriptEnabled: true
      }
    }
 },
  // 打包时不生成.map文件
  productionSourceMap: false,
  // 关闭ESLINT
  lintOnSave: false
}

module.exports = config