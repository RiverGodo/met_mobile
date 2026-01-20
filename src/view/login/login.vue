<template>
  <div class="login" @keydown.enter="handleLogin">
    <div class="login-con">
      <user-header />
      <div  class="logo-main">
        <div v-if="userandpass == 1" class="form-con">
          <div class="userInput">
            <p style="color: #999999;" v-if="form.userName == ''">账号</p>
            <p  v-else>账号</p>
            <span>|</span>
            <input @blur="inputBlur"  v-model="form.userName" placeholder="请输入账号" /><br/>
          </div>
          <div class="userInput">
            <p style="color: #999999;" v-if="form.password == ''">密码</p>
            <p  v-else>密码</p>
            <span>|</span>
            <input @blur="inputBlur" type="password" v-model="form.password" placeholder="请输入密码" /><br/>
          </div>
          <button style="opacity: 0.5;" v-if="form.userName == '' || form.password == ''" class="login" disabled="disabled"  type="primary" long>登 录</button>
          <button v-else  class="login"  type="primary" @click="handleSubmit" long>登 录</button>
          <div class="form-con-end">
            <p  @click="changeLoginType(2)" class="login-tip">手机验证码登录</p>
            <p  @click="changeLoginType(3)" style="margin-left:auto">免费注册</p>
          </div>
        </div>
        <div v-if="userandpass == 2" class="form-con">
          <div class="userInput">
            <p style="color: #999999;" v-if="form.phone == ''">手机号</p>
            <p  v-else>手机号</p>
            <span>|</span>
            <input @blur="inputBlur" v-model="form.phone" placeholder="请输入账号" /><br/>
          </div>
          <div class="userInput">
            <input @blur="inputBlur"  v-model="form.sms" placeholder="请输入验证码" />
            <button v-if="sendmsa" @click="sendSms(2)" class="sendsms">获取验证码</button>
            <button v-else  class="sendsms smswait">{{countdown}}s后再次获取</button>
          </div>
          <button style="opacity: 0.5;" v-if="form.phone == '' || form.sms == ''" class="login" disabled="disabled" type="primary" long>登 录</button>
          <button v-else  class="login"  @click="handleSubmitsms"  type="primary" long>登 录</button>
          <div class="form-con-end">
            <p  @click="changeLoginType(1)" class="login-tip">账号密码登录</p>
            <p  @click="changeLoginType(3)" style="margin-left:auto">免费注册</p>
          </div>
        </div>
        <div v-if="userandpass == 3" class="form-con">
          <div class="userInput">
            <p style="color: #999999;" v-if="form.phone == ''">手机号</p>
            <p  v-else>手机号</p>
            <span>|</span>
            <input @blur="inputBlur" v-model="form.phone" placeholder="请输入账号" /><br/>
          </div>
          <div class="userInput">
            <input @blur="inputBlur"  v-model="form.sms" placeholder="请输入验证码" />
            <button v-if="sendmsa" @click="sendSms(1)" class="sendsms">获取验证码</button>
            <button v-else  class="sendsms smswait">{{countdown}}s后再次获取</button>
          </div>
          <div class="userInput">
            <p style="color: #999999;" v-if="form.password == ''">密码</p>
            <p  v-else>密码</p>
            <span>|</span>
            <input @blur="inputBlur" type="password" v-model="form.password" placeholder="请输入密码" /><br/>
          </div>
          <button style="opacity: 0.5;" v-if="form.phone == '' || form.sms == '' || form.password == ''" class="login" disabled="disabled" type="primary" long>注 册</button>
          <button v-else  class="login"  @click="handleRegister"  type="primary" long>注 册</button>
          <div class="form-con-end">
            <p style="margin-left:auto" @click="changeLoginType(1)" class="login-tip">账号密码登录</p>
          </div>
        </div>
      </div>
    </div>
    <div v-show="errbox" class="message_win">
      <img src="../../assets/images/loginmessage.png" alt="">
      <p>{{errmesage}}</p>
    </div>
  </div>
