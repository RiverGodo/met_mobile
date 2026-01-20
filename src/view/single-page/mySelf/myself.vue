<template>
    <div>
       <div class="self_header" :class="hc ? 'self_header_bg_hc' : 'self_header_bg'">
           <div v-if="integrated == 1" class="attestation">
               <img class="user_header" :src="headUrl" alt="">
               <div class="attestation_user">
                   <div class="attestation_user_top">
                       <p class="username">{{this.realname}}</p>
                       <div class="attestation_user_top_icon">
                           <img src="../../../assets/images/attestation.png" alt="">
                           <p>已认证</p>
                       </div>
                   </div>
                   <div class="attestation_user_middle">
                       <p>证件类型：</p>
                       <p>身份证</p>
                   </div>
                   <div class="attestation_user_end">
                       <p>证件号码：</p>
                       <p>{{this.idcard}}</p>
                   </div>
               </div>
           </div>
           <div v-if="integrated == 2" class="noattestation">
               <img class="user_header" :src="headUrl" alt="">
               <div class="noattestation_right">
                   <p> {{this.realname}} </p>
                   <div @click="humanCheck()" class="noattestation_right_end">
                       <p>实名认证</p>
                       <img src="../../../assets/images/pass.png" alt="">
                   </div>
               </div>
           </div>
           <div v-if="integrated == 0" class="userlogin">
               <img class="user_header" src="//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529165746.png" alt="">
               <p @click="handlegologin(1)">登录</p>
               <p>/</p>
               <p @click="handlegologin(3)">注册</p>
           </div>
       </div>
       <div style="border-bottom:8px solid #eeeeee;">
            <div v-for="(item, index) in papreList" @click="noplay(item.type)"  :key="index" class="self_main">
                <img class="gotoicon" :src="item.listicon" alt="">
                <p>{{item.listname}}</p>
                <img class="gobackicon" src="../../../assets/images/goto.png" alt="">
            </div>
       </div>
       <div v-if="!hc" style="border-bottom:8px solid #eeeeee;">
            <div v-for="(item2, index2) in papreList2" @click="noplay(item2.type)"  :key="'a'+index2" class="self_main">
                <img class="gotoicon" :src="item2.listicon" alt="">
                <p>{{item2.listname}}</p>
                <img class="gobackicon" src="../../../assets/images/goto.png" alt="">
            </div>
       </div>
       <div v-show="integrated != 0" @click="noplay(6)" class="logout">
           <p>退出登录</p>
       </div>
       <div class="block" style="height: 0.5rem;">
      </div>
    </div>
