<template>
    <div>
       <div v-if="swiperdata.length != 1">
            <swiper class="swiper3" :options="swiperOption" ref="mySwiper">
                <swiper-slide v-for="(item, index) in swiperdata" :key="index" ><img @click="openNew(item.redirect_url)" :src="item.img_url"></swiper-slide>
            </swiper>
        </div>
        <div v-else>
            <img class="indeximg" :src="swiperdata[0].img_url" alt="">
        </div>
       <div v-if="productdata.length" class="index_mian">
            <p>推荐课程</p>
            <div class="main_swiper">
                <div style="margin-bottom:0.3rem;" v-for="(item3, index3) in collection" :key="index3" >
                    <div style="position:relative;">
                        <div class="collection_number">
                            <p class="number">{{item3.product_num}}</p>
                            <p class="desc">课程</p>
                        </div>
                        <img  :src="item3.img_url">
                    </div>
                    <p class="onlineclass_mian_title"><span class="collection_ji">集</span>{{item3.title}}</p>
                    <p class="swiper_desc">{{item3.front_description}}</p>
                    <div class="swiper_botton">
                        <button @click="jumpKF" class="botton1">在线咨询</button>
                        <button @click="goCollecion(item3.id)" class="botton2">立即报名</button>
                    </div>
                </div>
            </div>
            <div class="main_swiper">
                <div style="margin-bottom:0.3rem" v-for="(item3, index3) in productdata" :key="index3" >
                    <img v-if="item3.video_img" :src="item3.video_img" alt="">
                    <img v-else-if="item3.default.length == 1" :src="item3.default[0]">
                    <div v-else>
                        <swiper style="height:1.93rem" class="swiper3" :options="swiperOption" ref="mySwiper">
                            <swiper-slide v-for="(item7, index7) in item3.default" :key="index7" ><img  :src="item7"></swiper-slide>
                        </swiper>
                    </div>
                    <p class="swiper_title">{{item3.title}}</p>
                    <p class="swiper_desc">{{item3.front_description}}</p>
                    <div class="swiper_botton">
                        <button @click="jumpKF" class="botton1">在线咨询</button>
                        <button @click="goClass(productdata[0].id)" class="botton2">立即报名</button>
                    </div>
                </div>
            </div>
        </div>
       <div class="training">
            <div class="training_top">
                <p class="training_top_title">培训特色</p>
                <p class="training_top_desc">Training Characteristics</p>
            </div>
            <div v-for="(item3, index3) in training" :key="index3" class="training_main">
                <img :src="item3.img" alt="">
                <div class="training_main_desc">
                    <p class="training_main_desc_top">{{item3.title}}</p>
                    <p class="training_main_desc_end">{{item3.desc}}</p>
                </div>
            </div>
        </div>
       <div class="news">
            <p>最新动态</p>
            <div v-for="(item5, index5) in newsdata.data" :key="index5" @click="goNews(item5.id)" v-show="index5 < 3" class="news_main">
                <p class="news_title">{{item5.title}}</p>
                <div class="news_desc">
                    <p>{{item5.description}}</p>
                    <img :src="item5.img_url" alt="">
                </div>
            </div>
            <p v-show="newsdata.count > 3" @click="seeMore(2)" class="seemore">查看更多 ></p>
        </div>
        <div class="block"></div>
    </div>
