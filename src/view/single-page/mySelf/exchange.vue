<template>
  <div>
    <modals @confirm="confirm" @closeModal="closeModal" type="perfect" :show="dialogVisible" :title="msgTitle2" btnText="去完善"/>
    <modals @agreeChecked="agreeChecked" @registrationAgree="registrationAgree" @confirm="confirm2" @closeModal="closeModal2" type="code-agree" :isChecked="isChecked2" :show="dialogVisible2" :content="enrollCondition" title="重要提示" btnText="同意"/>
    <modals @confirm="confirm3" @closeModal="closeModal3" type="registration-agree" :show="dialogVisible3" :content="enrollAgreement" title="培训须知" btnText="同意"/>
    <div class="exchange_header">
      <div class="exchange_top">
        <img @click="$router.back(-1);" src="../../../assets/images/goback2.png" alt="">
        <p>我的兑换</p>
      </div>
    </div>
    <div class="logo-main">
      <div  class="form-con">
        <div class="userInput">
          <p style="color: #999999;" v-if="cardcode == ''">兑换码</p>
          <p v-else>兑换码</p>
          <span>|</span>
          <input v-model="cardcode" placeholder="请输入兑换码">
          <br>
        </div>
        <button
          style="opacity: 0.5;"
          v-if="cardcode == ''"
          class="login"
          disabled="disabled"
          type="primary"
          long
        >兑 换</button>
        <button v-else class="login" type="primary" @click="isFinish()" long>兑 换</button>
      </div>
    </div>
    <div  class="exchange_end">
        <p>兑换记录</p>
        <div v-if="isexchange" class="exchange_end_main">
            <div v-for="(item, index) in codedata" :key="index" class="exchange_end_for">
                <div class="exchange_end_for_top">
                    <img src="../../../assets/images/time.png" alt="">
                    <p>{{item.use_time}}</p>
                </div>
                <div class="exchange_end_for_middle">
                    <p >兑换产品：</p>
                    <p class="exchange_title">{{item.title}}</p>
                </div>
                <div class="exchange_end_for_end">
                    <p >兑换码：</p>
                    <p class="exchange_title">{{item.code}}</p>
                </div>  
            </div>
        </div>
        <div class="no_exchange" v-else>
            <img src="../../../assets/images/noexchange.png" alt="">
            <p>暂无兑换记录</p>
        </div>
    </div>
  </div>
