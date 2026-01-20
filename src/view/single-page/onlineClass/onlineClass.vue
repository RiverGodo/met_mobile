<template>
  <div @touchmove="play()" class="onlineclass">
   <div class="class_main">
      <div v-show="tabselect == 1" class="class_main_online">
       <div style="position: relative;">
          <swiper class="swiper3" :options="swiperOption" ref="mySwiper">
            <swiper-slide v-for="(item, index) in swiperdata" :key="index">
              <img @click="openNew(item)" :src="item.img_url">
            </swiper-slide>
          </swiper>
          <div class="swiper-pagination" slot="pagination"></div>
        </div>
        <div class="class_main_desc">
          <p>全部课程</p>
          <div v-for="(onlineclass, index6) in mainsdata" :key="index6+'id'" @click="goCollecion(onlineclass.id,onlineclass.type)" class="onlineclass_mian">
             <div style="position:relative">
                <div v-show="onlineclass.type == 'collection'" class="collection_number">
                  <p class="number">{{onlineclass.product_num}}</p>
                </div>
                <div v-show="onlineclass.type == 'live' && onlineclass.next_live_time != null" class="live_number">
                    <img src="../../../assets/images/liveicon.png" alt="">
                    <p>{{onlineclass.next_live_time}}</p>
                </div>
                <div v-if="onlineclass.video_img">
                  <img :src="onlineclass.video_img" alt="">
                  <img class="play" src="../../../assets/images/playcenter.png" alt="">
                </div>
                <img v-else-if="onlineclass.img_url" :src="onlineclass.img_url" alt="">
                <img v-else-if="onlineclass.default.length == 1" :src="onlineclass.default[0]" alt="">
                <div v-else>
                  <swiper style="height:1.93rem" class="swiper3" :options="swiperOption" ref="mySwiper">
                      <swiper-slide v-for="(item7, index7) in onlineclass.default" :key="index7" ><img :src="item7"></swiper-slide>
                      <div class="swiper-pagination" slot="pagination"></div>
                  </swiper>
                </div>
             </div>
            <p class="onlineclass_mian_title"><span v-show="onlineclass.type == 'collection'" class="collection_ji">合集</span>{{onlineclass.title}}</p>
            <p class="onlineclass_mian_desc">{{onlineclass.short_description}}</p>
         </div>
       </div>
      </div>
   </div>
    <div class="block"></div>
  </div>
