<template>
  <div>
    <video controlsList="nodownload" controls x5-video-player-type="h5" :poster="videoPoster" class="desc_top_video" v-if="headerVideo != ''" :src="headerVideo" muted webkit-playsinline playsinline></video>
    <img v-else-if="projectimg.length == 1" class="desc_top_img" :src="projectimg[0]" alt>
    <div class="desc_top_swiper"  v-else>
        <swiper style="height:2.11rem" class="swiper3" :options="swiperOption" ref="mySwiper">
            <swiper-slide v-for="(item7, index7) in projectimg" :key="index7" ><img :src="item7"></swiper-slide>
        </swiper>
        <div class="swiper-pagination" slot="pagination"></div>
    </div>
    <div class="desc_top">
      <div class="desc_top_title">
        <p class="miantitle">{{classList.title}}</p>
     </div>
      <div class="desc_top_text">
        <p>{{classList.short_description}}</p>
      </div>
    </div>
    <div v-show="collectiondata" class="collection_class">
      <div class="collection_class_top">
        <p class="collection_class_top_title">合集含{{collectiondata.length}}门课程</p>
     </div>
      <div class="collection_swiper">
        <swiper style="height:0.82rem;width:100%" :options="swiperOption2" >
            <swiper-slide v-for="(item10, index10) in collectiondata" :key="index10" >
             <div @click="showCollection(item10.id)" :class="item10.id == collectionId ? 'collection_swiper_main collection_active' : 'collection_swiper_main'">
                <p>{{item10.title}}</p>
              </div>
            </swiper-slide>
            <swiper-slide></swiper-slide>
        </swiper>
      </div>
    </div>
    <div class="desc_top_main">
     <div class="desc_top_main_tab">
        <swiper style="height:0.2rem;" id="swipers" class="swiper3" :options="tabOption" ref="mySwipers">
            <swiper-slide  v-for="(item7, index7) in tabdata" :class="setClass(item7)" :key="index7" >
              <p @click="changeTab(item7.type)" :class="setClass(item7)">{{item7.name}}</p>
            </swiper-slide>
        </swiper>
      </div>
      <div v-show="isActive == 2">
        <div v-if="classList.curriculum_onlines">
          <div
            v-for="(item, index) in classList.curriculum_onlines"
            :key="index"
            class="desc_online_class"
          >
            <div @click="goSeeDetial(item.id)" class="desc_online_top">
              <img :src="item.img_url" alt>
              <div class="desc_online_top_end">
                <div class="teacherandclass">
                  <p>{{item.department_name}}<span v-show="item.department_name != null && item.grade_name != null">｜</span>{{item.grade_name}}</p>
                </div>
                <div class="teachername">
                  <p>讲师：{{item.teacher_name}}</p>
                </div>
              </div>
            </div>
            <div class="desc_online_end">
              <p class="desc_online_title">{{item.curriculum_online_title}}</p>
              <p class="desc_online_text">{{item.description}}</p>
            </div>
          </div>
        </div>
        <div v-else class="nohouner">
          <img src="../../../assets/images/nohouner.png" alt>
          <p>暂无线上培训</p>
        </div>
      </div>
     <div v-show="isActive == 1" class="discripetion">
        <div v-html="classList.description"></div>
      </div>
      <div v-show="isActive == 4" class="offline">
        <div v-if="offlinedata">
          <div v-for="(item2, index2) in offlinedata" :key="index2" class="offline_main">
            <p class="title">{{item2.title}}</p>
            <p class="desc">{{item2.description}}</p>
            <div
              v-for="(item3, index3) in item2.temp_curriculums"
              :key="index3"
              class="offline_desc"
            >
              <div>
                  <div class="offline_desc_top">
                  <div v-if="item3.type == 2" class="end">
                    <p class="end_top">实践</p>
                  </div>
                  <div v-else class="end">
                    <p class="end_top">讲座</p>
                  </div>
                  <p class="title_top">{{item3.name}}</p>
                </div>
                <div class="offline_desc_middle">
                  <img src="../../../assets/images/address.png" alt>
                  <p>{{item3.class_address}}</p>
                </div>
              </div>
              <div class="offline_desc_end">
                <img :src="item3.img_url" alt>
               <p class="name">{{item3.teacher_name}}</p>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="nohouner">
          <img src="../../../assets/images/nohouner.png" alt>
          <p>暂无线下课程</p>
        </div>
      </div>
      <div v-show="isActive == 5" class="houner">
        <div v-if="hounerdata" class="ishouner">
          <div v-for="(item4, index4) in hounerdata" :key="index4" class="ishouner_main">
            <div class="houner_for" style="position: relative;">
              <swiper style="height:2.11rem;width:3.43rem;" class="swiper3" :options="swiperOption3" ref="mySwiper">
                <swiper-slide v-for="(item9, index9) in item4.img_url" :key="index9" >
                  <img class="houner_mian_page" :src="item9" alt>
                </swiper-slide>
              </swiper>
              <div class="swiper-button-prev left swiper-button-black"></div>
              <div class="swiper-button-next right swiper-button-black"></div>
            </div>
            <p class="title">{{item4.name}}</p>
            <p class="desc">{{item4.detail}}</p>
          </div>
        </div>
        <div v-else class="nohouner">
          <img src="../../../assets/images/nohouner.png" alt>
          <p>暂无荣誉证书</p>
        </div>
      </div>
      <div v-show="isActive == 3" class="live">
        <div v-if="livedata.length != 0" class="live_main">
          <div v-for="(item, index) in livedata" :key="index"  class="desc_online_class">
            <div @click="goSeeLive(item.live_id)" class="desc_online_top">
              <img :src="item.img_url" alt>
              <div v-show="item.next_live_time" class="live_option">
                <img src="../../../assets/images/liveicon.png" alt="">
                <p>{{item.next_live_time}}</p>
              </div>
            </div>
            <div class="desc_online_end">
              <p class="desc_online_title">{{item.title}}</p>
              <p class="desc_online_text">{{item.short_description}}</p>
            </div>
          </div>
        </div>
        <div v-else class="nohouner">
          <img src="../../../assets/images/nohouner.png" alt>
          <p>暂无在线直播课</p>
        </div>
      </div>
      <div v-show="isActive == 6" >
        <div class="hospital">
         <div class="hospital_top">
            <img :src="hospitaldata.img_url" alt>
            <p>{{hospitaldata.title}}</p>
          </div>
          <div
            id="hide"
            :class="{'hospital_top_desc2': seemore == false,'hospital_top_desc': seemore == true}"
          >
            <p>{{hospitaldata.description}}</p>
          </div>
          <div v-if="seemore == true" @click="seeMore" class="see_more">
            <img src="../../../assets/images/seemore.png" alt>
            <p>显示全部</p>
          </div>
        </div>
      </div>
    </div>
    <div class="block"></div>
    <div v-if="this.$route.query.collection_id" class="desc_end">
      <div v-if="!hc" @click="jumpKF" class="onlinetalk">
        <img src="../../../assets/images/consult.png" alt>
        <p>咨询</p>
      </div>
      <div class="option-infos" @click="goOption" v-if="buycollection == false && !hc">
        <img class="option-help"  src="../../../assets/images/help.png"/>
        <p>操作说明</p>
      </div>
      <div v-if="buycollection == false" @click="gopay()" :class="hc ? 'hc-gotobuy' : ''" class="gotobuy">
        <p>立即报名</p>
      </div>
      <div v-if="buycollection" style="background: #dddddd;" class="gotobuy purchaseds">
        <p>已购买</p>
      </div>
    </div>
    <div v-else class="desc_end">
      <div v-if="!hc" @click="jumpKF" class="onlinetalk">
        <img src="../../../assets/images/consult.png" alt>
        <p>咨询</p>
      </div>
      <div class="option-infos" @click="goOption" v-if="paystate == 0 && !hc">
        <img class="option-help" src="../../../assets/images/help.png"/>
        <p>操作说明</p>
      </div>
      <div v-if="paystate == 0" @click="gopay()" :class="hc ? 'hc-gotobuy' : ''" class="gotobuy">
        <p>立即报名</p>
      </div>
      <div v-if="paystate == 1" style="background: #dddddd;" class="gotobuy purchaseds">
        <p>已购买</p>
      </div>
    </div>
    <modals
      :show="show"
      @closeModal="closeModal"
      @confirm="confirm"
      :imgUrl="imgUrl"
      message="您还未登录，请先进行账号登录！"
      btnText="立即登录"
    />
  </div>