</template>
<script>
import 'swiper/dist/css/swiper.css'
import { swiper, swiperSlide } from 'vue-awesome-swiper'
import userHeaders from '../../../components/user-header.vue'
import { getBannerListWeb,getProductList,getNewsListWeb } from "@/api/project"
import online from "../../../assets/images/online.png"
import traning from "../../../assets/images/traning.png"
import high from "../../../assets/images/high.png"
import goods from "../../../assets/images/goods.png"
import exame from "../../../assets/images/exame.png"
import axios from "axios"
import { WXbuy,WXcode } from "../../../api/pay"
export default {
data(){
    return{
      headermsg:"首页",
      swiperdata:{},
      productdata:{},
      newsdata:{},
      collection:{},
      training:[
          {
          title:"线上线下结合",
          desc:"包括线上培训课程、名师讲解、线下实践教学、案例分析等",
          img:online
          },
          {
          title:"专业培训师资",
          desc:"经由国内外培训的知名全科师资团队，致力于打造专业化，规范化医学教育平台",
          img:traning
          },
          {
          title:"专业化培训教材",
          desc:"全国知名医院专家精心制作专业培训教材，助力全科医生规范化培训工作，全面提升全科医生的临床能力",
          img:high
          },
          {
          title:"严格质量控制",
          desc:"成立专业管理小组，严格线上教学管理机制，明确线下实践培训要求和结业考核综合成绩评定",
          img:goods
          },
          {
          title:"证书学分认证",
          desc:"学员考核通过后由国家相关单位颁发培训合格证书及省级继续教育学分",
          img:exame
          },
      ],
      swiperOption: {//swiper3
        autoplay: {
					delay: 3000
				},
        loop: true,
        observer:true,//修改swiper自己或子元素时，自动初始化swiper
        observeParents:true,//修改swiper的父元素时，自动初始化swiper
        spaceBetween: 5,
     }
    }
  },
  methods:{
        getData(){
            getBannerListWeb(3).then(res => {
                 this.swiperdata = res.data
             })
            getProductList(0).then(res => {
                this.productdata = res.data.products
                this.collection = res.data.collections
            })
            getNewsListWeb().then(res => {
               this.newsdata = res.data
            })
       },
        goClass(id){
            this.$router.push({
                path:'/onlineClassDesc',
                query:{
                    id:id
                }
            })
        },
        jumpKF(){
            window.open('https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251')
        },
        goNews(id){
            this.$router.push({
                path:'/newsDesc',
                query:{
                    news_id:id
                }
            })
        },
        seeMore(type){
            this.$router.push({
                path:'/classRoom',
                query:{
                    type:type
                }
            })
        },
        openNew(url){
            window.open(url)
        },
        goCollecion(id) {
            this.$router.push({
                path:"/collection",
                query:{
                collection_id:id
                }
            })
    }
  },
  created(){
  },
  mounted(){
      this.getData()
 },
  components:{
    userHeaders,
    swiper,
    swiperSlide
  },
}
</script>
<style lang="less" scoped>
    .block {
    height: 0.8rem;
    }
    .serach{
        width: 3.43rem;
        height: 0.33rem;
        padding-top: 0.15rem;
        margin:  0 auto;
        margin-bottom: 0.15rem;
        input{
            width: 90%;
            height: 100%;
            border-radius: 3px;
            border-radius: 3px;
            border: 1px solid #ffffff;
            opacity: 0.9;
            font-family: PingFangSC-Regular;
            font-size: 0.13rem;
            color: #AEAFAE;
            letter-spacing: 0;
            background:  url(../../../assets/images/serach.png) no-repeat #F5F5F5;
            background-size: 0.15rem;
            padding-left: 0.33rem;
            background-position-x: 0.1rem;
            background-position-y: 0.1rem;
        }
    }
    .swiper-wrapper{
            overflow: auto;
            width: 100%;
            height: 1.2rem;
            margin: 0 auto;
            margin-top: 0.15rem;
            margin-bottom: 0.15rem;
            overflow-y: hidden;
            .swiper-slide{
                height: 100%;
            }
            img{
                width: 100%;
                height: 100%;
            }
        }
    .swiper-wrapper::-webkit-scrollbar {display:none}
    .index_mian{
        padding-left: 0.16rem;
        padding-right: 0.16rem;
        padding-bottom: 0.2rem;
        border-bottom: 8px solid #f0f0f7;
        p{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #474C63;
            letter-spacing: 0.56px;
            margin-top: 0.2rem;
            margin-bottom: 0.15rem;
        }
        .main_swiper{
            width: 3.43rem;
            p{
                margin: 0;
            }
            img{
                height: 1.93rem;
                width: 100%;
                border-radius: 5px;
            }
            video{
                height: 1.93rem;
                width: 100%;
                object-fit:fill;
                border-radius: 5px;
            }
            .swiper_title{
                font-family: PingFangSC-Medium;
                font-size: 0.16rem;
                color: #333333;
                letter-spacing: 0;
                padding-top: 0.15rem;
                padding-bottom: 0.1rem;
            }
            .swiper_desc{
                font-family: PingFangSC-Regular;
                font-size: 0.14rem;
                color: #666666;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.22rem;
            }
        }
        .swiper_botton{
            margin-top: 0.19rem;
            button{
                width: 1.64rem;
                height: 0.4rem;
                border: 1px solid #239EFF;
                border-radius: 20px;
                border-radius: 20px;
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                letter-spacing: 0;
                text-align: center;
            }
            .botton1{
                background: #ffffff;
                color: #239EFF;
                margin-right: 0.07rem;
            }
            .botton2{
                background: #239eff;
                color: #ffffff;
                margin-left: 0.07rem;
            }
        }
    }
    .all_class{
        padding-left: 0.16rem;
        padding-right: 0.16rem;
        padding-bottom: 0.2rem;
        border-bottom: 8px solid #f0f0f7;
        p{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #474C63;
            letter-spacing: 0.56px;
            padding-top: 0.2rem;
        }
        .all_class_desc{
            .all_class_for{
                display: flex;
                padding-bottom: 0.15rem;
                padding-top: 0.15rem;
                border-bottom: 1px solid #eeeeee;
                img{
                    width: 1.28rem;
                    min-width: 1.28rem;
                    height: 0.72rem;
                    margin-right: 0.1rem;
                    border-radius: 5px;
                }
                .all_class_main{
                    position: relative;
                    width: 100%;
                    p{
                        padding: 0;
                        font-family: PingFangSC-Medium;
                        font-size: 0.14rem;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: justify;
                    }
                    .all_class_bottom{
                        width: 100%;
                        display: flex;
                        align-items: center;
                        align-self: flex-end;
                        position: absolute;
                        bottom: 0;
                        .all_class_price{
                            font-family: PingFangSC-Regular;
                            font-size: 0.14rem;
                            color: #F54802;
                            letter-spacing: 0;
                            margin-right: 0.05rem;
                        }
                        .all_class_oldprice{
                            font-family: PingFangSC-Regular;
                            font-size: 0.1rem;
                            color: #8A8A8A;
                            letter-spacing: 0;
                            text-decoration: line-through;
                        }
                        button{
                            display: block;
                            margin-left: auto;
                            width: 0.72rem;
                            min-width: 0.72rem;
                            height: 0.23rem;
                            background: #239EFF;
                            border-radius: 11.5px;
                            border-radius: 11.5px;
                            font-family: PingFangSC-Regular;
                            font-size: 0.12rem;
                            color: #FFFFFF;
                            letter-spacing: 0;
                        }
                    }
                }
            }
        }
    }
    .training{
        border-bottom: 8px solid #f0f0f7;
        padding-bottom: 0.2rem;
    }
    .training_top{
        background: url("../../../assets/images/indexback.png") no-repeat;
        background-size: 100%;
        height: 1.21rem;
        margin-bottom: 0.15rem;
        .training_top_title{
            font-family: PingFangSC-Regular;
            font-size: 0.25rem;
            color: #FFFFFF;
            letter-spacing: 0;
            text-align: center;
            padding-top: 0.248rem;
        }
        .training_top_desc{
            opacity: 0.7;
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #FFFFFF;
            letter-spacing: 0.62px;
            text-align: center;
        }
    }
    .training_main{
        display: flex;
        width: 3.43rem;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
        margin-bottom: 0.1rem;
        background: #F8FCFF;
        border-radius: 10px;
        border-radius: 10px;
        img{
            width: 0.59rem;
            min-width: 0.59rem;
            height: 0.54rem;
            margin-right: 0.1rem;
            margin-left: 0.18rem;
        }
        .training_main_desc{
            margin-right: 0.3rem;
            .training_main_desc_top{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #333333;
                letter-spacing: 0;
                margin-bottom: 0.05rem;
                margin-top: 0.15rem;
            }
            .training_main_desc_end{
                font-family: PingFangSC-Regular;
                font-size: 0.12rem;
                color: #666666;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.18rem;
                margin-bottom: 0.15rem;
            }
        }
    }
    .open{
        padding-left: 0.16rem;
        padding-bottom: 0.2rem;
        border-bottom: 8px solid #f0f0f7;
        p{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #474C63;
            letter-spacing: 0.56px;
            padding-top: 0.2rem;
        }
        .open_class{
            width: 100%;
            p{
                padding: 0; 
                font-family: PingFangSC-Medium;
                font-size: 0.14rem;
                color: #333333;
                letter-spacing: 0;
            }
        }
    }
    .news{
        padding-left: 0.16rem;
        padding-right: 0.16rem;
        p{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #474C63;
            letter-spacing: 0.56px;
            padding-top: 0.2rem;
        }
        .news_main{
            border-bottom: 1px solid #eeeeee;
            padding-bottom: 0.2rem;
            padding-top: 0.2rem;
            .news_title{
                font-family: PingFangSC-Medium;
                font-size: 0.16rem;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
                padding: 0;
                margin-bottom: 0.1rem;
            }
            .news_desc{
                display: flex;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.14rem;
                    color: #666666;
                    letter-spacing: 0;
                    text-align: justify;
                    line-height: 0.22rem;
                    margin-right: 0.1rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 4;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    padding: 0;
                }
                img{
                    width: 1.3rem;
                    min-width: 1.3rem;
                    height: 0.86rem;
                    border-radius: 5px;
                    margin-left: 0.1rem;
                    display: block;
                    margin-left: auto;
                }
            }
        }
    }
    .seemore{
        font-family: PingFangSC-Regular;
        font-size: 0.14rem !important;
        color: #239EFF !important;
        letter-spacing: 0;
        text-align: center;
    }
    .class_swiper{
        height: 1.89rem;
        width: 100%;
        img{
            width: 2.8rem;
            height: 1.436rem;
            border-radius: 11px 11px 0 0;
        }
        .slide2{
            width: auto;
            margin-right: 0.1rem;
            p{
                font-family: PingFangSC-Medium;
                font-size: 0.14rem;
                color: #333333;
                letter-spacing: 0;
                padding: 0;
                margin-left: 0.15rem;
                padding-top: 0.12rem;
            }
            .slide2_end{
                background: #FFFFFF;
                border-radius: 0 0 5px 5px;
                border-radius: 0px 0px 5px 5px;
                height: 0.45rem;
            }
        }
    }
    .swiper3{
        width: 100%;
        height: 1.2rem;
    }
    .indeximg{
        width: 100%;
        height: 1.2rem;
    }
    .onlineclass_mian_title {
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        padding-top: 0.15rem;
        padding-bottom: 0.1rem;
        display: flex;
        align-items: center;
        .collection_ji{
        display: inline-block;
        width: 0.18rem;
        height: 0.18rem;
        background: #F54802;
        border-radius: 2px;
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #FFFFFF;
        letter-spacing: 1px;
        text-align: center;
        margin-right: 0.11rem;
      }
      }
      .collection_number{
        width: 0.4rem;
        height: 0.4rem;
        background: rgba(0, 0, 0, 0.75);
        border-radius: 4px;
        text-align: center;
        position: absolute;
        left: 0.08rem;
        bottom: 0.12rem;
       .number{
          font-family: PingFangSC-Regular;
          font-size: 0.22rem;
          color: #FFFFFF;
          letter-spacing: 0;
          text-align: center;
          line-height: 0.16rem;
          padding-top: 0.06rem;
          padding-bottom: 0.03rem;
       }
       .desc{
          font-family: PingFangSC-Regular;
          font-size: 0.1rem;
          color: #FFFFFF;
          letter-spacing: 0.83px;
          line-height: 0.1rem;
          text-align: center;
       }
      }
</style>
