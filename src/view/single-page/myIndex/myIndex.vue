<template>
    <div>
       <img v-if="!swiperdata.data" src="" alt="">
        <div style="position: relative;" v-else>
            <img style="width:100%;height:1.6rem;" v-if="swiperdata.data.length == 1" :src="swiperdata.data[0].img_url" alt="">
            <swiper v-else class="swiper3" @slideChange="slideChange" :options="swiperOption" ref="mySwiper">
                <swiper-slide v-if="index<6" v-for="(item, index) in swiperdata.data" :key="index" ><img @click="openNew(item)" :src="item.img_url"></swiper-slide>
            </swiper>
            <div id="swiperItemHead" class="swiper-pagination" slot="pagination"></div>
       </div>
        <div class="index_mian">
            <div class="index_mian_top">
                <p class="top_left">推荐课程</p>
                <div @click="handleMoreClass()" class="top_right">
                    <p>更多</p>
                    <img src="../../../assets/images/goto.png" alt="">
                </div>
            </div>
            <div class="main_swiper">
                <div style="margin-bottom:0.3rem;" v-for="(item3, index3) in collections" :key="index3" @click="goCollecion(item3.pcl_id,item3.type)" >
                    <div style="position:relative;">
                        <div v-show="item3.type == 'collection'" class="collection_number">
                            <p class="number">{{item3.product_num}}</p>
                       </div>
                        <div v-show="item3.type == 'live' && item3.next_live_time != null" class="live_number">
                            <img src="../../../assets/images/liveicon.png" alt="">
                            <p>{{item3.next_live_time}}</p>
                        </div>
                       <img v-if="item3.default.length == 1" :src="item3.default[0]" alt="">
                        <div v-else>
                            <swiper style="height:1.93rem" class="swiper3" :options="swiperOption" ref="mySwiper">
                                <swiper-slide v-for="(item7, index7) in item3.default" :key="index7" ><img  :src="item7"></swiper-slide>
                            </swiper>
                            <div class="swiper-pagination" slot="pagination"></div>
                        </div>
                    </div>
                    <p class="onlineclass_mian_title"><span v-show="item3.type == 'collection'" class="collection_ji">合集</span>{{item3.title}}</p>
                    <p class="swiper_desc">{{item3.short_description}}</p>
               </div>
            </div>
       </div>
       <div class="training">
            <p>培训特色</p>
            <img src="../../../assets/images/training.png" alt="">
        </div>
        <div v-if="opendata&&opendata.data.length>0" class="collection_class">
            <div class="collection_class_top">
                <p class="collection_class_top_title">精品公开课</p>
            </div>
            <div class="collection_swiper">
                <swiper style="height:1.856rem;width:100%;" :options="swiperOption2" >
                    <swiper-slide v-for="(item10, index10) in opendata.data" :key="index10" >
                       <div class="open_name">
                            <p style="font-size: 0.16rem;">{{item10.title}}</p>
                      </div>
                        <video controlsList="nodownload" controls poster="https://sfile.9mededu.com/wenda/20200109164402.jpg" x5-video-player-fullscreen="true"   webkit-playsinline="true"  x-webkit-airplay="true" playsinline="true" x5-playsinline  class="home-video" :src="item10.video_url"></video>
                    </swiper-slide>
                    <swiper-slide></swiper-slide>
                </swiper>
            </div>
        </div>
       <div class="block"></div>
    </div>
