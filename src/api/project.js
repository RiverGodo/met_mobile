import axios from '@/libs/api.request'
import {
  getToken
} from '@/libs/util'
//产品--获取学员产品列表
export const getProductListForMyself = (token) => {
  return axios.request({
    url: 'product/product/getProductListForMyself',
    data: {
      token: token,
      organization_id: +sessionStorage.getItem('$organizationId'),
      from: 'PC'
    },
    method: 'post'
  })
}
//获取学生产品详情
export const getMyselflist = (proid) => {
  return axios.request({
    url: 'product/getStudentProductDetail',
    data: {
      token: getToken(),
      product_id: parseInt(proid)
    },
    method: 'post'
  })
}
//视频列表--弃用
export const getvideolist = (currimid, from, catalog_id = null, next_catalog_id = null) => {
  return axios.request({
    url: 'video/video/get_list',
    data: {
      token: getToken(),
      from: from,
      curriculum_online_id: parseInt(currimid),
      catalog_id,
      next_catalog_id
    },
    method: 'post'
  })
}
//获取列表
export const getCatalogList = (product_id, curriculum_online_id) => {
  return axios.request({
    url: 'curriculum_online/getCatalogList',
    data: {
      token: getToken(),
      product_id
    },
    method: 'post'
  })
}
//获取测验信息
export const gettestlist = (currimid) => {
  return axios.request({
    url: 'video/video/test_get_detail',
    data: {
      token: getToken(),
      curriculum_catalog_id: parseInt(currimid)
    },
    method: 'post'
  })
}
//修改视频观看记录
export const catalogRecordChange = (currimlogid, currimid, product_id, rate_state, student_catalog_ids) => {
  // console.log(currimlogid, currimid, product_id, rate_state, student_catalog_ids, 'MLKK')
  return axios.request({
    url: 'video/video/catalog_record_change',
    data: {
      token: getToken(),
      curriculum_catalog_id: parseInt(currimlogid),
      curriculum_id: parseInt(currimid),
      product_id,
      rate_state,
      student_catalog_ids,
    },
    method: 'post'
  })
}
//视频、测验（案例）、资料、评分表完成接口
export const videoSpeedChange = (currimlogid, currimid, catalog_id = null) => {
  return axios.request({
    url: 'v2/video/sectionComplete',
    data: {
      token: getToken(),
      curriculum_catalog_id: parseInt(currimlogid),
      curriculum_id: parseInt(currimid),
      catalog_id,
      rate_state: 1,
      student_catalog_ids: [parseInt(currimlogid)]
    },
    method: 'post'
  })
}
//视频、测验（案例）、资料、评分表完成接口
export const testSpeedChange = (currimlogid, currimid, catalog_id = null) => {
  return axios.request({
    url: 'v2/video/sectionComplete',
    data: {
      token: getToken(),
      curriculum_catalog_id: parseInt(currimlogid),
      curriculum_id: parseInt(currimid),
      catalog_id,
      rate_state: 1,
      student_catalog_ids: [parseInt(currimlogid)]
    },
    method: 'post'
  })
}
//修改视频观看进度
export const catalogDurationChange = (currimlogid, currimid, position, num) => {
  return axios.request({
    url: "video/video/catalog_duration_change",
    data: {
      organization_id: +sessionStorage.getItem('$organizationId'),
      token: getToken(),
      curriculum_catalog_id: currimlogid,
      curriculum_id: parseInt(currimid),
      position: position,
      duration: num
    },
    method: 'post'
  })
}
//获取认证链接
export const getVerifyToken = (realname, idnumber) => {
  return axios.request({
    url: "user/getVerifyToken",
    data: {
      token: getToken(),
      realname: realname,
      id_card_num: idnumber
    },
    method: 'post'
  })
}
//列表（线下）
export const getList = (product_id) => {
  return axios.request({
    url: "product/homework/getStudentHomeWorkList",
    data: {
      token: getToken(),
      product_id: parseInt(product_id)
    },
    method: 'post'
  })
}
//获取资料（前台培训）
export const getListtext = (product_id) => {
  return axios.request({
    url: "product/data/getMyselfData",
    data: {
      token: getToken(),
      product_id: parseInt(product_id),
      type: 'online'
    },
    method: 'post'
  })
}
//轮播图--列表(前台)
export const getBannerListWeb = (position) => {
  return axios.request({
    url: "platform/banner/getBannerListWeb",
    data: {
      position: position,
      domain: Domain,
      from: 'PC'
    },
    method: 'post'
  })
}
//产品--列表(前台)
export const getProductList = (type) => {
  const da = {
    type: type,
    domain: Domain,
    organization_id: +sessionStorage.getItem('$organizationId'),
    from: 'PC',
  }
  return axios.request({
    url: type === 0 ? 'product/getRecommendListWeb' : "product/product/getProductList",
    data: type == 1 ? {
      ...da,
      token: getToken() ? getToken() : "",
    } : da,
    method: 'post'
  })
}
//行业资讯--列表(前台)
export const getNewsListWeb = () => {
  console.log(+sessionStorage.getItem('$organizationId'), 'KLK');
  return axios.request({
    url: "platform/news/getNewsListWeb",
    data: {
      page_num: 1,
      page_size: 999,
      organization_id: +sessionStorage.getItem('$organizationId'),
    },
    method: 'post'
  })
}
//行业资讯--详情(前台)
export const getNewsDetailWeb = (id) => {
  return axios.request({
    url: "platform/news/getNewsDetailWeb",
    data: {
      id: parseInt(id)
    },
    method: 'post'
  })
}
//产品--详情(前台)
export const getProductDetail = (id, collection_id) => {
  return axios.request({
    url: "product/product/getProductDetail",
    data: {
      token: getToken(),
      product_id: parseInt(id),
      collection_id: parseInt(collection_id)
    },
    method: 'post'
  })
}
//合集--获取产品合集详情（前台）
export const getMyselfCollection = (collection_id) => {
  return axios.request({
    url: "product/collection/getMyselfCollection",
    data: {
      collection_id: parseInt(collection_id),
      token: getToken(),
      page_num: 1,
      page_size: 999
    },
    method: 'post'
  })
}
//获取身份认证结果
export const getVerifyResult = () => {
  return axios.request({
    url: "user/getVerifyResult",
    data: {
      token: getToken()
    },
    method: 'post'
  })
}
//更改弹窗状态为已弹窗
export const changePop = (id) => {
  return axios.request({
    url: "video/video/change_pop",
    data: {
      token: getToken(),
      curriculum_id: parseInt(id)
    },
    method: 'post'
  })
}
//产品--获取学生的产品详情
export const getStudentProductDetail = (id) => {
  return axios.request({
    url: "product/product/get_student_product_detail",
    data: {
      token: getToken(),
      product_id: parseInt(id)
    },
    method: 'post'
  })
}
//公开课--获取列表（前台）
export const IndexfrontGetList = () => {
  return axios.request({
    url: 'product/student_open/front_get_list',
    data: {
      page_size: 999,
      page_num: 1,
      organization_id: +sessionStorage.getItem('$organizationId'),
    },
    method: 'post'
  })
}