</template>
<script>
import { mapActions } from 'vuex'
import { sendsms,regist } from '../../api/user'
import header from '../../components/header'
export default {
  components: { 'user-header': header },
  data () {
    return {
      form: {
        userName: '',
        password: '',
        loadings: null,
        phone: '',
        sms: '',
      },
      userandpass:1,
      sendmsa: true,
      countdown: 60,
      errmesage:"警告",
      errbox:false
    }
  },
  computed:{
    hc(){
      return IsHc
    }
  },
  methods: {
    ...mapActions([ 'handleLogin', 'getUserInfo','handleLoginsms' ]),
    //账号密码登录
    handleSubmit () {
      if(!(/^1[3456789]\d{9}$/.test(this.form.userName))){ 
          this.errmesage = "请输入正确的手机号"
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          return false; 
      } 
      let params = {
        userName: this.form.userName,
        password: this.form.password
      }
      let loadingInstance = this.$LoadingY({message: "正在登录",show: true})
      this.handleLogin(params).then(res => {
        if (res.res_code == 1) {
          this.getUserInfo().then(res => {
            loadingInstance.close()
             if (this.$route.query.projectid) {
              this.$router.push({
                path: '/onlineClassDesc',
                query:{
                  id:this.$route.query.projectid
                }
              })
            }else if(this.$route.query.collectionid){
              this.$router.push({
                path: '/collection',
                query:{
                  collection_id:this.$route.query.collectionid
                }
              })
            }else if(this.$route.query.liveid){
              this.$router.push({
                path: '/liveSingleClass',
                query:{
                  live_id:this.$route.query.liveid
                }
              })
            } else{
              this.$router.push({
                path: '/'
              })
            }
          })
        }else{
          loadingInstance.close()
          this.errmesage = res.msg
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          if (res.res_code == -100) {
            this.form.userName = ""
            this.form.password = ""
          }else{
            this.form.password = ""
          }
        }
      })
    },
    //验证码登录
    handleSubmitsms() {
      if(!(/^1[3456789]\d{9}$/.test(this.form.phone))){ 
          this.errmesage = "请输入正确的手机号"
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          return false; 
      } 
      let params = {
        phone: this.form.phone,
        sms: this.form.sms
      }
      let loadingInstance = this.$LoadingY({message: "正在登录",show: true})
      this.handleLoginsms(params).then(res => {
        if (res.res_code == 1) {
          this.getUserInfo().then(res => {
            loadingInstance.close()
            if (this.$route.query.projectid) {
              this.$router.push({
                path: '/onlineClassDesc',
                query:{
                  id:this.$route.query.projectid
                }
              })
            }else if(this.$route.query.collectionid){
              this.$router.push({
                path: '/collection',
                query:{
                  collection_id:this.$route.query.collectionid
                }
              })
            }else if(this.$route.query.liveid){
              this.$router.push({
                path: '/liveSingleClass',
                query:{
                  live_id:this.$route.query.liveid
                }
              })
            }else{
              this.$router.push({
                path: '/'
              })
            }
          })
        }else{
          loadingInstance.close()
          this.errmesage = res.msg
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          if (res.res_code == -100) {
            this.form.phone = ""
            this.form.sms = ""
          }else{
            this.form.sms = ""
          }
        }
      })
    },
    changeLoginType(ids){
        this.userandpass = ids
        this.form.userName = '',
        this.form.password = '',
        this.form.userName = '',
        this.form.phone = '',
        this.form.sms = ''
    },
    inputBlur () {
      window.scrollTo(0, 0)
    },
    //发送验证码
    sendSms(type){
      if(!(/^1[3456789]\d{9}$/.test(this.form.phone))){ 
          this.errmesage = "请输入正确的手机号"
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          return false; 
      } 
      this.sendmsa = false;
      sendsms(this.form.phone,type).then(res =>{
        if (res.res_code == 1) {
          let clock = window.setInterval(() => {
            this.countdown--;
            if (this.countdown < 0) {
              window.clearInterval(clock);
              this.sendmsa = true; 
              this.countdown = 60;
            }
          }, 1000);
        }else{
          this.errmesage = res.msg
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          this.sendmsa = true;
          this.form.phone = ""
        }
      })
    },
    //注册
    handleRegister(){
      if(!(/^1[3456789]\d{9}$/.test(this.form.phone))){ 
          this.errmesage = "请输入正确的手机号"
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          return false; 
      } 
      if(!(/^[a-zA-Z0-9]{6,12}$/.test(this.form.password))){ 
          this.errmesage = "密码必须为6-12位的字母或数字!"
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
          return false; 
      } 
      regist(this.form.phone,this.form.sms,this.form.password).then(res => {
        if (res.res_code == 1) {
          this.form.userName = this.form.phone
          this.handleSubmit()
        }else{
          this.errmesage = res.msg
          this.errbox = true
          setTimeout(() => {
            this.errbox = false
          }, 2000);
        }
      })
    }
  },
  mounted(){
    this.userandpass = this.$route.query.type ? this.$route.query.type : 1
  }
}
</script>
<style lang="less" scoped>
@import "./login.less";
</style>
