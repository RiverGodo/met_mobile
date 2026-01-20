import axios from '@/libs/api.request'
import { getToken } from '@/libs/util'

//登陆(前台用户)
export const login = ({ userName, password }) => {
  const data = {
    userName,
    password
  }
  return axios.request({
    url: 'user/loginWeb',
    data:{
      username:data.userName,
      password:data.password,
      from:'app'
    },
    method: 'post'
  })
}
//获取用户详情
export const getUserInfo = (token) => {
  return axios.request({
    url: 'user/getUsreDetail',
    data:{
      token,
      organization_id: +sessionStorage.getItem('$organizationId'),
    },
    method: 'post'
  })
}
//退出
export const logout = (token) => {
  return axios.request({
    url: 'user/logout',
    data:{
      token:getToken(),
      from:"app"
    },
    method: 'post'
  })
}
//发送验证码
export const sendsms = (phone,type) => {
  return axios.request({
    url: 'user/sendSms',
    data:{
      phone: phone,
      type:type
    },
    method: 'post'
  })
}
//验证码登录(前台用户)
export const loginsms = ({phone,sms}) => {
  return axios.request({
    url: 'user/loginWebSms',
    data:{
      phone: phone,
      sms:sms,
      from:"app"
    },
    method: 'post'
  })
}
//注册
export const regist = (phone,sms,password) => {
  return axios.request({
    url: 'user/regist',
    data:{
      phone: phone,
      sms_code:sms,
      from:"app",
      password: password,
      repwd: password,
      organization_id: +sessionStorage.getItem('$organizationId'),
      head_img_url:'//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529170335.png'
    },
    method: 'post'
  })
}
//修改密码
export const modifyPassword = (password,sms_code) => {
  return axios.request({
    url: 'user/modifyPassword',
    data:{
      password: password,
      sms_code: sms_code,
      token:getToken()
    },
    method: 'post'
  })
}