</template>
<script>
import { getConvertList,convertProduct } from "../../../api/exchange.js"
import modalsMixins from '../../../components/modalsMixins'
import { Toast, MessageBox } from 'mint-ui';
export default {
    mixins: [ modalsMixins ],
    data(){
        return{
            is_open_auth: null,
            is_certify: 0,
            is_perfect: 0,
            msgTitle2: '',
            dialogVisible3: false,
            dialogVisible2: false,
            isChecked2: false,
            enrollAgreement: '',
            enrollCondition: '',
            enrollConditionState: '',
            dialogVisible: false,
            isPerfect: false,
            isChecked1: false,
            cardcode:"",
            isexchange:false,
            codedata:""
        }
    },
    methods:{
        //同意提示
        agreeChecked(check){
            this.isChecked2 = !check
        },
        registrationAgree(){
            this.dialogVisible2 = false
            this.dialogVisible3 = true
        },
        closeModal(){
            this.dialogVisible = false
        },
        //完善个人信息
        confirm(){
            const tit1 = '是否需要跳转到底部选项卡的账号页，进行实名认证或完善个人资料'
            const tit2 = '是否需要跳转到实名认证页，进行实名认证'
            const tit3 = '是否需要跳转到个人信息页，完善个人资料'
             let msgTitles = null
            if(this.is_open_auth === 0&&this.is_perfect == 0){
                msgTitles = tit3
            }else{
                msgTitles = this.is_certify === 0 && this.is_perfect=== 0 ? tit1 : this.is_certify === 0&&this.is_perfect==1 ? tit2 : tit3
            }
            MessageBox({
                title: '提示',
                message: msgTitles + '？',
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                showCancelButton: true,
                cancelButtonClass: 'login-btn1',
                confirmButtonClass: 'login-btn2'
            }).then(action => {
                if(action == 'confirm') {
                    if(this.is_open_auth === 0&&this.is_perfect == 0){
                         this.$router.push({name: 'personal-info'})
                    }else{
                        if(this.is_certify === 0&&this.is_perfect==1){
                        this.$router.push({name: 'checkMyself'})
                        } else if(this.is_certify === 0&&this.is_perfect==0){
                            this.$router.push({name: 'myself'})
                        } else  this.$router.push({name: 'personal-info'})
                    }
                }
            });
            this.dialogVisible = false
        },
        closeModal3(){
            this.dialogVisible3 = false
            this.dialogVisible2 = true
        },
        confirm3(){
            this.dialogVisible3 = false
            this.dialogVisible2 = true
            this.isChecked2 = true
        },
        closeModal2(){
            this.dialogVisible2 = false
        },
        confirm2(){
            if(this.isChecked2) {
                this.dialogVisible2 = false
                this.goExchange()
                this.isChecked2 = false
            }else Toast('请查看并勾选培训须知！')
        },
        //兑换产品
        isFinish(){
            // if(this.isPerfect){
            PostData('code/getProductByCode', {code: this.cardcode}).then(r => {
                if (r.res_code == 1){
                    const { product_list, code_list} = r.data
                    if(code_list.length>0){
                        if(code_list[0].type === 1 || code_list[0].type === 2) this.goExchange()
                        if(code_list[0].type === 0){
                            if(product_list.length>0){
                                this.dialogVisible2 = true
                                this.enrollAgreement = product_list[0].enroll_agreement
                                this.enrollCondition = product_list[0].enroll_condition
                                this.enrollConditionState = product_list[0].enroll_condition_state
                            } else Toast('兑换码不存在！')
                        }
                    }
                }
            })
            // }else this.dialogVisible = true
        },
        getData(){
            getConvertList().then(res => {
                if (res.data.length == 0) {
                    this.isexchange = false
                }else{
                    this.codedata = res.data
                    this.isexchange = true
                }
            })
        },
        goExchange(){
            convertProduct(this.cardcode).then(res => {
                if (res.res_code == 1) {
                    alert("兑换成功！")
                    this.getData()
                }else{
                    alert(res.msg)
                }
            })
        },
        //验证个人信息
        checkUserInfo(){
            PostData('user/checkUserInfo', {organization_id: +sessionStorage.getItem('$organizationId')}).then(r => {
                if (r.res_code == 1) this.isPerfect = true
                else{
                    const {is_certify, is_perfect, is_open_auth} = r.data
                    const tit1 = '您还未进行实名认证且未完善个人资料，请完善后再进行兑换！'
                    const tit2 = '您还未进行实名认证，请通过后再进行兑换！'
                    const tit3 = '您还未完善个人资料，请完善后再进行兑换！'
                    this.is_certify = is_certify
                    this.is_perfect = is_perfect
                    this.is_open_auth = is_open_auth
                    if(is_open_auth === 0&&is_perfect == 0) this.msgTitle2 = tit3
                    else{
                       this.msgTitle2 = is_certify === 0 && is_perfect=== 0 ? tit1 : is_certify === 0&&is_perfect==1 ? tit2 : tit3
                    }
                    this.isPerfect = false
                }
            })
        },
    },
    mounted(){
        // this.checkUserInfo()
        this.getData()
    }
};
</script>
<style>
    .login-btn1, .login-btn2{
        font-size: .16rem !important;
    }
    .login-btn2{
        border-left: 1px solid #f0f0f7;
    }
