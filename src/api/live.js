import axios from '@/libs/api.request'
import { getToken } from '@/libs/util'

//获取学生地址（前台）
export const getStudentAddress = (id) => {
    return axios.request({
        url:"live/catalog/getStudentAddress",
        data:{
            token: getToken(),
            class_id: id
        },
        method:'post'
    })
}
//修改学生直播状态
export const liveChangeState = (id,state) => {
    return axios.request({
        url:"live/front/changeState",
        data:{
            token: getToken(),
            live_catalog_id:id,
            catalog_state:state
        },
        method:'post'
    })
}
//产品--获取学生的直播课详情
export const getStudentLiveDetail = (id) => {
    return axios.request({
        url:"product/product/get_student_live_detail",
        data:{
            token: getToken(),
            live_id:parseInt(id)
        },
        method:'post'
    })
}
//获取单品直播课详情（前台）
export const getMySingleLive = (id) => {
    return axios.request({
        url:"live/front/getMySingleLive",
        data:{
            token: getToken(),
            live_id:parseInt(id)
        },
        method:'post'
    })
}


