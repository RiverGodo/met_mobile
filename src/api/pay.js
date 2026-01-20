import axios from '@/libs/api.request'
import {
  getToken
} from '@/libs/util'

//请求支付(WEB,H5),PC支付宝，PC微信，H5微信
export const WXbuy = (price, productid, openid, collectionid, liveid) => {
  return axios.request({
    url: 'pay/web_buy',
    data: {
      pay_amount: parseInt(price),
      product_id: parseInt(productid),
      method: 7,
      ali_return_url: "",
      token: getToken(),
      openid: openid,
      collection_id: collectionid,
      live_id: parseInt(liveid)
    },
    method: 'post'
  })
}
//请求支付(WEB,H5),PC支付宝，PC微信，H5微信
export const WXWebpageBuy = (price, productid, collectionid, liveid) => {
  return axios.request({
    url: 'pay/web_buy',
    data: {
      pay_amount: parseInt(price),
      product_id: parseInt(productid),
      method: 8,
      ali_return_url: "",
      token: getToken(),
      collection_id: collectionid,
      live_id: parseInt(liveid)
    },
    method: 'post'
  })
}
//微信获取openid
export const WXcode = (code) => {
  return axios.request({
    url: 'pay/getOpenid',
    data: {
      token: getToken(),
      code: code
    },
    method: 'post'
  })
}
//请求支付(WEB,H5),PC支付宝，PC微信，H5微信
export const ZFBbuy = (price, productid, url, collectionid, liveid) => {
  return axios.request({
    url: 'pay/web_buy',
    data: {
      token: getToken(),
      pay_amount: parseInt(price),
      product_id: parseInt(productid),
      method: 6,
      ali_return_url: url,
      pay_type: "M",
      pay_mach: Domain,
      collection_id: collectionid,
      live_id: parseInt(liveid)
    },
    method: 'post'
  })
}
//免费合集
export const freeCollection = (id) => {
  return axios.request({
    url: 'pay/freeCollection',
    data: {
      token: getToken(),
      collection_id: parseInt(id)
    },
    method: 'post'
  })
}
//免费产品
export const freeProduct = (id) => {
  return axios.request({
    url: 'pay/freeProduct',
    data: {
      token: getToken(),
      product_id: parseInt(id)
    },
    method: 'post'
  })
}
//免费直播
export const freeLive = (id) => {
  return axios.request({
    url: 'pay/freeLive',
    data: {
      token: getToken(),
      live_id: parseInt(id)
    },
    method: 'post'
  })
}