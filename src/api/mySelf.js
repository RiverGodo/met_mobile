import axios from '@/libs/api.request'
import {
  getToken
} from '@/libs/util'
//个人订单--列表(前台)
export const getOrderList = () => {
  return axios.request({
    url: 'order/getOrderList',
    data: {
      token: getToken()
    },
    method: 'post'
  })
}
//获取年级列表
export const gradeGetList = () => {
  return axios.request({
    url: 'user/grade_get_list',
    data: {
      token: getToken()
    },
    method: 'post'
  })
}
//获取科室列表
export const departmentGetList = () => {
  return axios.request({
    url: 'user/department_get_list',
    data: {
      token: getToken()
    },
    method: 'post'
  })
}
//修改用户信息
export const modifyUser = (form) => {
  return axios.request({
    url: 'user/modifyUser',
    data: {
      head_img_url: form.imgUrl,
      sex: form.sex,
      birthday: form.year + "-" + form.month + "-" + form.day,
      token: getToken(),
      department_id: form.department_id,
      grade_id: form.profession_id == 4 ? form.grade_id : null,
      seniority_id: form.profession_id == 4 ? null : form.seniority_id,
      profession_id: form.profession_id,
      is_have_certification: form.is_have_certification,
      seniority_card: form.seniority_card,
      profession_card: form.profession_card,
      from: "app"
    },
    method: 'post'
  })
}
//发票--申请
export const openOrder = (position) => {
  return axios.request({
    url: 'order/invoice/apply',
    data: {
      token: getToken(),
      order_id: parseInt(position.order_id),
      title: position.title ? position.title : "个人",
      type: position.type,
      prop: position.prop,
      taxpayer_number: position.taxpayer_number,
      consignee: position.consignee,
      phone: position.phone,
      address_detail: position.address_detail,
      address_code: JSON.stringify(position.address_code),
      email: position.email
    },
    method: 'post'
  })
}
//发票--获取列表
export const getInvoice = (id) => {
  return axios.request({
    url: 'order/invoice/get_detail',
    data: {
      order_id: parseInt(id),
      token: getToken()
    },
    method: 'post'
  })
}
//获取产品评分
export const getProdcutScore = (id) => {
  return axios.request({
    url: 'product/front/getProdcutScore',
    data: {
      product_id: parseInt(id),
      token: getToken()
    },
    method: 'post'
  })
}
//课评分
export const getScore = (id, score, comments) => {
  return axios.request({
    url: 'product/curriculum_online/score',
    data: {
      token: getToken(),
      curriculum_online_id: parseInt(id),
      scores: score,
      comment: comments
    },
    method: 'post'
  })
}
//产品评分
export const scoreTask = (id, score, comments) => {
  return axios.request({
    url: 'product/front/score',
    data: {
      token: getToken(),
      product_id: parseInt(id),
      scores: score,
      comment: comments
    },
    method: 'post'
  })
}
//身份认证成功回调
export const saveCertify = (id) => {
  return axios.request({
    url: 'user/saveCertify',
    data: {
      user_id: parseInt(id),
      result: "success"
    },
    method: 'post'
  })
}