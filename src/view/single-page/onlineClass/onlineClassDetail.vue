<template>
  <div>
    <div class="header_img">
      <img :src="classData.img_url" alt />
    </div>
    <div class="artboard">
      <div class="artboard_mian">
        <p class="title">{{classData.title}}</p>
        <p class="type">{{classData.department_name}} | {{classData.grade_name}}</p>
        <p class="desc">{{classData.description}}</p>
      </div>
      <div class="teacher">
        <p class="teacher_title">讲师介绍</p>
        <div class="teacher_main">
          <div class="teacher_main_top">
            <p class="teacher_name">{{classData.teacher_name}}</p>
            <img :src="classData.teacher_head_img" alt />
          </div>
          <p class="teacher_end">{{classData.teacher_description}}</p>
        </div>
      </div>
    </div>
    <div class="classtype">
      <p class="title">课程大纲</p>
      <div v-for="(item, index) in classCatalog" :key="index" class="first">
        <div @click="openSelect(index)" class="first_main">
          <p>{{item.group_name}}</p>
          <img v-if="catalogid == index" src="../../../assets/images/toparrow.png" alt />
          <img v-else src="../../../assets/images/endarrow.png" alt />
        </div>
        <div v-show="catalogid == index" class="second">
          <div v-for="(item2, index2) in item.children" :key="index2" class="second_main">
            <img v-if="item2.type == 0" src="../../../assets/images/playgree.png" alt />
            <img v-else-if="item2.type == 1" src="../../../assets/images/pengree.png" alt />
            <img v-else src="../../../assets/images/classdetial3.png" alt="">
            <!-- <p>{{index + 1}}.{{index2 + 1}}</p> -->
            <p>{{item2.group_name}}</p>
            <p
              v-if="item2.type == 0"
              class="time"
            >{{Math.round(item2.duration / 60) == 0 ? 1:Math.round(item2.duration / 60)}}分钟</p>
            <p v-else class="time">{{item2.test_num}}题</p>
          </div>
        </div>
      </div>
    </div>
    <div class="block"></div>
    <div v-if="this.$route.query.collection_id" class="desc_end">
      <div v-if="!hc" @click="jumpKF" class="onlinetalk">
        <img src="../../../assets/images/consult.png" alt />
        <p>咨询</p>
      </div>
      <div v-if="buycollection == 'true'"  style="background: #dddddd;" class="gotobuy purchaseds">
        <p>已购买</p>
      </div>
      <div style="display: flex;flex: 1;" v-else>
        <div v-if="!hc" class="option-infos" @click="goOption">
          <img class="option-help"  src="../../../assets/images/help.png"/>
          <p>操作说明</p>
        </div>
        <div :class="hc ? 'hc-gotobuy' : ''" @click="gopay()" class="gotobuy">
          <p>立即报名</p>
        </div>
      </div>
    </div>
    <div v-else class="desc_end">
      <div v-if="!hc" @click="jumpKF" class="onlinetalk">
        <img src="../../../assets/images/consult.png" alt />
        <p>咨询</p>
      </div>
      <div style="display: flex;flex: 1;" v-if="paystate == false">
        <div v-if="!hc" class="option-infos" @click="goOption">
          <img class="option-help"  src="../../../assets/images/help.png"/>
          <p>操作说明</p>
        </div>
        <div :class="hc ? 'hc-gotobuy' : ''" @click="gopay()" class="gotobuy">
          <p>立即报名</p>
        </div>
      </div>
      <div v-if="paystate" style="background: #dddddd;" class="gotobuy purchaseds">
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
import { frontGetList } from "../../../api/getClass";
import imgUrl from "@/assets/images/phone.png";
import modalsMixins from "_c/modalsMixins.js";
import Cookies from "js-cookie";
export default {
  mixins: [modalsMixins],
  data() {
    return {
      classData: {},
      imgUrl,
      classCatalog: {},
      catalogid: 0,
      paystate: null,
      buycollection:false
    };
  },
  computed: {
    hc(){
      return IsHc
    }
  },
  methods: {
    goOption(){
      this.$router.push('Us?name=use')
    },
    jumpKF() {
      window.open(
        "https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251"
      );
    },
    confirm() {
      this.$router.push({ path: "/login" });
    },
    gopay() {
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
                projectid: this.$route.query.id
              }
            });
          }
      } else {
        this.show = true;
      }
    },
    getData() {
      frontGetList(this.$route.query.id).then(res => {
       this.classData = res.data.curriculum_detail[0];
        this.classCatalog = res.data.curriculum_catalog;
        this.paystate = res.data.curriculum_detail[0].bought;
      });
    },
    numberchange(index) {
      return this.$config.ArabiaToSimplifiedChinese(index + 1);
    },
    openSelect(id) {
      if (this.catalogid == id) {
        this.catalogid = 999;
      } else {
        this.catalogid = id;
      }
    }
  },
  mounted() {
    this.getData();
    this.buycollection = Cookies.get('collection');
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
.header_img {
  width: 100%;
  height: 2.11rem;
  margin-bottom: 0.15rem;
  img {
    width: 100%;
    height: 100%;
  }
}
.artboard {
  .artboard_mian {
    border-bottom: 8px solid #f0f0f7;
    padding-left: 0.16rem;
    padding-right: 0.16rem;
    .title {
      font-family: PingFangSC-Medium;
      font-size: 18px;
      color: #474c63;
      letter-spacing: 0;
      margin-bottom: 0.1rem;
    }
    .type {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #848d98;
      letter-spacing: 0;
      margin-bottom: 0.1rem;
    }
    .desc {
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #474c63;
      letter-spacing: 0;
      text-align: justify;
      line-height: 22px;
      padding-bottom: 0.2rem;
    }
  }
  .teacher {
    border-bottom: 8px solid #f0f0f7;
    padding-left: 0.16rem;
    padding-right: 0.16rem;
    .teacher_title {
      font-family: PingFangSC-Medium;
      font-size: 20px;
      color: #474c63;
      letter-spacing: 0;
      margin-top: 0.2rem;
      margin-bottom: 0.2rem;
    }
    .teacher_main_top {
      display: flex;
      align-items: center;
      margin-bottom: 0.1rem;
      img {
        width: 0.4rem;
        height: 0.4rem;
        border-radius: 50%;
        margin-right: 0.15rem;
      }
      .teacher_name {
        font-family: PingFangSC-Medium;
        font-size: 18px;
        color: #474c63;
        letter-spacing: 0;
        margin-right: auto;
        border-left: 3px solid #2187FF;
        padding-left: 0.08rem;
      }
    }
    .teacher_end {
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #474c63;
      letter-spacing: 0;
      text-align: justify;
      line-height: 22px;
      margin-bottom: 0.2rem;
      height: 1.09rem;
      overflow: hidden;
    }
  }
}
.block {
  height: 0.45rem;
}
.desc_end {
  height: 0.5rem;
  width: 100%;
  background: #ffffff;
  position: fixed;
  bottom: 0;
  display: flex;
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
.classtype {
  border-bottom: 8px solid #f0f0f7;
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  .title {
    font-family: PingFangSC-Medium;
    font-size: 20px;
    color: #474c63;
    letter-spacing: 0;
    margin-top: 0.2rem;
  }
  .first_main {
    display: flex;
    align-items: center;
    padding-top: 0.2rem;
    padding-bottom: 0.2rem;
    img {
      margin-left: auto;
      width: 0.1rem;
      height: 0.06rem;
    }
  }
  .second_main {
    display: flex;
    align-items: center;
    margin-bottom: 0.2rem;
    p {
      font-family: PingFangSC-Regular;
      font-size: 14px;
      color: #9199a3;
      letter-spacing: 0;
    }
    img {
      width: 0.14rem;
      height: 0.14rem;
      margin-right: 0.06rem;
      margin-left: 0.16rem;
    }
    .time {
      font-family: PingFangSC-Regular;
      font-size: 12px;
      color: #9199a3;
      letter-spacing: 0;
      text-align: right;
      margin-left: auto;
    }
  }
}
.first {
  border-bottom: 1px solid #eeeeee;
}
</style>
