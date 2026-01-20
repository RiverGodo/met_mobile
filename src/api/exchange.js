import axios from '@/libs/api.request'
import { getToken } from '@/libs/util'

//已兑换列表（前台）
export const getConvertList = () => {
    return axios.request({
      url:"code/getConvertList",
      data:{
        organization_id: +sessionStorage.getItem('$organizationId'),
        token: getToken(),
      },
      method:'post'
    })
  }

//兑换码使用
export const convertProduct = (code) => {
    return axios.request({
        url:"code/convertProduct",
        data:{
        token: getToken(),
        code:code
        },
        method:'post'
    })
}
 