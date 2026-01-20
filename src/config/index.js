import { Toast } from 'mint-ui'
import { getToken } from '@/libs/util'
export default {
  /**
     * @description token在Cookie中存储的天数，默认1天
     */
  cookieExpires: 1,
  /**
     * @description 是否使用国际化，默认为false
     *              如果不使用，则需要在路由中给需要在菜单中展示的路由设置meta: {title: 'xxx'}
     *              用来在菜单中显示文字
     */
  useI18n: false,
  // 微信内不支持报名
  weChatNoSigin(){
    var ua = navigator.userAgent.toLowerCase();
    var isWeixin = ua.indexOf('micromessenger') != -1;
    if (isWeixin) {
      Toast('微信内暂不支持报名 ！')
      return false;
    }else return true
  },
  async setLogId (){
    let logId = 0
    if(sessionStorage.getItem('AddStudentLogId')) logId = sessionStorage.getItem('AddStudentLogId')
    else{
        if(getToken()){
            let r = await PostData('student_log/addStudentLog')
            if(r.res_code==1){
                sessionStorage.setItem('AddStudentLogId',r.data.log_id)
                logId = r.data.log_id
            }
        }
    }
    return logId
  },
  sendLogTypes(obj_id, duration, obj_type){
      // 线上自学1,线上集中2,线下3
      this.setLogId().then(log_id => {
          if(log_id){
              let da = {
                  organization_id: +sessionStorage.getItem('$organizationId'),
                  log_id: +log_id,
                  obj_id,
                  obj_type,
                  duration,
              }
              PostData('student_log/recordStudentLog',da)
          }
      })
  },
  //阿拉伯数字转换为简写汉字
  ArabiaToSimplifiedChinese(Num) {
        for (let i = Num.length - 1; i >= 0; i--) {
            Num = Num.replace(",", "")//替换Num中的“,”
            Num = Num.replace(" ", "")//替换Num中的空格
        }
        if (isNaN(Num)) { //验证输入的字符是否为数字
            //alert("请检查小写金额是否正确");
            return;
        }
        //字符处理完毕后开始转换，采用前后两部分分别转换
        let part = String(Num).split(".");
        let newchar = "";
        //小数点前进行转化
        for (let i = part[0].length - 1; i >= 0; i--) {
            if (part[0].length > 10) {
                //alert("位数过大，无法计算");
                return "";
            }//若数量超过拾亿单位，提示
            let tmpnewchar = ""
            let perchar = part[0].charAt(i);
            switch (perchar) {
                case "0":
                    tmpnewchar = "零" + tmpnewchar;
                    break;
                case "1":
                    tmpnewchar = "一" + tmpnewchar;
                    break;
                case "2":
                    tmpnewchar = "二" + tmpnewchar;
                    break;
                case "3":
                    tmpnewchar = "三" + tmpnewchar;
                    break;
                case "4":
                    tmpnewchar = "四" + tmpnewchar;
                    break;
                case "5":
                    tmpnewchar = "五" + tmpnewchar;
                    break;
                case "6":
                    tmpnewchar = "六" + tmpnewchar;
                    break;
                case "7":
                    tmpnewchar = "七" + tmpnewchar;
                    break;
                case "8":
                    tmpnewchar = "八" + tmpnewchar;
                    break;
                case "9":
                    tmpnewchar = "九" + tmpnewchar;
                    break;
            }
            switch (part[0].length - i - 1) {
                case 0:
                    tmpnewchar = tmpnewchar;
                    break;
                case 1:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "十";
                    break;
                case 2:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "百";
                    break;
                case 3:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "千";
                    break;
                case 4:
                    tmpnewchar = tmpnewchar + "万";
                    break;
                case 5:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "十";
                    break;
                case 6:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "百";
                    break;
                case 7:
                    if (perchar != 0) tmpnewchar = tmpnewchar + "千";
                    break;
                case 8:
                    tmpnewchar = tmpnewchar + "亿";
                    break;
                case 9:
                    tmpnewchar = tmpnewchar + "十";
                    break;
            }
            newchar = tmpnewchar + newchar;
        }
        //替换所有无用汉字，直到没有此类无用的数字为止
        while (newchar.search("零零") != -1 || newchar.search("零亿") != -1 || newchar.search("亿万") != -1 || newchar.search("零万") != -1) {
            newchar = newchar.replace("零亿", "亿");
            newchar = newchar.replace("亿万", "亿");
            newchar = newchar.replace("零万", "万");
            newchar = newchar.replace("零零", "零");
        }
        //替换以“一十”开头的，为“十”
        if (newchar.indexOf("一十") == 0) {
            newchar = newchar.substr(1);
        }
        //替换以“零”结尾的，为“”
        if (newchar.lastIndexOf("零") == newchar.length - 1) {
            newchar = newchar.substr(0, newchar.length - 1);
        }
        return newchar;
  },
  // 为小于10的数字添加0
  addZero (data) {
    if (typeof data === 'number') return data < 10 ? '0' + data : data + ''
  },
  // 格式化日期 为小于10日期 拼0
  formatDateStr: function (year, month, day) {
    return year + '-' + this.addZero(month) + ((day && this.addZero) ? '-' : '') + this.addZero(day)
  },
  // 格式化日期 YY-MM-DD HH:MM:SS
  formatTime (times) {
    return (times instanceof Date === true)
      ? times.getFullYear() + '-' + this.addZero(times.getMonth() + 1) + '-' + this.addZero(times.getDate()) + ' ' + this.addZero(times.getHours()) +
             ':' + this.addZero(times.getMinutes()) + ':' + this.addZero(times.getSeconds()) : times
  },
  // 格式化日期 YY-MM-DD
  formatDate (times) {
    return (times instanceof Date === true)
      ? times.getFullYear() + '-' + this.addZero(times.getMonth() + 1) + '-' + this.addZero(times.getDate())
      : times
  },
  /* 生成JSON 对象属性 至少2个  最多4个 */
  // 例如
  // [x, y] = ['name', 'age']
  // arr = [['天涯',26],['天下',22]]
  // 调用方法后的结果 [{name:'天涯'，age:26},{name:'天下'，age:22}]
  generateJSON: ([x, y, z, m], arr) => {
    let ar = []
    arr.map(it => {
      let base = { [x]: it[0], [y]: it[1] }
      let obj = { ...base }
      if (it.length > 2) {
        obj = Object.is(it.length, 3)
          ? { ...base, [z]: it[2] }
          : { ...base, [z]: it[2], [m]: it[3] }
      }
      ar.push(obj)
    })
    return ar
  },
  /* 生成JSON 对象属性 至5个  最多7个  同上 */
  generateJSONMax: ([x, y, z, m, n, f, h], arr) => {
    let ar = []
    arr.map(it => {
      let base = {
        [x]: it[0],
        [y]: it[1],
        [z]: it[2],
        [m]: it[3],
        [n]: it[4]
      }
      let obj = { ...base }
      if (it.length > 5) {
        obj = Object.is(it.length, 6)
          ? { ...base, [f]: it[5] }
          : { ...base, [f]: it[5], [h]: it[6] }
      }
      ar.push(obj)
    })
    return ar
  },
  /* 深拷贝 */
  copy: function (obj1) {
    let obj2 = Array.isArray(obj1) ? [] : {}
    for (let name in obj1) {
      if (obj1[name] != null) {
        if (typeof obj1[name] === 'object') {
          obj2[name] = obj1[name].constructor === Array ? [] : {}
          this.copy(obj1[name], obj2[name])
        } else {
          obj2[name] = obj1[name]
        }
      } else {
        obj2[name] = null
      }
    }
    return obj2 // 然后在把复制好的对象给return出去
  }
}
