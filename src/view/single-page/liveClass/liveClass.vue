<template>
    <div>
        <div class="live_header">
            <img class="live_img" :src="livedata.img_url" alt="">
            <p class="live_title">{{livedata.title}}</p>
            <p class="live_desc">{{livedata.short_description}}</p>
        </div>
        <div class="live_main">
            <p class="live_main_title">课程大纲</p>
            <div v-for="(item, index) in livedata.catalogs" :key="index" class="live_main_middle">
                <div class="live_middle_title">
                    <img v-if="item.state == 1" src="../../../assets/images/islive.png" alt="">
                    <img v-else-if="item.state == 3" src="../../../assets/images/relive.png" alt="">
                    <img v-else src="../../../assets/images/live.png" alt="">
                    <p v-if="item.state == 1" class="live_middle_type islive">直播中</p>
                    <p v-else-if="item.state == 3" class="live_middle_type relive">回放</p>
                    <p class="live_middle_name">{{item.title}}</p>
                </div>
                <p class="live_desc">{{item.short_description}}</p>
                <div class="live_middle_end">
                    <div class="live_end_left">
                        <img :src="item.teacher_img_url" alt="">
                        <p>{{item.teacher_name}}</p>
                    </div>
                    <div class="live_end_right">
                        <p class="live_end_time">{{item.start_time}}</p>
                        <span>|</span>
                        <p class="live_end_duration">{{item.duration}}分钟</p>
                    </div>
                </div>
            </div>
        </div>
        <div style="height:0.6rem" class="block">
       </div>
        <div v-if="this.$route.query.collection_id" class="live_buy">
            <img @click="jumpKF" src="../../../assets/images/consult.png" alt="">
            <p @click="jumpKF" class="live_consult">咨询</p>
            <div v-if="buycollection == 'true'"  class="live_isbuy_btn">
                <p>已购买</p>
            </div>
            <div v-else @click="gopay()" class="live_buy_btn">
                <p>立即报名</p>
            </div>
        </div>
        <div v-else class="live_buy">
            <img @click="jumpKF" src="../../../assets/images/consult.png" alt="">
            <p @click="jumpKF" class="live_consult">咨询</p>
            <div v-if="paystate == 0" @click="gopay()" class="live_buy_btn">
                <p>立即报名</p>
            </div>
            <div v-else class="live_isbuy_btn">
                <p>已购买</p>
            </div>
        </div>
    </div>
</template>
<script>
import { getLiveDetail } from "../../../api/getClass"
import { getProductDetail } from "../../../api/project";
import Cookies from "js-cookie";
    export default {
        data() {
            return {
                livedata:"",
                paystate: 0,
                buycollection:false
            }
        },
        methods:{
            getData(){
                getLiveDetail(this.$route.query.live_id).then(res => {
                    this.livedata = res.data.live_detail
                })
                getProductDetail(this.$route.query.project_id).then(res => {
                    this.paystate = res.data.pay_state;
                });
            },
            jumpKF() {
                window.open(
                    "https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251"
                );
            },
            gopay() {
                var ua = navigator.userAgent.toLowerCase(); //获取判断用的对象
                if (Cookies.get("token")) {
                    if (this.$route.query.collection_id) {
                        this.$router.push({
                        path: "/pay",
                        query: {
                            collection_id: this.$route.query.collection_id
                        }
                        });
                    } else {
                        this.$router.push({
                        path: "/pay",
                        query: {
                            projectid: this.$route.query.project_id
                        }
                        });
                    }
                } else {
                    this.show = true;
                }
            },
        },
        mounted(){
            this.getData()
        }
    }