</template>
<script>
import "swiper/dist/css/swiper.css";
import { swiper, swiperSlide } from "vue-awesome-swiper";
import {
  getBannerListWeb,
  getProductList,
  getNewsListWeb
} from "@/api/project";
export default {
  data() {
    return {
      swiperdata: {},
      classdata: {},
      livedata:{},
      tabselect: 1,
      newslist: {},
      collectiondata:{},
      mainsdata:{},
      swiperOption: {
        autoplay: {
					delay: 3000
				},
        loop: true,
        observer:true,
        observeParents:true,
        spaceBetween: 5,
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
          bulletClass: 'my-bullet',
          bulletActiveClass: 'my-bullet-active'
        }
      },
      visible: true
    };
  },
  methods: {
    play(){
      let video = document.getElementsByTagName("video")
      for (let i = 0; i < video.length; i++) {
        video[i].play()
      }
    },
    goLiveClass(id){
      this.$router.push({
        path:"/liveSingleClass",
        query:{
          live_id:id
        }
      })
    },
    getdata() {
      getBannerListWeb(4).then(res => {
        this.swiperdata = res.data;
      });
      getProductList(1).then(res => {
        this.mainsdata = res.data
      });
      getNewsListWeb().then(res => {
        this.newslist = res.data.data;
      });
     if (this.$route.query.type == 2) {
        this.tabselect = 2;
      } else {
        this.tabselect = 1;
      }
    },
    gobuy(id) {
      this.$router.push({
        path: "/newsDesc",
        query: {
          news_id: id
        }
      });
    },
    goClass(id) {
      this.$router.push({
        path: "/onlineClassDesc",
        query: {
          id: id,
        }
      });
    },
    changetab(type) {
      this.tabselect = type;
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
    }
  },
  created() {
  },
  mounted() {
    this.getdata();
  },
  components: {
    swiper,
    swiperSlide
  }
};
</script>
<style lang="less" scoped>
.block {
  height: 0.8rem;
}
.class_top {
  display: flex;
  width: 100%;
  justify-content: space-around;
  height: 0.44rem;
  align-items: center;
  border-bottom: 1px solid #eeeeee;
  p {
    font-family: PingFangSC-Medium;
    font-size: 18px;
    color: #474c63;
    letter-spacing: 0;
    display: flex;
    margin: 0 auto;
  }
  .top_bottom {
    width: 0.23rem;
    height: 0.03rem;
    background-image: linear-gradient(180deg, #02aaff 0%, #0288fe 100%);
    border-radius: 1.5px 1.5px 0 0;
    border-radius: 1.5px 1.5px 0px 0px;
    margin: 0 auto;
    position: absolute;
    bottom: 0;
    left: 45%;
  }
  .class_left {
    width: 50%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-items: center;
  }
  .class_right {
    width: 50%;
    height: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-items: center;
  }
}
.class_main {
  .swiper-wrapper {
    overflow: auto;
    width: 100%;
    height: 1.2rem;
    margin-top: 0.15rem;
    margin-bottom: 0.15rem;
    border-radius: 11px;
    .swiper-slide {
      height: 100%;
    }
    img {
      width: 100%;
      height: 100%;
    }
  }
  .class_main_desc {
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    margin-top: 0.2rem;
    p {
      font-family: PingFangSC-Medium;
      font-size: 0.2rem;
      color: #474c63;
      letter-spacing: 0.56px;
      text-align: left;
    }
    .class_mian_type {
      display: flex;
      margin-top: 0.1rem;
      p {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #b4becb;
        letter-spacing: 0;
        margin-right: 0.2rem;
      }
    }
    .onlineclass_mian {
      padding-top: 0.12rem;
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
          font-size: 0.22rem;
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
      img {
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
      .onlineclass_mian_title {
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        padding-top: 0.2rem;
         overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .onlineclass_mian_desc {
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #666666;
        letter-spacing: 0;
        text-align: justify;
        padding-top: 0.1rem;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .onlineclass_mian_dsc {
        display: flex;
        align-items: center;
        margin-top: 0.19rem;
        .onlineclass_mian_price {
          font-family: PingFangSC-Medium;
          font-size: 0.18rem;
          color: #f54802;
          letter-spacing: 0;
        }
        .onlineclass_mian_price2 {
          font-family: PingFangSC-Medium;
          font-size: 18px;
          color: #5fb41b;
          letter-spacing: 0;
        }
        .onlineclass_mian_oldprice {
          font-family: PingFangSC-Regular;
          font-size: 0.12rem;
          color: #999999;
          letter-spacing: 0;
          margin-left: 0.1rem;
          text-decoration: line-through;
        }
        button {
          width: 0.98rem;
          height: 0.3rem;
          background: #239eff;
          border-radius: 15px;
          border-radius: 15px;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #ffffff;
          letter-spacing: 0;
          display: inline-block;
          margin-left: auto;
          text-align: center;
        }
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
  }
  .class_main_aboutus {
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    p {
      font-family: PingFangSC-Medium;
      font-size: 16px;
      color: #333333;
      letter-spacing: 0;
      text-align: justify;
    }
    .about_us {
      padding-top: 0.2rem;
    }
    .about_us_end {
      display: flex;
      margin-top: 0.1rem;
      padding-bottom: 0.2rem;
      border-bottom: 1px solid #eeeeee;
      p {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #666666;
        letter-spacing: 0;
        text-align: justify;
        line-height: 23px;
        margin-right: 0.1rem;
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      img {
        width: 1.3rem;
        min-width: 1.3rem;
        max-width: 1.3rem;
        height: 0.86rem;
        border-radius: 5px;
        margin-left: auto;
      }
    }
  }
}
.swiper3 {
  width: 100%;
  height: 1.6rem;
}
.indeximg{
        width: 100%;
        height: 1.6rem;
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
</style>
