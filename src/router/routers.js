import Main from '@/view/main'
import parentView from '@/components/parent-view'
//登录页
export const loginRouter = {
  path: '/login',
  name: 'login',
  component: () => import ('@/view/login/login.vue')
}
//错误页
export const page404 = {
  path: '*',
  name: 'error_404',
  redirect: '/index',
}
export const page401 = {
  path: '/401',
  name: 'error_401',
  component: () => import ('@/view/error-page/401.vue')
}
export const page500 = {
  path: '/500',
  name: 'error_500',
  component: () => import ('@/view/error-page/500.vue')
}
export const pageStop = {
  path: '/stop',
  name: 'error_stop',
  component: () => import ('@/view/error-page/stop.vue')
}
export const test = {
  path: '/test',
  name: 'test',
  component: () => import ('@/view/test/test.vue')
}
export const appRouter = {
  path:'/',
  name:"main",
  redirect: '/index',
  component: () => import ('@/view/single-page/myMain/mymain.vue'),
  children:[
  //首页
  {
    path: '/index',
    name: 'index',
    component: () => import ('@/view/single-page/myIndex/myIndex.vue')
  },
  //个人中心页
  {
    path: '/myself',
    name: 'myself',
    component: () => import ('@/view/single-page/mySelf/myself.vue')
  },
  //新闻列表页
  {
    path: '/newsDetial',
    name: 'newsDetial',
    component: () => import ('@/view/single-page/news/newsMain.vue')
  },
  //主要模板
  {
    path: '/homes',
    name: 'homes',
    component: () => import ('@/view/single-page/home')
  },
  //我的学习页
  {
    path: '/myStudy',
    name: 'myStudy',
    redirect: 'myStudy/onlineStudy',
    component: () => import ('@/view/single-page/myStudy/myStudy.vue'),
    children:[
    //我的学习--线上课
    {
      path:"onlineStudy",
      name:"onlineStudy",
      component: () => import ('@/view/single-page/myStudy/onlineStudy.vue')
    },
    //我的学习--证书
    {
      path:"hounerStudy",
      name:"hounerStudy",
      component: () => import ('@/view/single-page/myStudy/hounerStudy.vue')
    },
    //我的学习--评分
    {
      path:"scoreStudy",
      name:"scoreStudy",
      component: () => import ('@/view/single-page/myStudy/scoreStudy.vue')
    },
    //我的学习--线下课
    {
      path:"offlineStudy",
      name:"offlineStudy",
      component: () => import ('@/view/single-page/myStudy/offlineStudy.vue')
    },
    //我的学习--直播课
    {
      path:"liveStudy",
      name:"liveStudy",
      component: () => import ('@/view/single-page/myStudy/liveStudy.vue')
    },
  ]
  },
  //课程页
  {
    path: '/classRoom',
    name: 'classRoom',
    component: () => import ('@/view/single-page/onlineClass/onlineClass.vue')
  }
]
}
//学习课程页
export const myStudyDetial ={
  path: '/myStudyDetial',
  name: 'myStudyDetial',
  component: () => import ('@/view/single-page/myStudy/myStudyDetial.vue')
}
//问答详情页
export const questionDetails ={
  path: '/question-details',
  name: 'question-details',
  component: () => import ('@/view/single-page/myStudy/question-details.vue')
}
//问答编写页
export const questionEdit ={
  path: '/questions-edit',
  name: 'questions-edit',
  component: () => import ('@/view/single-page/myStudy/questions-edit.vue')
}
//直播页
export const mainStudy = {
  path:'/mainStudy',
  name:'mainStudy',
  component: () => import ('@/view/single-page/mainStudy/mainStudyDetial.vue')
}
export const myMain = {
  path:'/mymain',
  name:'mymain',
  component: () => import ('@/view/single-page/myMain/mymain.vue')
}
//新闻详情页
export const news = {
  path:'/newsDesc',
  name:'newsDesc',
  component: () => import ('@/view/single-page/news/news.vue')
}
//线上课详情页
export const onlineClassDesc = {
  path:'/onlineClassDesc',
  name:'onlineClassDesc',
  component: () => import ('@/view/single-page/onlineClass/onlineClassDesc.vue')
}
//线上课大纲页
export const onlineClassDetail = {
  path:'/onlineClassDetail',
  name:'onlineClassDetail',
  component: () => import ('@/view/single-page/onlineClass/onlineClassDetail.vue')
}
//支付页
export const pay = {
  path:'/pay',
  name:'pay',
  component: () => import ('@/view/single-page/pay/pay.vue')
}
//实人认证页
export const checkMyself = {
  path:'/checkMyself',
  name:'checkMyself',
  component: () => import ('@/view/single-page/mySelf/checkMyself.vue')
}
//订单页
export const myOrder = {
  path:'/my-orders',
  name:'my-orders',
  component: () => import ('@/view/single-page/mySelf/myOrder.vue')
}
//个人信息列表页
export const myselfList = {
  path:'/personal-info',
  name:'personal-info',
  component: () => import ('@/view/single-page/mySelf/myselfList.vue')
}
//关于我们页
export const aboutUs = {
  path:'/aboutUs',
  name:'aboutUs',
  component: () => import ('@/view/single-page/aboutUs/aboutUs.vue')
}
//关于我们详情页
export const Us = {
    path: '/Us',
    name: 'Us',
    component: () => import ('@/view/single-page/aboutUs/Us.vue')
}
//修改个人信息页
export const exchange = {
  path: '/redemption-code',
  name: 'redemption-code',
  component: () => import ('@/view/single-page/mySelf/exchange.vue')
}
//修改密码页
export const changePass = {
  path: '/changePass',
  name: 'changePass',
  component: () => import ('@/view/single-page/mySelf/changePassword.vue')
}
//发票页
export const openInvoice = {
  path: '/openInvoice',
  name: 'openInvoice',
  component: () => import ('@/view/single-page/mySelf/openInvoice.vue')
}
//发票详情页
export const invoiceDesc = {
  path: '/invoiceDesc',
  name: 'invoiceDesc',
  component: () => import ('@/view/single-page/mySelf/invoiceDesc.vue')
}
//合集详情页
export const collection = {
  path:"/collection",
  name:"collection",
  component: () => import ('@/view/single-page/onlineClass/onlineCollection.vue')
}
//身份验证成功页（旧）
export const myretest = {
  path:"/myretest",
  name:"myretest",
  component: () => import ('@/view/single-page/mySelf/myRetest.vue')
}
//身份验证成功页（新）
export const myretestsingle = {
  path:"/myretestsingle",
  name:"myretestsingle",
  component: () => import ('@/view/single-page/mySelf/myRetestSingle.vue')
}
//直播课程大纲详情页
export const liveclass = {
  path:"/liveclass",
  name:"liveclass",
  component: () => import ('@/view/single-page/liveClass/liveClass.vue')
}
//直播详情页
export const livesingleclass = {
  path:"/livesingleclass",
  name:"livesingleclass",
  component: () => import ('@/view/single-page/liveClass/liveSingleClass.vue')
}
//个人直播详情页
export const liveStudyDesc = {
  path:"/liveStudyDesc",
  name:"liveStudyDesc",
  component: () => import ('@/view/single-page/liveClass/liveStudyDesc.vue')
}
//个人直播列表页
export const liveSingleStudy = {
  path:"/liveSingleStudy",
  name:"liveSingleStudy",
  component: () => import ('@/view/single-page/liveClass/liveSingleStudy.vue')
}
//上传证书页
export const certificate = {
  path:"/certificate",
  name:"certificate",
  component: () => import ('@/view/single-page/mySelf/certificate.vue')
}
export default [
  loginRouter,
  page500,
  pageStop,
  page401,
  page404,
  test,
  mainStudy,
  questionEdit,
  myMain,
  appRouter,
  news,
  onlineClassDesc,
  onlineClassDetail,
  myStudyDetial,
  questionDetails,
  pay,
  checkMyself,
  myOrder,
  myselfList,
  aboutUs,
  Us,
  exchange,
  changePass,
  openInvoice,
  invoiceDesc,
  collection,
  myretest,
  myretestsingle,
  liveclass,
  livesingleclass,
  liveStudyDesc,
  liveSingleStudy,
  certificate
];