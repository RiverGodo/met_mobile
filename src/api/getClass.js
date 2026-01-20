import axios from '@/libs/api.request'
import {
  getToken
} from '@/libs/util'

//获取列表【前台】
export const frontGetList = (id) => {
  return axios.request({
    url: 'product/curriculum_online_catalog/front_get_list',
    data: {
      curriculum_online_id: parseInt(id),
      token: getToken() ? getToken() : "",
    },
    method: 'post'
  })
}
//获取列表（线下课培训）【前台】
export const frontGetOffList = (id) => {
  return axios.request({
    url: 'product/curriculum_offline/front_get_list',
    data: {
      product_id: parseInt(id),
      token: getToken() ? getToken() : "",
    },
    method: 'post'
  })
}
//获取身份认证结果
export const getVerifyResult = () => {
  return axios.request({
    url: "user/getVerifyResult",
    data: {
      token: getToken(),
    },
    method: 'post'
  })
}
//个人证书--列表(已/未获取)(前台)
export const getHonours = (id) => {
  return axios.request({
    url: "product/get_honours",
    data: {
      product_id: parseInt(id),
      token: getToken(),
    },
    method: 'post'
  })
}
//获取行政区划
export const getCity = () => {
  return axios.request({
    url: "order/region/get_list",
    data: {
      token: getToken(),
    },
    method: 'post'
  })
}
//获取直播详细信息
export const getLiveDetail = (id) => {
  return axios.request({
    url: "live/front/getLiveDetail",
    data: {
      token: getToken(),
      live_id: parseInt(id)
    },
    method: 'post'
  })
}
//个人证书--申请邮寄
export const applyMail = (form) => {
  return axios.request({
    url: "product/apply_mail",
    data: {
      token: getToken(),
      product_id: parseInt(form.product_id),
      honour_id: form.houner_id,
      consignee: form.name,
      phone: form.phone,
      address_code: JSON.stringify(form.city_code),
      address_detail: form.cite_desc
    },
    method: 'post'
  })
}
//合集--获取产品合集详情（前台）
export const getMyselfCollection = (id) => {
  return axios.request({
    url: "product/collection/getMyselfCollection",
    data: {
      token: getToken() ? getToken() : '',
      collection_id: parseInt(id),
      page_num: 1,
      page_size: 999
    },
    method: 'post'
  })
}
//获取产品直播课详情（前台）
export const getMyLive = (id) => {
  return axios.request({
    url: "live/front/getMyLive",
    data: {
      token: getToken(),
      product_id: parseInt(id)
    },
    method: 'post'
  })
}