</style>
<style lang="less" scoped>
.logo-main{
        background: #ffffff;
        position: absolute;
        width: 90.3%;
        left: 5%;
        box-shadow: 0 0 8px 0 rgba(35,155,249,0.30);
        border-radius: 5px;
        border-radius: 5px;
        top:0.8rem;
        .login{
            opacity: 1;
            background: #4DADFC;
            border-radius: 24.5px;
            border-radius: 24.5px;
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #FFFFFF;
            letter-spacing: 1.33px;
            text-align: center;
            height: 0.45rem;
            width: 100%;
            display: block;
            margin-top: 0.435rem;
            border: 1px solid;
        }
    }
    .userInput{
        display: flex;
        border-bottom: 1px solid #eeeeee;
        padding-top: 0.25rem;
        padding-bottom: 0.16rem;
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.14rem;
            color: #4DADFC;
            letter-spacing: 1px;
            text-align: left;
            display: block;
        }
        input{
            font-family: PingFangSC-Regular;
            font-size: 0.14rem;
            color: #333333;
            letter-spacing: 1px;
            text-align: left;
            line-height: 0.16rem;
            border: none;
            width: 2rem;
        }
        input::-webkit-input-placeholder{
            color:#999999;
        }
        input::-moz-placeholder{   /* Mozilla Firefox 19+ */
            color:#999999;
        }
        input:-moz-placeholder{    /* Mozilla Firefox 4 to 18 */
            color:#999999;
        }
        input:-ms-input-placeholder{  /* Internet Explorer 10-11 */ 
            color:#999999;
        }
        span{
            color: #999999;
            padding-left: 0.098rem;
            padding-right: 0.192rem;
            font-size: 0.1rem;
            line-height: 0.2rem;
        }
    }
    .form-con{
        margin: 0 auto;
        margin-top: 0.21rem;
        width: 85.33%;
    }
    button{
        background: #D8D8D8;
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
    .exchange_top{
        display: flex;
        background: url("../../../assets/images/userback.png") no-repeat;
        background-size: cover;
        height: 1.87rem;
        padding-top: 0.12rem;
        img{
            width: 0.1rem;
            height: 0.16rem;
            position: absolute;
            left: 0.16rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.18rem;
            color: #FFFFFF;
            letter-spacing: 0.5px;
            text-align: center;
            display: block;
            margin: 0 auto;
        }
    }
    .exchange_end{
        margin-top: 1.33rem;
        p{
            padding-left: 0.16rem;
            padding-bottom: 0.1rem;
            border-bottom: 1px solid #e8e8e8;
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #474C63;
            letter-spacing: 0.42px;
        }
        .exchange_end_main{
            margin: 0.16rem;
            .exchange_end_for{
                background: #F0F9FF;
                border-radius: 5px;
                border-radius: 5px;
                margin-bottom: 0.16rem;
                .exchange_end_for_top{
                    display: flex;
                    align-items: center;
                    padding: 0.1rem;
                    padding-left: 0.16rem;
                    border-bottom: 1px solid #DEF0FF ;
                    img{
                        width: 0.11rem;
                        height: 0.11rem;
                        margin-right: 0.05rem;
                    }
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 12px;
                        color: #474C63;
                        letter-spacing: 0.75px;
                        padding: 0;
                        border: none;
                    }
                }
                .exchange_end_for_middle{
                    display: flex;
                    align-items: center;
                    padding-left: 0.1rem;
                    padding-bottom: 0.1rem;
                    padding-top: 0.145rem;
                    p{
                        padding: 0;
                        border: none;
                        font-family: PingFangSC-Medium;
                        font-size: 0.14rem;
                        color: #474C63;
                        letter-spacing: 0.88px;
                        text-align: center;
                    }
                    .exchange_title{
                        font-family: PingFangSC-Regular;
                        font-size: 0.14rem;
                        color: #000000;
                        letter-spacing: 0.88px;
                        text-align: center;
                        line-height: 0.2rem;
                    }
                }
                .exchange_end_for_end{
                    display: flex;
                    align-items: center;
                    padding-left: 0.1rem;
                    padding-bottom: 0.15rem;
                    p{
                        padding: 0;
                        border: none;
                        font-family: PingFangSC-Medium;
                        font-size: 0.14rem;
                        color: #474C63;
                        letter-spacing: 0.88px;
                        text-align: center;
                    }
                    .exchange_title{
                        font-family: PingFangSC-Regular;
                        font-size: 0.1rem;
                        color: #000000;
                        letter-spacing: 0.88px;
                        text-align: center;
                        line-height: 0.2rem;
                    }
                }
            }
        }
    }
    .no_exchange{
        margin-top: 0.5rem;
        img{
            width: 1.47rem;
            height: 0.9rem;
            display: block;
            margin: 0 auto;
        }
        p{
            border: none;
            padding: 0;
            text-align: center;
            font-family: PingFangSC-Regular;
            font-size: 0.14rem;
            color: #999999;
            letter-spacing: 0;
            text-align: center;
            margin-top: 0.1rem;
        }
    }
</style>
