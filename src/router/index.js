import Vue from 'vue'
import Router from 'vue-router'
import routes from './routers'
import store from '@/store'
import domain from '../api/domain'
import { getToken, canTurnTo } from '@/libs/util'
import postData from '../api/postData'
import { MessageBox } from 'mint-ui';
Vue.use(Router)
const router = new Router({
  routes,
  mode: 'history'
})
let u = navigator.userAgent;
let isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
const LOGIN_PAGE_NAME = 'login'
global.PostData = postData
global.Domain = domain
global.IsHc = domain === 'hc' || domain === 'alliancebrh'
global.BaseSizeUrl = 'http://' + window.location.href.split('/')[2]
global.IsIos = isiOS
router.beforeEach((to, from, next) => {
  const token = getToken() 
  const ERROR_LIST = ['error_stop', 'error_500', 'error_401', 'error_404']
  if(!ERROR_LIST.includes(to.name)){
    PostData('user/getDomainInfo', {domain: Domain}).then(r => {
      // if(r.res_code == -11){
      //   next({name: 'error_stop'})
      // }
      if(r.res_code == 1) {
        if(sessionStorage.getItem('$organizationId')) next({})
        else {
          sessionStorage.setItem('$organizationId', r.data.id)
          sessionStorage.setItem('$organizationTitle', r.data.platform_name)
          sessionStorage.setItem('$organizationImg', r.data.img_url)
          if(!IsHc) document.title = r.data.platform_name
          next({})
        }
      }else next({})
    })
  }else next({})
  if(domain === 'z2yy'){
    MessageBox({
      title: '温馨提示',
      closeOnClickModal: false,
      message: '当前培训课程使用手机观看学习体验不佳，请使用电脑登入学习网站进行学习！',
      showConfirmButton: false
    });
  }
  // if (!token && to.name !== LOGIN_PAGE_NAME) {
  //   // 未登录且要跳转的页面不是登录页
  //   next({
  //     name: LOGIN_PAGE_NAME // 跳转到登录页
  //   })
  // } else if (!token && to.name === LOGIN_PAGE_NAME) {
  //   // 未登陆且要跳转的页面是登录页
  //   next() // 跳转
  // } else if (token && to.name === LOGIN_PAGE_NAME) {
  //   // 已登录且要跳转的页面是登录页
  //   next({
  //     name: 'home' // 跳转到home页
  //   })
  // } else {
    // store.dispatch('getUserInfo').then(user => {
    //   if (user) {
    //     if (canTurnTo(to.name, user.access, routes)) next() // 有权限，可访问
    //     else {
    //       next({
    //         replace: true,
    //         name: 'error_401'
    //       })
    //     } // 无权限，重定向到401页面
    //   }else{
    //   }
    //   // 拉取用户信息，通过用户权限和跳转的页面的name来判断是否有权限访问;access必须是一个数组，如：[1] [1, 2]
    // })
  // }
})
router.afterEach(to => {
  window.scrollTo(0, 0)
})
export default router
