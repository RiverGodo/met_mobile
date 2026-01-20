<template>
    <div>
        <div style="background:#f0f0f7;height:100%">
        <modals @confirm="confirm" @closeModal="closeModal" type="perfect" :show="dialogVisible" :title="msgTitle2" btnText="去完善"/>
        <modals @confirm="confirm2" @closeModal="closeModal2" type="registration-agree" :show="dialogVisible2" :content="enrollAgreement" title="培训须知" btnText="同意"/>
        <modals @confirm="confirm3" @closeModal="closeModal3" type="registration-agree" :show="dialogVisible3" :content="enrollCondition" title="报名条件" btnText="继续购买"/>
        <modals type="pay-success" :show="msgShow" :message="msgTile"/>
        <Header :message="headermsg"></Header>
        <div  class="block">
       </div>
        <div class="pay_main">
            <p class="title">课程信息</p>
            <div class="pay_main_end">
                <img :src="headerimg" alt="">
                <div class="pay_desc">
                    <p>{{classList.title}}</p>
                    <p v-if="this.$route.query.collection_id" class="prices">¥{{classList.original_price}}</p>
                    <p v-else class="prices">¥{{classList.price}}</p>
                </div>
            </div>
            <div class="pay_type">
                <div class="pay_type_title">
                    <p>支付方式</p>
                </div>
                <div @click="checkType = 'zfb'"  class="WX_pay">
                    <img class="wxpay" src="../../../assets/images/zfbpay.png" alt="">
                    <p>支付宝支付</p>
                    <img class="introduce" src="../../../assets/images/introduce.png" alt="">
                    <img v-show="checkType == 'zfb'" class="selectpay" src="../../../assets/images/selectpay.png" alt="">
                    <img v-show="checkType == 'wx'" class="selectpay" src="../../../assets/images/selectblack.png" alt="">
                </div>
                <div @click="checkType = 'wx'" class="WX_pay">
                    <img class="wxpay" src="../../../assets/images/wxpay.png" alt="">
                    <p>微信支付</p>
                   <img v-show="checkType == 'wx'" class="selectpay" src="../../../assets/images/selectpay.png" alt="">
                    <img v-show="checkType == 'zfb'" class="selectpay" src="../../../assets/images/selectblack.png" alt="">
                </div>
            </div>
        </div>
        <div v-if="isProduct" class="pay_type perfect-content">
            <div class="WX_pay">
                <p @click="seePerfect">我已阅读 <span class="registration-agree">培训须知</span></p>
                <img @click="() => {this.isChecked1 = !this.isChecked1}" class="selectpay" :src="isChecked1 ? selectPay : selectBlack" alt="">
            </div>
        </div>
        <div @click="noWX = false" v-show="noWX" class="shares">
            <img class="zfarrow" src="../../../assets/images/zfarrow.png" alt="">
            <div class="shares_main">
                <img src="../../../assets/images/zfbicon.png" alt="">
                <p>点击右上角“...”在浏览器打开</p>
                <p>使用支付宝支付</p>
            </div>
        </div>
        <div v-show="this.$route.query.collection_id" class="collection">
            <div class="collection_middle">
                <p class="collection_first">课程原价</p>
                <p class="collection_second">￥{{classList.original_price}}</p>
            </div>
            <div class="collection_middle middles_middle">
                <p class="collection_first">合集优惠</p>
                <p class="collection_second">-￥{{classList.discount}}</p>
            </div>
            <div class="collection_middle">
                <p class="collection_first">已购课程</p>
                <p class="collection_second">-￥{{classList.product_bought_price}}</p>
            </div>
        </div>
        <div class="block">
       </div>
        <div class="desc_end">
            <div  class="onlinetalk">
                <p style="margin-left:0.16rem">实付：</p>
                <p class="price">¥{{classList.price}}</p>
            </div>
            <div v-if="classList.price == 0" @click="freePay()" class="gotobuy">
                <p>确认支付</p>
            </div>
            <div v-else @click="wxPay()" class="gotobuy">
                <p>确认支付</p>
            </div>
        </div>
        <div v-show="paySuccess == true" class="pay_success">
            <div class="pay_success_main">
               <img src="../../../assets/images/paysuccess.png" alt="">
                <div class="pay_success_main_top">
                   <p>支付成功</p>
                </div>
                <p class="pay_success_money">¥ {{classList.price}}.00</p>
                <div @click="goMystudy()" class="pay_success_btn">
                    <p>完成</p>
                </div>  
            </div>
        </div>
    </div>
    <div v-if="isWxIn" class="wx-in-main">
        <img :src="wxInfoImg" alt="" class="wx-info">
    </div>
    </div>
