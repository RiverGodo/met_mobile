<template>
  <div>
    <userHeaders :message="message"></userHeaders>
    <div class="change_main">
      <div class="form-con">
        <div class="userInput">
         <p >手机号</p>
          <span>|</span>
         <p style="color:#333333;">{{this.phones}}</p>
          <br>
        </div>
        <div class="userInput">
          <p style="color: #999999;" v-if="form.sms == ''">验证码</p>
          <p v-else>验证码</p>
          <span>|</span>
          <input style="width:1.1rem" v-model="form.sms" placeholder="输入短信验证码">
          <button v-if="sendmsa" @click="sendSms(3)" class="sendsms">获取验证码</button>
          <button v-else class="sendsms smswait">{{countdown}}s后再次获取</button>
        </div>
        <div class="userInput">
          <p style="color: #999999;" v-if="form.password == ''">新密码</p>
          <p v-else>新密码</p>
          <span>|</span>
          <input type="password" v-model="form.password" placeholder="输入新密码">
          <br>
        </div>
        <div class="userInput">
          <p style="color: #999999;" v-if="form.repassword == ''">确认密码</p>
          <p v-else>确认密码</p>
          <span>|</span>
          <input
            type="password"
            style="width:1.5rem"
            v-model="form.repassword"
            placeholder="重复输入新密码"
          >
          <br>
        </div>
        <button
          style="opacity: 0.5;"
          v-if=" form.sms == '' || form.password == '' || form.repassword == ''"
          class="login"
          disabled="disabled"
          type="primary"
          long
        >确认修改</button>
        <button v-else class="login" @click="handleSubmitsms" type="primary" long>确认修改</button>
      </div>
    </div>
  </div>
</template>
<script>
import userHeaders from "../../../components/mainHeader.vue";
import { sendsms, modifyPassword } from "../../../api/user";
import Cookies from 'js-cookie';
export default {
  data() {
    return {
      message: "修改密码",
      form: {
        userName: "",
        password: "",
        loadings: null,
        phone: "",
        sms: "",
        repassword: ""
      },
      sendmsa: true,
      countdown: 60,
      phones:""
    };
  },
  methods: {
    //发送验证码
    sendSms(type) {
      this.sendmsa = false;
      sendsms(this.phones,type).then(res => {
        if (res.res_code == 1) {
          let clock = window.setInterval(() => {
            this.sendmsa = false;
            this.countdown--;
            if (this.countdown < 0) {
              window.clearInterval(clock);
              this.sendmsa = true; //这里重新开启
              this.countdown = 60;
            }
          }, 1000);
        } else {
          alert(res.msg.msg);
          this.sendmsa = true;
        }
      });
    },
    //修改密码
    handleSubmitsms() {
      if (this.form.password == this.form.repassword) {
        if (this.form.password.length > 0) {
          var reg2 = new RegExp(/^[a-zA-Z0-9_]*$/);
          if (this.form.password.length < 6 || this.form.password.length > 19) {
            alert("密码长度必须为6-19位");
            return false;
          }
          if (!reg2.test(this.form.password)) {
            alert("密码中只能包含英文字母，数字，下划线");
            return false;
          }
        } else {
          alert("请输入密码！");
          return false;
        }
        modifyPassword(this.form.password,this.form.sms).then(res => {
          if (res.res_code == 1) {
            alert("修改成功！");
            this.$router.push({
                path:"/personal-info"
            })
          } else {
            alert(res.msg);
          }
        });
      } else {
        alert("两次输入的密码不相同！");
      }
    }
  },
  mounted(){
    this.phones = Cookies.get("phone")
  },
  components: {
    userHeaders
  }
};
</script>
<style lang="less" scoped>
/deep/ .header-main {
  background-image: linear-gradient(90deg, #02aaff 0%, #0288fe 100%);
 img {
    width: 0.1rem !important;
    height: 0.16rem !important;
  }
  p {
    text-align: center;
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #ffffff;
    letter-spacing: 0.5px;
  }
}
.change_main {
  margin-top: 1.11rem;
  margin-left: 0.42rem;
  margin-right: 0.42rem;
}
.form-con {
  .form-con-end {
    display: flex;
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #239bf9;
      letter-spacing: 0;
      text-align: right;
      margin-bottom: 0.4rem;
    }
  }
}
button {
  background: #d8d8d8;
  border: 1px solid #979797;
  width: 2.45rem;
  height: 0.57rem;
  font-family: PingFangSC-Regular;
  font-size: 0.18rem;
  color: #333333;
  letter-spacing: 0;
  text-align: center;
  margin-top: 0.08rem;
  cursor: pointer;
  margin-bottom: 0.3rem;
}
.login-tip {
  font-family: PingFangSC-Regular;
  font-size: 0.14rem;
  color: #239bf9;
  letter-spacing: 0;
  text-align: right;
  margin-bottom: 0.4rem;
}
.login-con {
  background: url("../../../assets/images/loginback.png") no-repeat center;
  height: 2.26rem;
  background-size: 100%;
}
.loginlogo {
  width: 0.52rem;
  height: 0.52rem;
  margin: 0 auto;
  padding-top: 0.3rem;
  text-align: center;
  display: flex;
  position: relative;
}
.logotitle {
  font-family: PingFangSC-Medium;
  font-size: 0.16rem;
  color: #ffffff;
  letter-spacing: 0;
  text-align: center;
  margin-top: 0.1rem;
  margin-bottom: 0.3rem;
}
.login {
  opacity: 1;
  background: #4dadfc;
  border-radius: 24.5px;
  border-radius: 24.5px;
  font-family: PingFangSC-Regular;
  font-size: 0.16rem;
  color: #ffffff;
  letter-spacing: 1.33px;
  text-align: center;
  height: 0.45rem;
  width: 100%;
  display: block;
  margin-top: 0.435rem;
  border: 1px solid;
}
.userInput {
  display: flex;
  border-bottom: 1px solid #eeeeee;
  padding-top: 0.25rem;
  padding-bottom: 0.16rem;
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #4dadfc;
    letter-spacing: 1px;
    text-align: left;
    display: block;
  }
  input {
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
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
.sendsms {
  background: #4dadfc;
  border-radius: 0.245rem;
  border-radius: 0.13rem;
  width: 0.95rem;
  height: 0.25rem;
  font-family: PingFangSC-Regular;
  font-size: 0.11rem;
  color: #ffffff;
  letter-spacing: 0.86px;
  text-align: center;
  margin: 0;
  margin-left: auto;
  border: 1px solid;
}
.smswait {
  background: #cdcdcd;
  color: #ffffff;
}
</style>
