<template>
  <div>
    <userHeaders ></userHeaders>
   <div v-if="isbuy">
     <div class="studyTab">
        <swiper v-if="selectdata.length>0" style="height:0.5rem;" id="swipers" class="swiper3" :options="tabOption" ref="mySwipers">
            <swiper-slide  v-for="(item, index) in selectdata"  :key="index" >
              <router-link :to="{name:item.type,query:{id:$route.query.id}}">
                <p :class="$route.name == item.type?'active':''">{{item.name}}</p>
              </router-link>
              <div v-show="$route.name == item.type" class="blue_end"></div>
            </swiper-slide>
        </swiper>
        </div>
     <router-view></router-view>
    </div>
    <div v-else class="nobuy">
      <img src="../../../assets/images/classnobuy.png" alt>
      <p>学到知羞处，方知艺不精</p>
      <button @click="gotoStudy">我要参加培训</button>
    </div>
    <div class="block"></div>
  </div>
</template>
<script>
import { getMyselflist,getStudentProductDetail } from "@/api/project";
import { mapActions, mapState } from "vuex";
import userHeaders from "../../../components/user-header.vue";
import "../../../../public/rem.js";
import "swiper/dist/css/swiper.css";
import { swiper, swiperSlide } from "vue-awesome-swiper";
export default {
  data() {
    return {
      headermsg: "没有课程",
      isbuy: true,
      tablesdata:{},
      selectdata: [],
      selectdata2:[
        {
          type:"onlineStudy",
          name:"线上培训"
        },
        {
          type:"liveStudy",
          name:"在线直播"
        },
        {
          type:"offlineStudy",
          name:"线下培训"
        },
        {
          type:"scoreStudy",
          name:"课程反馈"
        },
        {
          type:"hounerStudy",
          name:"荣誉证书"
        },
      ],
      tabOption: null,
    };
  },
  watch: {
    productIds(){
      this.setTabs()
    },
  },
  methods: {
    ...mapActions(["getProductListForMyself"]),
    //产品--获取学员产品列表
    getMyclass(){
      this.getProductListForMyself().then(res => {
      if (res) {
        if (!this.$route.query.id) {
        this.$router.push({
          name:"onlineStudy",
          query:{
            id: res[0].id
          }
        })
        }
      }
        getMyselflist(this.$route.query.id).then(res => {
          this.tablesdata = []
          if (res.res_code == 1) {
            this.tablesdata = res.data;
            this.isbuy = true
          }
        })
      })
    },
    gotoStudy(){
      this.$router.push({
        path:'/classRoom'
      })
    },
    setTabs(){
      //获取产品列表
      PostData('product/getContainStates',{product_id: +this.$route.query.id}).then(res => {
        let showTabs = [1, res.data.onlineFocus, res.data.offlineFocus, 1, res.data.honour], tabdata = []
        showTabs.forEach((t, i) => {
          if(t) tabdata.push(this.selectdata2[i])
        })
        this.selectdata = tabdata
        this.tabOption = {slidesPerView: 4}
        this.$forceUpdate()
      })
    }
  },
  components: {
    userHeaders,
    swiper,
    swiperSlide
  },
  mounted() {
    this.setTabs()
    this.getMyclass()
  },
  computed:{
    ...mapState({ user_info: state => state.user }),
    swiper() {
      return this.$refs.mySwipers.swiper
    },
    productIds(){
      return +this.$route.query.id
    }
  }
};
</script>
<style lang="less" scoped>
.swiper-slide{
  min-width: 0.85rem;
}
.block {
  height: 0.5rem;
}
.contniu {
  height: 1.2rem;
  background: url("../../../assets/images/studyback.jpg") no-repeat;
  background-size: cover;
  padding-top: 0.24rem;
  .likebutton {
    display: flex;
    justify-content: center;
    width: 1.6rem;
    height: 0.36rem;
    background: #239eff;
    box-shadow: 0 2px 10px 0 rgba(77, 173, 252, 0.4);
    border-radius: 18px;
    border-radius: 18px;
    margin: 0 auto;
    margin-top: 0.24rem;
    align-items: center;
    p {
      align-items: center;
      display: flex;
      font-family: PingFangSC-Medium;
      font-size: 0.14rem;
      color: #ffffff;
      letter-spacing: 1px;
      text-align: center;
    }
    img {
      width: 0.15rem;
      height: 0.17rem;
      align-items: center;
      display: flex;
      margin-right: 0.12rem;
    }
  }
  .contniu_text {
    display: flex;
    justify-content: center;
    align-items: center;
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #9397ad;
      letter-spacing: 0;
      padding-top: 0.14rem;
    }
  }
}
.study-main {
  padding-top: 0.23rem;
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  border-bottom: 8px solid #f4f5f7;
  .study-main-title {
    display: flex;
    align-items: center;
    margin-bottom: 0.17rem;
    p {
      font-family: PingFangSC-Medium;
      font-size: 0.16rem;
      color: #333333;
      letter-spacing: 2px;
      line-height: 0.2rem;
      margin-left: 0.1rem;
      margin-right: auto;
    }
    .study-main-title-icon {
      width: 0.26rem;
      height: 0.26rem;
    }
    .study-main-title-select {
      width: 0.17rem;
      height: 0.18rem;
    }
  }
  .video-main {
    display: flex;
    margin-bottom: 0.31rem;
    position: relative;
    .video-avatar {
      background: #e7e7e7;
      border-radius: 2px;
      width: 0.2rem;
      height: 0.95rem;
      max-width: 1.69rem;
      max-height: 0.95rem;
      min-width: 1.69rem;
      min-height: 0.95rem;
      margin-right: 0.15rem;
    }
    .video-detial {
      width: 100%;
      .title {
        margin-bottom: 0.25rem;
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        line-height: 0.24rem;
        margin-top: 0.06rem;
      }
      .title-lock {
        font-family: PingFangSC-Medium;
        font-size: 0.14rem;
        color: #b4b4b4;
        letter-spacing: 0;
        line-height: 0.24rem;
      }
      .schedule {
        width: 100%;
        height: 0.18rem;
        background: #74c818;
      }
      .detial {
        font-family: PingFangSC-Medium;
        font-size: 0.12rem;
        color: #239bf9;
        letter-spacing: 0;
      }
      .detial-lock {
        font-family: PingFangSC-Medium;
        font-size: 0.12rem;
        color: #b4b4b4;
        letter-spacing: 0;
      }
      .video-detial-end {
        display: flex;
        img {
          width: 0.16rem;
          height: 0.16rem;
          margin-right: 0.08rem;
        }
      }
      .video-detial-lock {
        display: flex;
        img {
          width: 0.16rem;
          height: 0.16rem;
          margin-right: 0.08rem;
        }
      }
      .isstydu-text {
        display: flex;
        margin-left: auto;
        border-radius: 9.5px;
        border-radius: 9.5px;
        p {
          background: #e2f3ff;
          border-radius: 11px;
          border-radius: 11px;
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #239bf9;
          letter-spacing: 1px;
          width: 0.32rem;
          height: 0.16rem;
          font-size: 0.1rem;
          letter-spacing: 0.71px;
          text-align: center;
        }
      }
      .isstu-lock {
        p {
          color: #b4b4b4;
          background: #f0f0f7;
        }
      }
      .progress {
        margin-top: 0.1rem;
        height: 0.06rem;
        background: #f6f6f6;
        border-width: 1px;
        border-color: #ffffff;
        border-style: solid;
        border-radius: 5px;
        margin-bottom: 0.15rem;
        div {
          height: 0.06rem;
          background-color: #3daaff;
          border-radius: 5px;
        }
      }
    }
    .lazyplay-main {
      position: absolute;
      left: 0;
      width: 1.69rem;
      height: 0.95rem;
      background: rgba(51, 51, 51, 0.5);
      border-radius: 4px;
      border-radius: 4px;
      .lazyplay {
        width: 0.29rem;
        height: 0.29rem;
        position: absolute;
        top: 34%;
        left: 42%;
        border-radius: 4px;
        border-radius: 4px;
      }
    }
  }
}
.homework_main{
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  padding-top: 0.16rem;
  padding-bottom: 0.16rem;
  border-bottom: 8px solid #f4f5f7;
  .homework {
  display: flex;
  align-items: center;
  padding-bottom: 0.16rem;
  .homework-main-title-icon {
    width: 0.26rem;
    height: 0.26rem;
  }
  p {
    font-family: PingFangSC-Medium;
    font-size: 0.16rem;
    color: #333333;
    letter-spacing: 2px;
    line-height: 0.2rem;
    margin-left: 0.1rem;
    margin-right: auto;
  }
}
}
.homework_main_desc{
  padding-top: 0.14rem;
  padding-bottom: 0.14rem;
  border-top: 1px solid #f0f0f7;
  .homework_title{
    font-family: PingFangSC-Medium;
    font-size: 0.16rem;
    color: #333333;
    letter-spacing: 0;
    line-height: 0.24rem;
  }
  .homework_class{
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #B4B4B4;
    letter-spacing: 0;
    line-height: 0.14rem;
    margin-top: 0.1rem;
  }
}
.nobuy {
  padding-top: 1.4rem;
  position: fixed;
  top: 0;
  background: #ffffff;
  width: 100%;
  img {
    display: block;
    margin: 0 auto;
    width: 2.81rem;
    height: 1.91rem;
  }
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #6F808A;
    letter-spacing: 0;
    text-align: center;
    line-height: 0.14rem;
    margin-top: 0.5rem;
  }
  button {
    width: 2.5rem;
    height: 0.45rem;
    background: #239eff;
    border-radius: 24.5px;
    border-radius: 24.5px;
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #ffffff;
    letter-spacing: 1px;
    text-align: center;
    display: block;
    margin: 0 auto;
    margin-top: 0.4rem;
    box-shadow: 0 0 10px 0 rgba(33,135,255,0.50);
  }
}
.studyTab{
  display: flex;
  justify-content: space-between;
  padding-left: 0.2rem;
  border-bottom: 1px solid #f0f0f7;
  align-items: center;
  p{
    padding-top: 0.15rem;
    padding-bottom: 0.12rem;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #848D98;
    letter-spacing: 0;
    line-height: 0.2rem;
    text-align: center;
  }
  .active{
    font-family: PingFangSC-Medium;
    font-size: 0.16rem;
    color: #474C63;
    letter-spacing: 0;
    line-height: 0.2rem;
  }
  .blue_end{
    width: 0.48rem;
    height: 0.02rem;
    background: #239EFF;
    border-radius: 12px;
    border-radius: 1.5px;
    margin: 0 auto;
  }
}
</style>