</template>
<script>
import { mapActions, mapState } from 'vuex'
import { MessageBox } from 'mint-ui';
import selfdesc from '../../../assets/images/selfdesc.png'
import myorder from '../../../assets/images/myorder.png'
import mychange from '../../../assets/images/mychange.png'
import onlinetalk from '../../../assets/images/onlinetalk.png'
import aboutus from '../../../assets/images/aboutus.png'
import close from '../../../assets/images/logout.png'
import { getToken } from '@/libs/util'
import { getVerifyResult } from "@/api/getClass"
export default {
    data(){
        return{
             headUrl:"",
             realname:"",
             integrated:0,
             idcard:"",
             papreList:[
                 {
                     listname:"个人信息",
                     listroute:"selfdesc",
                     listicon:selfdesc,
                     type:1
                 },
                 {
                     listname:"我的订单",
                     listroute:"myorder",
                     listicon:myorder,
                     type:2
                 },
                 {
                     listname:"我的兑换",
                     listroute:"mychange",
                     listicon:mychange,
                     type:3
                 }
             ],
             papreList2:[
                  {
                     listname:"在线咨询",
                     listroute:"onlinetalk",
                     listicon:onlinetalk,
                     type:4
                 },
                 {
                     listname:"关于我们",
                     listroute:"aboutus",
                     listicon:aboutus,
                     type:5
                 },
             ],
             token:""
        }
    },
    methods:{
        ...mapActions([ 'getUserInfo','handleLogOut' ]),
        getDetial(){
            getVerifyResult().then(res => {
                if (res.res_code == 1) {
                    // alert("认证成功！")
                    console.log("认证成功！");
                }
                this.getUserInfo().then(res => {
                    if (res) {
                        this.headUrl = res.head_img_url
                        this.integrated = res.certify_state ? 1 : 2
                        this.realname = res.realname 
                        let add = ""
                        if (res.id_card_number) {
                            add += res.id_card_number.substr(0,1)
                            add += "****************"
                            add += res.id_card_number.substr(res.id_card_number.length-1,1)
                        }
                        this.idcard = add
                    }else{
                        this.integrated = 0
                    }
                })
            })
        },
        handlegologin(pary){
            this.$router.push({
                path:"/login",
                query: {
                    type: pary
                }
            })
        },
        humanCheck(){
            this.$router.push({
                path:'/checkMyself'
            })
        },
        noplay(type){
            if (getToken()) {
                switch (type) {
                    case 6:
                        this.handleLogOut().then(res => {
                            window.location.reload()
                        })
                    break;
                    case 2:
                        this.$router.push({
                            path:"/my-orders"
                        })
                    break;
                    case 1:
                        this.$router.push({
                            path:"/personal-info"
                        })
                    break;
                    case 4:
                        window.open('https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251')
                    break;
                    case 5:
                        this.$router.push({
                            path:"/aboutUs"
                        })
                    break;
                    case 3:
                        this.$router.push({
                            path:"/redemption-code"
                        })
                    break;
                    default:
                        alert("该功能暂未开放！")
                    break;
                }
            }else{
                switch (type) {
                    case 4:
                        window.open('https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251')
                    break;
                    case 5:
                        this.$router.push({
                            path:"/aboutUs"
                        })
                    break;
                    default:
                        if(type == 1 || type == 2 || type == 3){
                            MessageBox({
                                title: '提示',
                                message: '请先登录/注册 !',
                                confirmButtonText: '确定',
                                cancelButtonText: '取消',
                                showCancelButton: true,
                                cancelButtonClass: 'login-btn1',
                                confirmButtonClass: 'login-btn2'
                            }).then(action => {
                               if(action == 'confirm') this.$router.push({ path:"/login" })
                            });
                        }else this.$router.push({ path:"/login" })
                    break;
                }
            }
        }
    },
    mounted(){
        // if (this.$route.query.checkuser == 1) {
        //     this.$router.push({
        //         path:'/myself',
        //         query:{
        //             checkuser:2
        //         }
        //     })
        //     window.location.reload()
        // }else{
        //     this.getDetial() 
        //     this.token = getToken()
        // }
        this.getDetial() 
        this.token = getToken()
    },
    // created(){
    //     if (this.$route.query.checkuser == 1) {
    //         this.$router.push({
    //             path:'/myself',
    //             query:{
    //                 checkuser:2
    //             }
    //         })
    //         window.location.reload()
    //     }else{
    //         this.getDetial() 
    //         this.token = getToken()
    //     }
    // },
    computed:{
        ...mapState({ user_info: state => state.user }),
        hc(){
            return IsHc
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
    .self_header_bg{
        background: url("../../../assets/images/selfback.png") no-repeat;
        background-size: 100%;
    }
    .self_header_bg_hc{
        background: url("../../../assets/hc/selfback.png") no-repeat;
        background-size: 100%;
    }
    .self_header{
        width: 100%;
        height: 1.6rem;
        background-position-y: -0.52rem;
        display: flex;
        align-items: center;
        .attestation{
            display: flex;
            margin-left: 0.16rem;
            align-items: center;
        }
        .user_header{
            width: 0.54rem;
            height: 0.54rem;
            border-radius: 50%;
            margin-right: 0.12rem;
        }
        .attestation_user{
            .attestation_user_top{
                display: flex;
                align-items: center;
                .username{
                    font-family: PingFangSC-Medium;
                    font-size: 0.16rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                }
                .attestation_user_top_icon{
                    display: flex;
                    width: 0.6rem;
                    height: 0.18rem;
                    background: #0286FE;
                    border-radius: 11px;
                    border-radius: 11px;
                    font-family: PingFangSC-Regular;
                    font-size: 0.1rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    line-height: 0.14rem;
                    margin-left: 0.1rem;
                    align-items: center;
                    img{
                        width: 0.12rem;
                        height: 0.14rem;
                        margin-right: 0.03rem;
                        margin-left: 0.03rem;
                    }
                }
            }
            .attestation_user_middle{
                display: flex;
                padding-top: 0.05rem;
                padding-bottom: 0.05rem;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.12rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                }
            }
            .attestation_user_end{
                display: flex;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.12rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                }
            }
        }
        .noattestation{
            display: flex;
            margin-left: 0.16rem;
            .noattestation_right{
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 0.16rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                }
                .noattestation_right_end{
                    width: 0.76rem;
                    height: 0.21rem;
                    display: flex;
                    align-items: center;
                    background: #0286FE;
                    border: 0 solid #007BEB;
                    border-radius: 10.5px;
                    border-radius: 10.5px;
                    margin-top: 0.1rem;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.12rem;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        margin-right: 0.05rem;
                        margin-left: 0.1rem;
                    }
                    img{
                        width: 0.03rem;
                        height: 0.05rem;
                    }
                }
            }
        }
        .userlogin{
            display: flex;
            align-items: center;
            margin-left: 0.16rem;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.2rem;
                color: #FFFFFF;
                letter-spacing: 0;
            }
        }
    }
    .self_main{
        display: flex;
        align-items: center;
        margin-left: 0.16rem;
        margin-right: 0.16rem;
        padding-top: 0.17rem;
        padding-bottom: 0.17rem;
        border-bottom: 1px solid #eeeeee;
        .gotoicon{
            width: 0.26rem;
            height: 0.26rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #474C63;
            letter-spacing: 0;
            margin-left: 0.1rem;
        }
        .gobackicon{
            height: 0.1rem;
            width: 0.058rem;
            margin-left: auto;
        }
    }
    .logout{
        display: flex;
        align-items: center;
        margin-left: 0.16rem;
        margin-right: 0.16rem;
        padding-top: 0.17rem;
        padding-bottom: 0.17rem;
        p{
            display: block;
            margin: 0 auto;
            color: #F54802;
            font-size: 0.16rem;
        }
    }
</style>