</template>
<script>
import header from "../../../components/mainHeader.vue"
import { WXbuy, WXcode, ZFBbuy, freeCollection, freeProduct, freeLive, WXWebpageBuy } from "../../../api/pay"
import { getProductDetail, getMyselfCollection } from "@/api/project"
import { getLiveDetail } from "@/api/getClass"
import Cookies from 'js-cookie'
import axios from "axios"
import selectPay from '../../../assets/images/selectpay.png'
import selectBlack from '../../../assets/images/selectblack.png'
import modalsMixins from '../../../components/modalsMixins'
import { Toast, MessageBox } from 'mint-ui';
import wxInfoImg from '../../../assets/images/wx-info.png';
export default {
    mixins: [ modalsMixins ],
    components:{ "Header":header },
    data(){
        return{
            is_open_auth: null,
            wxInfoImg,
            isWxIn: false,
            is_certify: 0,
            is_perfect: 0,
            msgTitle2: '',
            msgShow: false,
            msgTile: 10,
            msgTime: null,
            dialogVisible3: false,
            isChecked2: false,
            enrollAgreement: '',
            enrollCondition: '',
            enrollConditionState: '',
            dialogVisible2: false,
            dialogVisible: false,
            isPerfect: false,
            selectPay, selectBlack,
            isChecked1: false,
            headermsg:"确认订单",
            classList:{},
            headerimg:"",
            productid:0,
            checkType:"zfb",
            noWX:false,
            collectionid:0,
            url:`${BaseSizeUrl}/myStudy`,
            paySuccess:false,
            liveid:0,
            priceInfo: 0
        }
    },
    computed: {
        isProduct(){
            const { query } = this.$route
            return query.hasOwnProperty('projectid')&&query.projectid ? true : false
        }
    },
    methods:{
        closeModal(){
            this.dialogVisible = false
        },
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
        closeModal2(){
            this.dialogVisible2 = false
        },
        confirm2(){
            this.dialogVisible2 = false
            this.isChecked1 = true
        },
        closeModal3(){
            this.dialogVisible3 = false
            this.isChecked2 = false
        },
        confirm3(){
            this.dialogVisible3 = false
            this.isChecked2 = true
            if(this.priceInfo === 0) this.freePay()
            else this.wxPay()
        },
        seePerfect(){
            this.dialogVisible2 = true
        },
        //是否完成培训须知
        isFinish(){
            let bool = false
            // if(this.isPerfect){
                if(this.isProduct){
                    if(this.isChecked1){
                        if(this.enrollConditionState){
                            if(this.isChecked2) bool = true
                            else  this.dialogVisible3 = true
                        }else bool = true
                    }else  Toast('请查看并勾选培训须知！');
                } else bool = true 
            // }else this.dialogVisible = true
            return bool
        },
        //微信支付
        wxPay(){
            if (this.checkType == "wx") {
                var system = { 
                  win: false, 
                  mac: false, 
                  xll: false, 
                  ipad: false
                }; 
                //检测平台  
                var p = navigator.platform; 
                system.win = p.indexOf("Win") == 0; 
                system.mac = p.indexOf("Mac") == 0; 
                system.x11 = (p == "X11") || (p.indexOf("Linux") == 0); 
                system.ipad = (navigator.userAgent.match(/iPad/i) != null) ? true : false; 
                //跳转语句，如果是手机访问就自动跳转到wap.baidu.com页面  
                if (system.win || system.mac || system.xll || system.ipad) { 
                   Toast('请在手机游览器中打开，再进行支持 ！')
                } else { 
                    var ua = navigator.userAgent.toLowerCase();
                    var isWeixin = ua.indexOf('micromessenger') != -1;
                    if(isWeixin) this.isWxIn = true
                    else {
                        this.isWxIn = false
                        if(this.isFinish()){
                            WXWebpageBuy(parseInt(this.classList.price*100),this.productid,this.collectionid,this.liveid).then(r => {
                                if(r.res_code == 1){
                                    const { query } = this.$route
                                    let itemType = query.hasOwnProperty('projectid') ? `projectid=${this.productid}` 
                                    : query.hasOwnProperty('collection_id') ?  `collection_id=${this.collectionid}` : `live_id=${this.liveid}`
                                    window.location.href = r.msg.mweb_url + '&redirect_url=' + encodeURIComponent(BaseSizeUrl + `/pay?${itemType}&order_id=` + r.order_id)
                                }
                            })
                        }
                    }
                }
            }else{
                var ua = navigator.userAgent.toLowerCase();//获取判断用的对象
                    if (ua.match(/MicroMessenger/i) == "micromessenger") {
                        this.noWX = true
                    }else{
                        if(this.isFinish()){
                            ZFBbuy(parseInt(this.classList.price*100),this.productid,this.url,this.collectionid,this.liveid).then(res => {
                                if (res.res_code == 1) {
                                        window.location.href = res.data
                                }else{
                                    alert("登录失效，请重新登录！")
                                    if (this.$route.query.projectid) {
                                        this.$router.push({
                                            path:"/login",
                                            query:{
                                                projectid:this.$route.query.projectid
                                            }
                                        })
                                    }else{
                                        this.$router.push({
                                            path:"/login",
                                            query:{
                                                collection_id:this.$route.query.collection_id
                                            }
                                        })
                                    }
                               }
                            })
                        }
                    }
            }
        },
        //免费支付
        freePay(){
            if(this.isFinish()){
            if (this.$route.query.collection_id) {
                freeCollection(this.$route.query.collection_id).then(res => {
                    console.log(res);
                    this.paySuccess = true
                })
                }else if (this.$route.query.live_id) {
                    freeLive(this.$route.query.live_id).then(res => {
                        console.log(res);
                        this.paySuccess = true
                    })
                }else{
                    freeProduct(this.$route.query.projectid).then(res => {
                        console.log(res);
                        this.paySuccess = true
                    })
            }
            }
        },
        getClassList(){
            if (this.$route.query.projectid) {
                getProductDetail(this.$route.query.projectid).then(res => {
                    this.classList = res.data
                    this.headerimg = res.data.default[0]  
                    this.enrollAgreement = res.data.enroll_agreement
                    this.enrollCondition = res.data.enroll_condition
                    this.enrollConditionState = res.data.enroll_condition_state
                    this.priceInfo = res.data.price
                }) 
            }else if(this.$route.query.collection_id){
                getMyselfCollection(this.$route.query.collection_id).then(res => {
                    this.classList = res.data.collection_detail
                    this.headerimg = res.data.collection_detail.img_url
                })
            }else{
                getLiveDetail(this.$route.query.live_id).then(res => {
                    this.classList = res.data.live_detail
                    this.headerimg = res.data.live_detail.img_url
                })
            }
        },
        onBridgeReady(res2) {
            var vm = this
            let p = {
                "appId": res2.msg.appid,     //公众号名称，由商户传入     
                "timeStamp": res2.msg.timestamp,         //时间戳，自1970年以来的秒数     
                "nonceStr": res2.msg.noncestr, //随机串     
                "package": res2.msg.package,
                "signType": "MD5",         //微信签名方式：     
                "paySign": res2.msg.sign //微信签名 
            };
        },
        goMystudy(){
            const { query } = this.$route
            const URLS = query.hasOwnProperty('projectid') ? `/myStudy/onlineStudy?id=${this.productid}` : query.hasOwnProperty('collection_id') ?  `/myStudy${this.collectionid}` : `/liveSingleStudy?liveid=${this.liveid}`
            window.location.href= URLS
        },
        //检查用户信息
        checkUserInfo(){
            PostData('user/checkUserInfo',{organization_id: +sessionStorage.getItem('$organizationId')}).then(r => {
                if (r.res_code == 1) this.isPerfect = true
                else { 
                    const {is_certify, is_perfect, is_open_auth} = r.data
                    const tit1 = '您还未进行实名认证且未完善个人资料，请完善后再进行购买！'
                    const tit2 = '您还未进行实名认证，请通过后再进行购买！'
                    const tit3 = '您还未完善个人资料，请完善后再进行购买！'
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
        //微信支付回调
        WXPaySuccess(){
            const URL = decodeURIComponent(window.location.href)
            const order_id = URL.split('&order_id=')[1]
            PostData("pay/getWXResult", {
                order_id: +order_id
            }).then((res2) => {
                if (res2.res_code == 1) {
                    switch (parseInt(res2.msg)) {
                        case 1:
                            this.paySuccess = true
                            return false;
                        case 0:
                            console.log("等待支付!");
                            return false;
                        case -1:
                            Toast('支付失败 ！')
                            console.log("支付失败");
                            return false;
                    }
                    window.location.href = URL.split('&order_id=')[0]
                } else {
                    console.log("操作失败。。。");
                }
            });
        },
        paySuccesss(){
            const URL = decodeURIComponent(window.location.href)
            if(URL.includes('&order_id=')){
                this.msgShow = true
                this.msgTime = setInterval(() => {
                    this.msgTile--
                    if(this.msgTile === 0) {
                        clearInterval(this.msgTime)
                        this.msgShow = false
                        this.WXPaySuccess()
                    }
                }, 1000)
            }
        }
    },
    mounted(){
        this.paySuccesss()
        if (!Cookies.get('token')) {
            if (this.$route.query.projectid) {
                this.$router.push({
                    path:"/login",
                    query:{
                        projectid:this.$route.query.projectid
                    }
                })
            }else if(this.$route.query.collection_id){
                this.$router.push({
                    path:"/login",
                    query:{
                        collectionid:this.$route.query.collection_id
                    }
                })
            }else{
                this.$router.push({
                    path:"/login",
                    query:{
                        liveid:this.$route.query.live_id
                    }
                })
            }
        }else{
            this.getClassList()
            this.productid = this.$route.query.projectid
            this.collectionid = this.$route.query.collection_id
            this.liveid = this.$route.query.live_id
            // this.checkUserInfo()
            this.url = BaseSizeUrl + '/myStudy'
        }
    }
}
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
   .wx-in-main{
       position: fixed;
       top: 0;
       width: 100%;
       height: 100%;
       background-color:rgba(55,55,55,.6);
       .wx-info{
           position: absolute;
           right: .2rem;
           top: .2rem;
           width: 60%;
       }
   }
  .perfect-content{
      background-color: #fff;
      margin-top: .1rem;
  }
  .registration-agree{
    font-family: PingFangSC-Regular;
    color: #2187FF;
    text-decoration: underline;
  }
  /deep/.header-main{
        background-image: linear-gradient(90deg, #02AAFF 0%, #0288FE 100%);
        img{
            width: 0.1rem;
            height: 0.16rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 18px;
            color: #FFFFFF;
            letter-spacing: 0.5px;
        }
    }
    .block{
        height: 0.5rem;
    }
    .desc_end{
        height: 0.5rem;
        width: 100%;
        background: #ffffff;
        position: fixed;
        bottom: 0;
        display: flex;
        .onlinetalk{
            display: flex;
            width: 62.4%;
            align-items: center;
            img{
                width: 0.25rem;
                height: 0.2rem;
                margin-left: 0.17rem;
                margin-right: 0.08rem;
            }
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.16rem;
                color: #212121;
                letter-spacing: 0;
                text-align: right;
            }
            .price{
                font-family: PingFangSC-Regular;
                font-size: 0.16rem;
                color: #F54802;
                letter-spacing: 0;
            }
        }
        .gotobuy{
            width: 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            position: absolute;
            height: 0.4rem;
            background: #2187FF;
            border-radius: 22px;
            top: 0.05rem;
            right: 0.1rem;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #FFFFFF;
                letter-spacing: 0;
            }
        }
    }
    .pay_main{
        background: #ffffff;
        padding-top: 0.15rem;
        .title{
            font-family: PingFangSC-Medium;
            font-size: 0.16rem;
            color: #212121;
            letter-spacing: 0;
            line-height: 0.16rem;
            padding-right: 0.16rem;
            padding-left: 0.16rem;
        }
        .pay_main_end{
            display: flex;
            margin-top: 0.15rem;
            padding-bottom: 0.2rem;
            padding-right: 0.16rem;
            padding-left: 0.16rem;
            border-bottom: 8px solid #f0f0f7;
            img{
                width: 1.35rem;
                height: 0.76rem;
                border-radius: 5px;
                margin-right: 0.1rem;
            }
            .pay_desc{
                position: relative;
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 16px;
                    color: #474C63;
                    letter-spacing: 0.5px;
                    line-height: 22px;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                }
                .prices{
                    font-family: PingFangSC-Regular;
                    font-size: 14px;
                    color: #212121;
                    letter-spacing: 0;
                    line-height: 24px;
                    position: absolute;
                    bottom: 0;
                }
            }
        }
    }
    .pay_type{
        padding-right: 0.16rem;
        padding-left: 0.16rem;
        .pay_type_title{
            border-bottom: 1px solid #eeeeee;
            p{
                font-family: PingFangSC-Regular;
                font-size: 15px;
                color: #474C63;
                letter-spacing: 0.42px;
                margin-top: 0.15rem;
                margin-bottom: 0.15rem;
            }
        }
        .WX_pay{
            display: flex;
            align-items: center;
            height: 0.51rem;
            border-bottom: 1px solid #eeeeee;
            p{
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #474C63;
                letter-spacing: 0.39px;
                text-align: center;
            }
            .wxpay{
                width: 0.23rem;
                height: 0.2rem;
                margin-right: 0.15rem;
            }
            .introduce{
                width: 0.35rem;
                height: 0.15rem;
                margin-left: 0.08rem;
            }
            .selectpay{
                width: 0.21rem;
                height: 0.21rem;
                margin-left: auto;
            }
        }
    }
    .shares{
        width: 100%;
        height: 100%;
        position: fixed;
        background: rgba(0,0,0,0.60);
        top: 0;
        left: 0;
        z-index: 999;
        .zfarrow{
            position: fixed;
            right: 0.2rem;
            top: 0.26rem;
        }
        .shares_main{
            text-align: center;
            margin-top: 1.18rem;
            font-family: PingFangSC-Medium;
            font-size: 0.16rem;
            color: #FFFFFF;
            letter-spacing: 2px;
            text-align: center;
            line-height: 0.28rem;
            img{
                margin-bottom: 0.28rem;
            }
        }
    }
    .collection{
        background: #ffffff;
        padding-top: 0.15rem;
        padding-bottom: 0.15rem;
        width: 100%;
        border-top: 8px solid #f0f0f7;
        .middles_middle{
            margin-top: 0.2rem;
            margin-bottom: 0.2rem;
        }
        .collection_middle{
            display: flex;
            align-items: center;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #474C63;
                letter-spacing: 0.42px;
            }
            .collection_first{
                margin-left: 0.16rem;
                margin-right: auto;
            }
            .collection_second{
                margin-right: 0.16rem;
                margin-left: auto;
            }
        }
    }
    .pay_success{
        width: 100%;
        height: 100%;
        background: #ffffff;
        position: fixed;
        top: 0;
        left: 0;
        .pay_success_main{
            margin-top: 1rem;
            img{
                width: 1rem;
                height: 1rem;
                display: block;
                margin: 0 auto;
            }
            .pay_close{
                width: 0.14rem;
                height: 0.14rem;
                margin-top: 0.1rem;
                margin-right: 0.1rem;
                display: block;
                margin-left: auto;
            }
            .pay_success_main_top{
                display: flex;
                align-items: center;
                text-align: center;
                justify-content: center;
                margin-top: 0.1rem;
                img{
                    width: 0.28rem;
                    height: 0.28rem;
                    margin-right: 0.14rem;
                }
                p{
                    font-size: 0.16rem;
                    color: #474C63;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 0.18rem;
                    margin-top: 0.1rem;
                }
            }
            .pay_success_money{
                font-size: 0.26rem;
                color: #474C63;
                letter-spacing: 0;
                text-align: center;
                line-height: 0.16rem;
                margin-top: 0.23rem;
            }
            .pay_success_btn{
                width: 2rem;
                height: 0.4rem;
                border: 1px solid #239eff;
                border-radius: 5px;
                margin: 0 auto;
                margin-top: 1rem;
                p{
                    text-align: center;
                    line-height: 0.4rem;
                    color: #239eff;
                }
            }
        }
    }
</style>
