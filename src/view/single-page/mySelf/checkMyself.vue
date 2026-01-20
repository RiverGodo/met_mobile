<template>
  <div>
    <div class="check_top">
      <div class="check_top_main">
        <img @click="$router.back(-1)" src="../../../assets/images/goback2.png" alt>
        <p>实名认证</p>
      </div>
    </div>
    <div class="check_main">
      <div class="userInput">
        <p style="color: #999999;" v-if="userName == ''">真实姓名</p>
        <p v-else>真实姓名</p>
        <span>|</span>
        <input v-model="userName" placeholder="请输入真实姓名">
        <br>
      </div>
      <div class="userInput">
        <p style="color: #999999;" v-if="idnumber == ''">身份证号</p>
        <p v-else>身份证号</p>
        <span>|</span>
        <input v-model="idnumber" placeholder="请输入身份证号">
        <br>
      </div>
    </div>
    <button @click="goCheck()" class="go_check">开始认证</button>
  </div>
</template>

<script>
import { getVerifyToken } from "@/api/project";
import deplovDev from '_conf/deplovDev'
export default {
  data() {
    return {
      userName: "",
      idnumber: "",
      url:""
    };
  },
  methods: {
    goCheck() {
      if (this.userName == "") {
        alert("请输入真实姓名！")
      } else {
        if (this.idnumber == "") {
          alert("请输入身份证号！")
        } else {
          var reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/; 
          if(reg.test(this.idnumber) === false) { 
            alert("身份证输入不合法"); 
            return false; 
            }
          getVerifyToken(this.userName,this.idnumber).then(res2 => {
           
            if (res2.res_code == 1) {
                if (deplovDev == "met_mobile") {
                  let checkurl = encodeURIComponent(`http://m.met.9mededu.com/myself?checkuser=1`)
                  window.location.replace(res2.data.cloudauthPageUrl + "&successRedirect=" + checkurl + "")
                }else if(deplovDev == "met_mobile_portal"){
                  let checkurl = encodeURIComponent(`http://${Domain}.metm.9mededu.com/myself?checkuser=1`)
                  console.log(checkurl,'checkurl');
                  window.location.replace(res2.data.cloudauthPageUrl + "&successRedirect=" + checkurl + "")
                }else{
                  let checkurl = encodeURIComponent(`http://${Domain}.m.met.xuege100.com/myself?checkuser=1`)
                  window.location.replace(res2.data.cloudauthPageUrl + "&successRedirect=" + checkurl + "")
                }
            }else{
                console.log(res2.msg);
                alert(res2.msg)
            }
        })
        }
      }
    }
  }
};
</script>

<style lang="less" scoped>
.check_top {
  width: 100%;
  height: 2.39rem;
  background: #333333;
  background: url("../../../assets/images/checkback.png") no-repeat;
  background-size: 100%;
  .check_top_main {
    display: flex;
    align-items: center;
    padding-top: 0.12rem;
    padding-left: 0.1rem;
    padding-right: 0.1rem;
    p {
      margin: 0 auto;
      font-family: PingFangSC-Regular;
      font-size: 0.18rem;
      color: #ffffff;
      letter-spacing: 0.5px;
    }
    img {
      position: absolute;
      width: 0.1rem;
      height: 0.16rem;
    }
  }
}
.check_main {
  margin-left: 0.16rem;
  margin-right: 0.16rem;
}
.userInput {
  display: flex;
  border-bottom: 1px solid #eeeeee;
  padding-top: 0.25rem;
  padding-bottom: 0.16rem;
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #4dadfc;
    letter-spacing: 1px;
    text-align: left;
    display: block;
  }
  input {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #333333;
    letter-spacing: 1px;
    text-align: left;
    line-height: 0.16rem;
    border: none;
    width: 2rem;
  }
  input::-webkit-input-placeholder {
    color: #999999;
  }
  input::-moz-placeholder {
    /* Mozilla Firefox 19+ */
    color: #999999;
  }
  input:-moz-placeholder {
    /* Mozilla Firefox 4 to 18 */
    color: #999999;
  }
  input:-ms-input-placeholder {
    /* Internet Explorer 10-11 */
    color: #999999;
  }
  span {
    color: #999999;
    padding-left: 0.098rem;
    padding-right: 0.192rem;
    font-size: 0.1rem;
    line-height: 0.2rem;
  }
}
.go_check {
  background: #239eff;
  border-radius: 24.5px;
  border-radius: 24.5px;
  width: 2.91rem;
  height: 0.45rem;
  display: block;
  margin: 0 auto;
  font-family: PingFangSC-Regular;
  font-size: 0.16rem;
  color: #ffffff;
  letter-spacing: 0.88px;
  text-align: center;
  margin-top: 1.2rem;
}
</style>