</template>
<script>
import 'swiper/dist/css/swiper.css'
import { swiper, swiperSlide } from 'vue-awesome-swiper'
import userHeaders from '../../../components/user-header.vue'
import { getBannerListWeb,getProductList,getNewsListWeb,IndexfrontGetList } from "@/api/project"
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
      activeIndexs: 1,
      headermsg:"首页",
      swiperdata:{},
      productdata:{},
      livedata:{},
      newsdata:{},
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
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            bulletClass: 'my-bullet',
            bulletActiveClass: 'my-bullet-active'
        }
      },
      collections:{},
      swiperOption2:{
        slidesPerView : 2,
        spaceBetween: 340,
      },
      opendata:""
    }
  },
  methods:{
      slideChange(){
          if(this.swiperdata.data.length > 6) this.setNum()
      },
      setNum(){
        this.$nextTick(() => {
            const DOC = document.getElementById('swiperItemHead').childNodes
            let index = 0
            DOC.forEach((t, i) => {
                if(t.className == 'my-bullet my-bullet-active') index = i
            });
            this.activeIndexs = (index + 1)
        })
      },
        getData(){
            getBannerListWeb(3).then(res => {
                 this.swiperdata = res
                 this.$forceUpdate()
             })
            getProductList(0).then(res => {
                if(res.data&&res.data.length>0){
                    res.data.map(t => {
                        t.type = ['product', 'collection', 'live'][t.type - 1]
                        if(t.type == 'product'){
                            t.img_url = JSON.parse(t.new_img_url)
                            t.default = t.img_url.default
                            t.video = t.img_url.video
                        }else t.default = [t.new_img_url]
                    })
                }
                this.collections = res.data
            })
            getNewsListWeb().then(res => {
               this.newsdata = res.data
            })
            IndexfrontGetList().then(res => {
                this.opendata = res.data
            })
        },
        handleMoreClass(){
            this.$router.push({
                path:"/classRoom"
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
        goLiveClass(id){
            this.$router.push({
                path:"/liveSingleClass",
                query:{
                    live_id:id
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
        openNew(datas) {
      console.log(datas);
      switch (datas.target) {
        case 1:
          this.$router.push({
            path:"/liveSingleClass",
            query:{
              live_id:datas.related_id
            }
          })
          break;
        case 2:
          this.$router.push({
            path:"/onlineClassDesc",
            query:{
              id:datas.related_id
            }
          })
          break;
        case 3:
          this.$router.push({
            path:"/collection",
            query:{
              collection_id:datas.related_id
            }
          })
          break;
        case 4:
          this.$router.push({
            path:"/newsDesc",
            query:{
              news_id:datas.related_id
            }
          })
          break;
        case 5:
          switch (parseInt(datas.default_redirect_url)) {
            case 1:
              this.$router.push({
                path:"/classRoom"
              })
              break;
            case 2:
              this.$router.push({
                path:"/classRoom",
                query:{
                  name:'new'
                }
              })
              break;
            case 3:
              this.$router.push({
                path:"/Us",
                query:{
                  name:"aboutus"
                }
              })
              break;
            case 4:
              this.$router.push({
                path:"/Us",
                query:{
                  name:"jiuhua"
                }
              })
              break;
            case 5:
              this.$router.push({
                path:"/Us",
                query:{
                  name:"line"
                }
              })
              break;
            case 6:
              this.$router.push({
                path:"/Us",
                query:{
                  name:"list"
                }
              })
              break;
            case 7:
              this.$router.push({
                path:"/Us",
                query:{
                  name:"use"
                }
              })
          }
          break;
          case 6:
            const redirectUrl = datas.redirect_url
            const URL = (redirectUrl.includes('http://')||redirectUrl.includes('https://')) ? redirectUrl : 'http://' + redirectUrl
            window.open(URL)
            break;
      }
   },
        goCollecion(id,type) {
            if (type == "collection") {
        this.$router.push({
          path:"/collection",
          query:{
            collection_id:id
          }
        })
      }else if(type == "live"){
        this.$router.push({
          path:"/liveSingleClass",
          query:{
            live_id:id
          }
        })
      }else{
        this.$router.push({
          path: "/onlineClassDesc",
          query: {
            id: id,
          }
        });
      }
    },
    openTime(video){
      return  (video / 60).toFixed(2).replace(".", ":")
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
.home-video{
    width:3.3rem;
    height:100%;
    border-radius: 5px;
    background: #000;
}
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
        .index_mian_top{
            display: flex;
            align-items: center;
            margin-top: 0.2rem;
            margin-bottom: 0.15rem;
            .top_left{
               font-size: 0.22rem;
                color: #141111;
                letter-spacing: 0.56px;
            }
            .top_right{
                display: flex;
                align-items: center;
                margin-left: auto;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.15rem;
                    color: #6F808A;
                    letter-spacing: 0;
                }
                img{
                    width: 0.1rem;
                    height: 0.1rem;
                    margin-left: 0.05rem;
                }
            }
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
                font-size: 0.18rem;
                color: #212121;
                letter-spacing: 0;
                padding-top: 0.15rem;
                padding-bottom: 0.1rem;
            }
            .swiper_desc{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #6F808A;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.24rem;
                overflow: hidden;
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                padding-top: 0.1rem;
            }
            .live_number{
                display: flex;
                align-items: center;
                width: 1.38rem;
                height: 0.26rem;
                background: rgba(33, 33, 33, 0.8);
                border-radius: 17.5px;
                position: absolute;
                right: 0.1rem;
                bottom: 0.1rem;
                img{
                    width: 0.18rem;
                    height: 0.18rem;
                    margin-left: 0.15rem;
                    margin-right: 0.05rem;
                }
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 0.14rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                }
            }
            .play{
                width: 0.4rem;
                height: 0.4rem;
                position: absolute;
                bottom: 0.15rem;
                right: 0.1rem;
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
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.22rem;
            color: #141111;
            letter-spacing: 0;
            margin-left: 0.15rem;
            margin-top: 0.2rem;
            margin-bottom: 0.2rem;
        }
        img{
            width: 3.45rem;
            margin-left: 0.15rem;
            margin-right: 0.15rem;
        }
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
                    line-height: 0.23rem;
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
        height: 1.6rem;
    }
    .indeximg{
        width: 100%;
        height: 1.6rem;
    }
    .onlineclass_mian_title {
        font-family: PingFangSC-Medium;
        font-size: 0.18rem;
        color: #212121;
        letter-spacing: 0;
        padding-top: 0.15rem;
        display: flex;
        align-items: center;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        -webkit-box-align: inherit;
        .collection_ji{
            display: inline-block;
            width: 0.4rem;
            height: 0.22rem;
            background: #2187FF;
            border-radius: 11px;
            font-family: PingFangSC-Medium;
            font-size: 0.13rem;
            color: #FFFFFF;
            letter-spacing: 1px;
            text-align: center;
            margin-right: 0.11rem;
            line-height: 0.22rem;
        }
      }
      .collection_number{
        width: 0.4rem;
        height: 0.4rem;
        background: rgba(0, 0, 0, 0.75);
        border-radius: 4px;
        text-align: center;
        position: absolute;
        right: 0.1rem;
        bottom: 0.1rem;
       .number{
          font-family: PingFangSC-Regular;
          font-size: 0.24rem;
          color: #FFFFFF;
          letter-spacing: 0;
          text-align: center;
          line-height: 0.4rem;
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
      .collection_class{
  border-bottom: 8px solid #f0f0f7;
  padding-bottom: 0.4rem;
  .collection_class_top{
    display: flex;
    align-items: center;
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    margin-top: 0.2rem;
    margin-bottom: 0.2rem;
    .collection_class_top_title{
      font-family: PingFangSC-Medium;
      font-size: 0.2rem;
      color: #474C63;
      letter-spacing: 0;
    }
    .collection_class_top_desc{
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #239EFF;
      letter-spacing: 0;
      text-align: right;
      margin-left: auto;
    }
  }
  .collection_swiper{
    margin-left: 0.16rem;
    .open_name{
        position: absolute;
        width: 1.4rem;
        bottom: 0.2rem;
        left: 0.25rem;
        p{
            color: #ffffff;
        }
    }
  }
}
/deep/ .my-bullet
{
    border-radius: 0.02rem;
    width: 0.08rem;
    height: 0.04rem;
    margin: 0 0.025rem;
    display: inline-block;
    background: rgba(0,0,0,0.20);
}
/deep/ .my-bullet-active
{
    background: #ffffff;
    width: 0.18rem;
}
.swiper-pagination{
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    margin: 0 auto;
}
.swiper-pagination2{
    position: absolute;
    bottom: 0;
    right: 0;
    z-index: 1111;
    background: #fff;
    width: 0.5rem;
    height: 0.24rem;
    line-height: .24rem;
    text-align: center;
}
</style>