</script>
<style lang="less" scoped>
    .live_header{
        border-bottom: 1px solid #f0f0f7;
        .live_img{
            width: 100%;
            height: 2.11rem; 
        }
        .live_title{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #212121;
            letter-spacing: 0;
            margin-top: 0.2rem;
            margin-bottom: 0.1rem;
            padding-left: 0.15rem;
            padding-right: 0.15rem;
        }
        .live_desc{
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #6F808A;
            letter-spacing: 0;
            line-height: 0.24rem;
            margin-bottom: 0.15rem;
            padding-left: 0.15rem;
            padding-right: 0.15rem;
        }
    }
    .live_main{
        margin-left: 0.15rem;
        margin-right: 0.15rem;
        .live_main_title{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #212121;
            letter-spacing: 0;
            margin-top: 0.14rem;
            margin-bottom: 0.2rem;
        }
        .live_main_middle{
            border-bottom: 1px solid #f0f0f7;
            padding-bottom: 0.2rem;
            margin-top: 0.2rem;
            .live_middle_title{
                display: flex;
                align-items: center;
                img{
                    width: 0.18rem;
                    height: 0.18rem;
                    margin-right: 0.08rem;
                }
            }
            .live_middle_type{
                margin-left: 0.08rem;
                margin-right: 0.08rem;
                font-size: 0.13rem;
            }
            .islive{
                background: #FEE4D9;
                border-radius: 9px;
                border-radius: 9px;
                color: #F54802;
                letter-spacing: 0;
                line-height: 0.12rem;
                width: 0.52rem;
                text-align: center;
            }
            .relive{
                background: #DDEDFF;
                border-radius: 9px;
                border-radius: 9px;
                color: #2187FF;
                letter-spacing: 0;
                line-height: 0.12rem;
                width: 0.36rem;
                text-align: center;
            }
            .live_middle_name{
                font-family: PingFangSC-Medium;
                font-size: 0.18rem;
                color: #212121;
                letter-spacing: 0;
                overflow:hidden;
                text-overflow:ellipsis;
                white-space:nowrap
            }
            .live_desc{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #6F808A;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.24rem;
                margin-left: 0.41rem;
                margin-top: 0.1rem;
                margin-bottom: 0.1rem;
            }
            .live_middle_end{
                display: flex;
                align-items: center;
                margin-left: 0.41rem;
                .live_end_left{
                    display: flex;
                    align-items: center;
                    margin-right: auto;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.13rem;
                        color: #212121;
                        letter-spacing: 0;
                    }
                    img{
                        width: 0.25rem;
                        height: 0.25rem;
                        border-radius: 50%;
                        margin-right: 0.1rem;
                    }
                }
                .live_end_right{
                    display: flex;
                    align-items: center;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.13rem;
                        color: #212121;
                        letter-spacing: 0;
                        text-align: right;
                    }
                    span{
                        font-family: PingFangSC-Regular;
                        font-size: 0.13rem;
                        color: #212121;
                        letter-spacing: 0;
                        text-align: right;
                        margin-right: 0.05rem;
                        margin-left: 0.05rem;
                    }
                    .live_end_time{
                   }
                }
            }
        }
    }
    .live_buy{
        width: 100%;
        height: 0.5rem;
        display: flex;
        align-items: center;
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: #ffffff;
        border-top: 1px solid #f0f0f7;
        img{
            width: 0.26rem;
            height: 0.26rem;
            margin-left: 0.2rem;
            margin-right: 0.05rem;
        }  
        .live_consult{
            font-family: PingFangSC-Regular;
            font-size: 0.18rem;
            color: #212121;
            letter-spacing: 0;
            margin-right: auto;
        }
        .live_buy_btn{
            width: 2rem;
            height: 0.4rem;
            margin-right: 0.1rem;
            background: #2187FF;
            border-radius: 20px;
            border-radius: 20px;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #FFFFFF;
                letter-spacing: 0;
                text-align: center;
                line-height: 0.4rem;
            }
        }
        .live_isbuy_btn{
            width: 2rem;
            height: 0.4rem;
            margin-right: 0.1rem;
            background: rgb(221, 221, 221);
            border-radius: 20px;
            border-radius: 20px;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #FFFFFF;
                letter-spacing: 0;
                text-align: center;
                line-height: 0.4rem;
            }
        }
    }
</style>