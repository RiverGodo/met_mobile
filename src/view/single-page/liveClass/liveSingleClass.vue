<template>
    <div>
        <div class="live_header">
            <img class="live_img" :src="livedata.img_url" alt="">
            <p class="live_title">{{livedata.title}}</p>
            <p class="live_desc">{{livedata.short_description}}</p>
        </div>
        <div class="live_main">
            <div  class="live_bar">
                <p v-for="(item2, index2) in livebardata" :key="index2" :class="{'liveactive': liveActive == item2.type}" @click="changeBar(item2.type)" class="live_main_title">{{item2.name}}</p>
            </div>
            <div v-show="liveActive == 1" v-for="(item, index) in livedata.catalogs" :key="index" class="live_main_middle">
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
            <div v-show="liveActive == 2" class="organ">
                <div class="organ_top">
                    <img :src="livedata.organization_img_url" alt="">
                    <p>{{livedata.organization_title}}</p>
                </div>
                <div class="organ_end">
                    <p>{{livedata.organization_description}}</p>
                </div>
            </div>
            <div class="discripetion" v-show="liveActive == 3">
                <div v-html="livedata.description"></div>
            </div>
        </div>
        <div style="height:0.6rem" class="block">
       </div>
        <div class="live_buy">
            <img @click="jumpKF" src="../../../assets/images/consult.png" alt="">
            <p @click="jumpKF" class="live_consult">咨询</p>
            <div @click="gopay()" v-if="livedata.bought == false" class="live_buy_btn">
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
    export default {
        data() {
            return {
                livedata:"",
                liveActive:1,
                livebardata:[
                    {
                        type:1,
                        name:"课程大纲"
                    },
                    {
                        type:2,
                        name:"机构介绍"
                    },
                    {
                        type:3,
                        name:"课程介绍"
                    }
                ]
            }
        },
        methods:{
            getData(){
                getLiveDetail(this.$route.query.live_id).then(res => {
                    this.livedata = res.data.live_detail
                })
            },
            changeBar(type){
                this.liveActive = type
            },
            jumpKF() {
                window.open(
                    "https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251"
                );
            },
            gopay() {
                var ua = navigator.userAgent.toLowerCase(); //获取判断用的对象
                    this.$router.push({
                        path: "/pay",
                        query: {
                        live_id: this.$route.query.live_id
                        }
                    });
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
    .live_bar{
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #f0f0f7;
        padding-left: 0.15rem;
        padding-right: 0.15rem;
        .live_main_title{
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #6F808A;
            letter-spacing: 0;
            padding-top: 0.14rem;
            padding-bottom: 0.14rem;
        }
        .liveactive{
            font-family: PingFangSC-Medium;
            font-size: 0.18rem;
            color: #2187FF;
            letter-spacing: 0;
        }
    }
    .live_main{
        .live_main_middle{
            border-bottom: 1px solid #f0f0f7;
            padding-bottom: 0.2rem;
            margin-top: 0.2rem;
            margin-left: 0.15rem;
            margin-right: 0.15rem;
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
    .organ{
        margin-left: 0.15rem;
        margin-right: 0.15rem;
        margin-top: 0.2rem;
        .organ_top{
            display: flex;
            align-items: center;
            img{
                width: 0.6rem;
                height: 0.6rem;
                border-radius: 50%;
                margin-right: 0.2rem;
            }
            p{
                font-family: PingFangSC-Medium;
                font-size: 0.2rem;
                color: #212121;
                letter-spacing: 0;
            }
        }
        .organ_end{
            margin-top: 0.2rem;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.16rem;
                color: #212121;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.27rem;
            }
        }
    }
    .discripetion{
        margin-top: 0.2rem;
        margin-left: 0.15rem;
        margin-right: 0.15rem;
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