</template>
<script>
import { getProductDetail } from "@/api/project";
import imgUrl from "@/assets/images/phone.png";
import modalsMixins from "_c/modalsMixins.js";
import Cookies from "js-cookie";
import "swiper/dist/css/swiper.css";
import { swiper, swiperSlide } from "vue-awesome-swiper";
export default {
  mixins: [modalsMixins],
  data() {
    return {
      livedata:[],
      classList: {},
      projectimg: [],
      imgUrl,
      hospitaldata: {},
      offlinedata: {},
      hounerdata: {},
      isActive: 1,
      seemore: true,
      paystate: null,
      headerVideo:"",
      videoPoster:"",
      collectionId:0,
      swiperOption: {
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
      swiperOption2:{
        slidesPerView : 3,
        spaceBetween: 140,
      },
      swiperOption3: {
        autoplay: {
          delay: 10000
        },
        loop: false,
        observer: true, //修改swiper自己或子元素时，自动初始化swiper
        observeParents: true, //修改swiper的父元素时，自动初始化swiper
        spaceBetween: 5,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      },
      tabOption:{
         slidesPerView : 'auto',
      },
      collectiondata:"",
      buycollection:false,
      tabdata: [],
      tabdata2:[
        {
          type:1,
          name:"课程介绍"
        },
        {
          type:2,
          name:"线上培训介绍"
        },
        {
          type:3,
          name:"在线直播"
        },
        {
          type:4,
          name:"线下培训"
        },
        {
          type:5,
          name:"荣誉证书"
        },
        {
          type:6,
          name:"机构介绍"
        },
      ]
    };
  },
  methods: {
    setClass(item7){
      const isActive = this.isActive
      if(item7.type == 2) return isActive == item7.type ? 'swiper-item-active2' : 'swiperdata-item2'
      else return isActive == item7.type ? 'swiper-item-active' : 'swiperdata'
    },
    goOption(){
      this.$router.push('Us?name=use')
    },
    getClassList(code) {
      getProductDetail(this.$route.query.id,this.$route.query.collection_id).then(res => {
        this.classList = res.data;
        this.headerVideo = res.data.video;
        this.projectimg = res.data.default;
        this.hospitaldata = res.data.organization;
        this.offlinedata = res.data.curriculum_offlines;
        this.hounerdata = res.data.honours;
        this.paystate = res.data.pay_state;
        this.videoPoster = res.data.video_img;
        this.livedata = res.data.lives;
        if (res.data.collection) {
          Cookies.set("collection",res.data.collection.detail.bought)
          this.collectiondata = res.data.collection.products;
          this.buycollection = res.data.collection.detail.bought;
        }
      });
    },
    jumpKF() {
      window.open(
        "https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251"
      );
    },
    goSeeLive(id){
      this.$router.push({
        path:"/liveClass",
        query:{
          live_id:id,
          collection_id:this.$route.query.collection_id,
          project_id:this.$route.query.id
        }
      })
    },
    confirm() {
      this.$router.push({ path: "/login" });
    },
    goSeeDetial(id) {
      if (this.$route.query.collection_id) {
        this.$router.push({
          path: "/onlineClassDetail",
          query: {
            projectid: this.$route.query.id,
            id: id,
            collection_id:this.$route.query.collection_id
          }
        });
      }else{
        this.$router.push({
          path: "/onlineClassDetail",
          query: {
            projectid: this.$route.query.id,
            id: id
          }
        });
      }
    },
    gopay() {
          if (this.$route.query.collection_id) {
            this.$router.push({
              path: "/pay",
              query: {
                collection_id: this.$route.query.collection_id
              }
            });
          }else{
            this.$router.push({
              path: "/pay",
              query: {
                projectid: this.$route.query.id
              }
            });
          }
    },
    changeTab(type) {
       this.swiper.slideTo(type - 1, 1000, false);//切换到第一个slide，速度为1秒
      this.isActive = type;
    },
    seeMore() {
      this.seemore = false;
    },
    backCollection(){
      this.$router.push({
        path:"/collection",
        query:{
          collection_id:this.$route.query.collection_id
        }
      })
    },
    showCollection(id){
      this.collectionId = id
      this.$router.push({
        path:"/onlineClassDesc",
        query:{
          id:id,
          collection_id:this.$route.query.collection_id
        }
      })
      this.getClassList();
      this.$forceUpdate();
    },
    setTabs(){
      PostData('product/getContainStates',{product_id: +this.$route.query.id}).then(res => {
        let showTabs = [1, 1, res.data.onlineFocus, res.data.offlineFocus, res.data.honour, IsHc ? 0 : 1], tabdata = []
        showTabs.forEach((t, i) => {
          if(t) tabdata.push(this.tabdata2[i])
        })
        this.tabdata = tabdata
      })
    }
  },
  mounted() {
    this.setTabs()
    this.getClassList();
    this.collectionId = this.$route.query.id
 },
  computed: {
    swiper() {
      return this.$refs.mySwipers.swiper
    },
    hc(){
      return IsHc
    }
  },
  components: {
    swiper,
    swiperSlide
  }
};
</script>
<style lang="less" scoped>
.hc-gotobuy{
  position: absolute;
  right: 0;
}
.purchaseds{
  position: absolute;
  right: 0.08rem;
}
.option-infos{
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  .option-help{
    width: .20rem;
    height: .20rem;
  }
}
.left{
  width:0.24rem;
  height:0.24rem;
  background-image:url(../../../assets/images/hounerleft.png);
  left: 0;
  background-size:auto;
}
.right{
  width:0.24rem;
  height:0.24rem;
  background-image:url(../../../assets/images/hounerright.png);
  right: 0;
  background-size:auto;
}
.block {
  height: 0.45rem;
}
.desc_top_img {
  width: 100%;
  height: 2.11rem;
}
.desc_top_swiper{
  position: relative;
  img{
    width: 100%;
    height: 2.11rem;
  }
}
.desc_top_video{
  width: 100%;
  height: 2.11rem;
  object-fit: fill;
}
.desc_top {
  margin-top: 0.15rem;
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  padding-bottom: 0.2rem;
  border-bottom: 8px solid #f0f0f7;
  .desc_top_title {
    .miantitle {
      font-family: PingFangSC-Medium;
      font-size: 0.16rem;
      color: #333333;
      letter-spacing: 0;
      margin-right: auto;
      margin-bottom: 0.1rem;
    }
    .descprice {
      font-family: PingFangSC-Medium;
      font-size: 0.18rem;
      color: #f54802;
      letter-spacing: 0;
    }
    .descoldprice {
      font-family: PingFangSC-Regular;
      font-size: 0.12rem;
      color: #999999;
      letter-spacing: 0;
      text-decoration: line-through;
      margin-left: 0.1rem;
    }
  }
  .desc_top_text {
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #4c4763;
      letter-spacing: 0;
      text-align: justify;
      line-height: 0.22rem;
    }
  }
}
.desc_end {
  display: flex;
  height: 0.5rem;
  width: 100%;
  background: #ffffff;
  position: fixed;
  bottom: 0;
  z-index: 9999;
  border-top: 1px solid #F0F0F7;
  .onlinetalk {
    display: flex;
    align-items: center;
    img {
      width: 0.25rem;
      height: 0.25rem;
      margin-left: 0.17rem;
      margin-right: 0.08rem;
    }
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.18rem;
      color: #212121;
      letter-spacing: 0;
    }
  }
  .gotobuy {
    width: 1.2rem;
    height: 0.4rem;
    background: #2187FF;
    border-radius: 22px;
    margin-top: 0.05rem;
    margin-right: 0.1rem;
    p {
      font-family: PingFangSC-Medium;
      font-size: 0.18rem;
      color: #ffffff;
      letter-spacing: 0;
      line-height: 0.4rem;
      text-align: center;
    }
  }
}
.desc_top_main {
  .desc_top_main_tab {
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding-top: 0.15rem;
    padding-bottom: 0.1rem;
    border-bottom: 1px solid #eeeeee;
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #848d98;
      letter-spacing: 0;
    }
    .active {
      font-family: PingFangSC-Medium;
      font-size: 0.18rem;
      color: #239eff;
      letter-spacing: 0;
      line-height: 0.2rem;
    }
    .swiper-item-active{
      .active;
      width: 1rem;
      text-align: center;
    }
    .swiperactive{
      width: 1.1rem;
    }
    .swiper-item-active2{
      .active;
      width: 1.1rem !important;
    }
    .swiperactive2{
      width: 1.1rem !important;
    }
    .swiperdata{
      width: 0.9rem;
      text-align: center;
    }
    .swiperdata-item2{
      width: 1.1rem;
      text-align: center;
    }
 }
  .desc_online_class {
    margin-top: 0.16rem;
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    padding-bottom: 0.19rem;
    .desc_online_top {
      position: relative;
      border-radius: 4px;
      img {
        width: 100%;
        height: 1.93rem;
        border-radius: 4px;
      }
      .desc_online_top_end {
        display: flex;
        position: absolute;
        bottom: 0;
        opacity: 0.7;
        background-image: linear-gradient(
          180deg,
          rgba(0, 0, 0, 0) 0%,
          rgba(0, 0, 0, 0.8) 100%
        );
        border-radius: 0 0 2px 2px;
        height: 0.4rem;
        width: 100%;
      }
      .teacherandclass {
        display: flex;
        position: absolute;
        bottom: 0;
        right: 0.1rem;
        margin-left: 0.1rem;
        margin-bottom: 0.1rem;
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #ffffff;
          letter-spacing: 0;
        }
      }
      .teachername {
        display: flex;
        position: absolute;
        bottom: 0;
        left: 0.1rem;
        margin-right: 0.1rem;
        margin-bottom: 0.1rem;
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #ffffff;
          letter-spacing: 0;
        }
      }
      .live_option{
        position: absolute;
        right: 0.1rem;
        bottom: 0.1rem;
        width: 1.38rem;
        height: 0.26rem;
        opacity: 0.8;
        background: #212121;
        border-radius: 17.5px;
        border-radius: 17.5px;
        align-items: center;
        display: flex;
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
    }
    .desc_online_end {
      .desc_online_title {
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        margin-top: 0.15rem;
        margin-bottom: 0.1rem;
      }
      .desc_online_text {
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #666666;
        letter-spacing: 1px;
        text-align: justify;
        line-height: 0.2rem;
      }
    }
  }
}
.hospital {
  margin-left: 0.16rem;
  margin-right: 0.16rem;
  margin-bottom: 0.15rem;
  .title {
    font-family: PingFangSC-Medium;
    font-size: 20px;
    color: #474c63;
    letter-spacing: 0;
    padding-top: 0.2rem;
  }
  .hospital_top {
    display: flex;
    align-items: center;
    margin-top: 0.2rem;
    margin-bottom: 0.2rem;
    img {
      width: 0.8rem;
      height: 0.8rem;
      margin-right: 0.1rem;
      border-radius: 50%;
    }
    p {
      padding: 0;
      font-family: PingFangSC-Medium;
      font-size: 0.2rem;
      color: #212121;
      letter-spacing: 0;
    }
  }
  .hospital_top_desc {
    font-family: PingFangSC-Regular;
    font-size: 15px;
    color: #474c63;
    letter-spacing: 0;
    text-align: justify;
    line-height: 22px;
    height: 1.23rem;
    overflow: hidden;
    background-image: linear-gradient(180deg, #ffffff 0%, #ffffff 100%);
  }
  .hospital_top_desc2 {
    font-family: PingFangSC-Regular;
    font-size: 15px;
    color: #474c63;
    letter-spacing: 0;
    text-align: justify;
    line-height: 22px;
  }
  .see_more {
    height: 0.72rem;
    img {
      height: 0.12rem;
      width: 0.13rem;
      display: block;
      margin: 0 auto;
      margin-top: 0.1rem;
    }
    p {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #239eff;
      letter-spacing: 0;
      text-align: center;
      margin-top: 0.1rem;
    }
  }
}
.discripetion {
  margin-left: 0.16rem;
  margin-right: 0.16rem;
  margin-top: 0.2rem;
}
.houner {
 .ishouner {
    .ishouner_main{
      margin-top: 0.16rem;
      .houner_for{
      }
    }
    img {
      max-height: 2.11rem;
      max-width: 3.43rem;
      margin: 0 auto;
      display: block;
    }
    .title {
      font-family: PingFangSC-Medium;
      font-size: 17px;
      color: #474c63;
      letter-spacing: 0;
      line-height: 24px;
      margin-bottom: 0.1rem;
        margin-left: 0.16rem;
  margin-right: 0.16rem;
      margin-top: 0.16rem;
    }
    .desc {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #474c63;
      letter-spacing: 0.88px;
      text-align: justify;
      line-height: 22px;
      margin-bottom: 0.305rem;
        margin-left: 0.16rem;
  margin-right: 0.16rem;
   }
  }
}
.offline {
  margin-left: 0.16rem;
  margin-right: 0.16rem;
  .offline_main {
    .title {
      font-family: PingFangSC-Medium;
      font-size: 0.2rem;
      color: #474c63;
      letter-spacing: 0;
      margin-top: 0.19rem;
      margin-bottom: 0.11rem;
    }
    .desc {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #474c63;
      letter-spacing: 0.88px;
      text-align: justify;
      line-height: 22px;
      padding-bottom: 0.2rem;
    }
    .offline_desc_top {
      display: flex;
      align-items: center;
      .title_top {
        font-family: PingFangSC-Regular;
        font-size: 0.18rem;
        color: #474c63;
        letter-spacing: 1px;
      }
      .end {
        background: #239eff;
        border-radius: 1px;
        border-radius: 1px;
        margin-right: 0.08rem;
        width: 0.3rem;
        height: 0.16rem;
        .end_top {
          font-family: PingFangSC-Regular;
          font-size: 11px;
          color: #ffffff;
          letter-spacing: 0.69px;
          text-align: center;
          line-height: 0.16rem;
        }
      }
    }
    .offline_desc_middle {
      display: flex;
      align-items: center;
      margin-top: 0.1rem;
      img {
        width: 0.1rem;
        height: 0.12rem;
        margin-right: 0.05rem;
      }
      p {
        font-family: PingFangSC-Regular;
        font-size: 13px;
        color: #848d98;
        letter-spacing: 0.81px;
      }
    }
    .offline_desc_end {
      margin-left: auto;
      text-align: center;
      img {
        width: 0.32rem;
        height: 0.32rem;
        border-radius: 50%;
      }
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #212121;
        letter-spacing: 0;
      }
    }
  }
}
.nohouner {
  img {
    width: 1.72rem;
    height: 1.1rem;
    display: block;
    margin: 0 auto;
    margin-top: 0.79rem;
  }
  p {
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #999999;
    letter-spacing: 0;
    text-align: center;
    padding-bottom: 0.755rem;
    margin-top: 0.1rem;
  }
}
.swiper3{
    width: 100%;
    height: 1.2rem;
}
.collection_class{
  border-bottom: 8px solid #f0f0f7;
  padding-bottom: 0.2rem;
  .collection_class_top{
    display: flex;
    align-items: center;
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    margin-top: 0.2rem;
    margin-bottom: 0.2rem;
    .collection_class_top_title{
      font-family: PingFangSC-Medium;
      font-size: 0.18rem;
      color: #212121;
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
    .collection_swiper_main{
      width: 1.5rem;
      height: 0.72rem;
      background: #F2F3F7;
      border-radius: 4px;
      p{
        font-family: PingFangSC-Regular;
        font-size: 0.15rem;
        letter-spacing: 0;
        text-align: justify;
        line-height: 0.24rem;
        padding-left: 0.1rem;
        padding-top: 0.12rem;
        padding-right: 0.1rem;
        color: #6F808A;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
    }
    .collection_active{
      border: 1px solid #2187FF !important;
      background: #FFFFFF !important;
      p{
        color: #2187FF !important;
      }
    }
  }
}
.offline_desc{
  display: flex;
  align-items: center;
  margin-top: 0.14rem;
  padding-bottom: 0.19rem;
  border-bottom: 1px solid #f0f0f7;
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
