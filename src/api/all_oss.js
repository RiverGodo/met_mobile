import postData from './postData'
//获取签名
export function get_sign(content_type,date,bucket,dir,filename,type) {
    return postData('upload/get_sign',{content_type:content_type,date:date,bucket:bucket,dir:dir,filename:filename,type:type});
}