<template>
  <div>
    <div class="houner_header">
      <img src="../../../assets/images/houner.png" alt>
      <p class="houner">证书</p>
      <p class="houner_desc">（完成培训后可领取）</p>
    </div>
    <empty-msg v-show="hounerdata.length == 0" :emptyname="'暂无证书'" ></empty-msg>
    <div v-show="hounerdata.length != 0" v-for="(item, index) in hounerdata" :key="index" class="houner_main">
      <div style="position: relative;">
        <swiper style="height:2.11rem;width:3.43rem;" class="swiper3" :options="swiperOption" ref="mySwiper">
          <swiper-slide v-for="(item9, index9) in item.img_url" :key="index9" >
            <img class="houner_mian_page" :src="item9" alt>
          </swiper-slide>
        </swiper>
        <div class="swiper-button-prev left swiper-button-black"></div>
        <div class="swiper-button-next right swiper-button-black"></div>
      </div>
     <div class="houner_mian_end">
        <img v-show="item.state == 0" src="../../../assets/images/ishouner.png" alt>
        <p class="houner_title">{{item.name}}</p>
        <p class="houner_detial">{{item.detail}}</p>
      </div>
      <button v-show="item.state == 0" @click="takeHouner(item.honour_id,item.state)">领取证书</button>
      <button style="background:#ffffff;color:#239eff;border:1px solid #239eff;"  v-show="item.state == 1" @click="seeHouner(item.honour_id,item.state)" >查 看</button>
    </div>
    <div v-show="hounershow" class="houner_window">
      <div class="houner_window_main">
        <div class="houner_top_main">
          <p class="houner_window_title">领取证书</p>
          <img @click="hideHouner()" class="close" src="../../../assets/images/close2.png" alt>
        </div>
       <p class="city_desc">*请填写正确的收件信息，我们将为您邮寄证书！</p>
        <div class="window_input">
          <div class="input_top">
            <p>收 件 人：</p>
            <input v-show="stayType == 0" placeholder="输入收件人姓名" v-model="form.name" type="text">
            <p v-show="stayType == 1">{{form.name}}</p>
          </div>
          <div class="input_top">
            <p>联系电话：</p>
            <input v-show="stayType == 0" placeholder="输入联系电话" v-model="form.phone" type="text">
            <p v-show="stayType == 1">{{form.phone}}</p>
          </div>
          <div  class="city_change">
            <p class="city_change_first">所在地区：</p>
            <p id="trigger6" v-show="stayType == 0" class="city_change_second">{{form.city}}</p>
            <p class="city_change_second" style="padding:0;border:none" v-show="stayType == 1">{{form.city}}</p>
          </div>
          <div class="input_top">
            <p>详细地址：</p>
            <input v-show="stayType == 0" class="city_detial" placeholder="输入详细地址" v-model="form.cite_desc" type="text">
            <p style="width:70%" v-show="stayType == 1">{{form.cite_desc}}</p>
          </div>
        </div>
       <button v-show="stayType == 0" @click="sureSubmit(1)">确认提交</button>
        <div v-show="stayType == 1" class="two_button">
          <button class="two_button_first" @click="sureSubmit(0)">取 消</button>
          <button class="two_button_second" @click="sureSubmit(2)">确 定</button>
        </div>
      </div>
    </div>
    <div v-show="seehounershow" class="houner_window">
      <div class="houner_window_main">
       <div class="houner_top_main">
          <p class="houner_window_title">查看证书</p>
          <img @click="hideHouner()" class="close" src="../../../assets/images/close2.png" alt>
        </div>
        <p style="background:#ffffff;" class="city_desc"></p>
        <div class="window_input">
          <div class="input_top">
            <p>收 件 人：</p>
            <p>{{seeHounerdata.consignee}}</p>
          </div>
          <div class="input_top">
            <p>联系电话：</p>
            <p >{{seeHounerdata.phone}}</p>
          </div>
          <div  class="city_change">
            <p class="city_change_first">所在地区：</p>
            <p class="city_change_second" style="padding:0;border:none" >{{seeHounerdata.address_code}}</p>
          </div>
          <div class="input_top">
            <p>详细地址：</p>
            <p style="width:70%" >{{seeHounerdata.address_detail}}</p>
          </div>
        </div>
      </div>
    </div>
    <div v-show="hounerOk" class="houner_ok">
      <div class="houner_ok_main">
        <div class="houner_ok_top">
          <img src="../../../assets/images/hounerSelect.png" alt="">
          <p>领取成功！</p>
        </div>
        <div @click="hounerOK()" class="houner_ok_bottom">
          <p>确定</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getHonours, getCity, applyMail } from "../../../api/getClass.js";
import MobileSelect from "mobile-select";
import "swiper/dist/css/swiper.css";
import { swiper, swiperSlide } from "vue-awesome-swiper";
import EmptyTemplate from "../../../components/empity.vue"
export default {
  data() {
    return {
      hounerdata: "",
      hounershow: false,
      seehounershow:false,
      seeHounerdata:{},
      form: {
        name: "",
        phone: "",
        city: "选择所在地区",
        city_code:[],
        cite_desc: "",
        product_id:0,
        houner_id:0
      },
      city: "",
      stayType:0,
      hounerOk:false,
      swiperOption: {
        autoplay: {
          delay: 10000
        },
        observer: true, //修改swiper自己或子元素时，自动初始化swiper
        observeParents: true, //修改swiper的父元素时，自动初始化swiper
        spaceBetween: 5,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      },
    };
  },
  methods: {
    getData() {
      getHonours(this.$route.query.id).then(res => {
        this.hounerdata = res.data;
      });
    },
    //领取证书
    takeHouner(id, state) {
      this.form.houner_id = id
      this.stayType = 0
        getCity().then(res => {
          if (res.res_code == 1) {
            this.city = res.data;
            this.hounershow = true;
            this.noScroll();
            var vm = this;
            var mobileSelect6 = new MobileSelect({
              trigger: "#trigger6",
              title: "请选择地址",
              wheels: [
                {
                  data: res.data
                }
              ],
              keyMap: {
                id: "id",
                value: "name",
                childs: "children"
              },
              triggerDisplayData: false,
              callback: function(id, data) {
                  vm.form.city = ''
                  for (let i = 0; i < data.length; i++) {
                     vm.form.city_code.push(data[i].id)
                     vm.form.city += data[i].name+'/'
                  }
              }
            });
          }
        });
    },
    //确认提交
    sureSubmit(types) {
      if (types == 2) {
         applyMail(this.form).then(res => {
         if (res.res_code == 1) {
            this.hounershow = false;
            this.hounerOk = true;
            this.getData();
         }else{
           this.hounershow = false;
           this.canScroll();
         }
        })
      }else{
        this.stayType = types
      }
    },
    hideHouner(){
      this.hounershow = false;
      this.seehounershow = false;
      this.canScroll();
    },
    //查看证书
    seeHouner(id,type){
      for (let p = 0; p < this.hounerdata.length; p++) {
        if (this.hounerdata[p].honour_id == id) {
            this.seeHounerdata = this.hounerdata[p]
            this.seehounershow = true;
            this.noScroll();
            break;
        }
      }
    },
    hounerOK(){
      this.hounerOk = false;
      this.canScroll();
    }
  },
  mounted() {
    this.getData();
    this.form.product_id = this.$route.query.id
  },
  components: {
    swiper,
    swiperSlide,
    "empty-msg": EmptyTemplate
  }
};
</script>
<style lang="less" scoped>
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
.houner_header {
  display: flex;
  align-items: center;
  margin-left: 0.17rem;
  margin-top: 0.16rem;
  margin-bottom: 0.2rem;
  img {
    width: 0.26rem;
    height: 0.26rem;
    margin-right: 0.1rem;
  }
  .houner {
    font-family: PingFangSC-Medium;
    font-size: 0.16rem;
    color: #474c63;
    letter-spacing: 2px;
    line-height: 0.2rem;
  }
  .houner_desc {
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #848d98;
    letter-spacing: 0.78px;
  }
}
.houner_main {
  margin-bottom: 0.2rem;
  border-bottom: 1px solid #f0f0f7;
  position: relative;
  .houner_left{
    position: absolute;
    left: 0;
    top: 1.065rem;
  }
  .houner_right{
    position: absolute;
    right: 0;
    top: 1.065rem;
  }
  .houner_mian_page {
    max-width: 3.43rem;
    max-height: 2.277rem;
    display: block;
    margin: 0 auto;
  }
  .houner_mian_end {
    padding-right: 0.17rem;
  padding-left: 0.15rem;
    position: relative;
    img {
      width: 0.64rem;
      height: 0.48rem;
      position: absolute;
      right: 0;
      top: -0.2rem;
    }
    .houner_title {
      font-family: PingFangSC-Medium;
      font-size: 0.17rem;
      color: #474c63;
      letter-spacing: 0;
      line-height: 0.24rem;
      margin-top: 0.16rem;
      margin-bottom: 0.1rem;
    }
    .houner_detial {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474c63;
      letter-spacing: 0.88px;
      text-align: justify;
      line-height: 0.22rem;
      margin-bottom: 0.2rem;
    }
  }
  button{
    width: 1.64rem;
    height: 0.4rem;
    text-align: center;
    margin: 0 auto;
    display: block;
    border-radius: 18px;
    background: #239eff;
    font-family: PingFangSC-Medium;
    font-size: 0.18rem;
    color: #ffffff;
    margin-bottom: 0.2rem;
  }
}
.houner_window {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 9999;
  .houner_top_main{
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .houner_window_main {
    width: 3.35rem;
    background: #ffffff;
    margin: 0 auto;
    margin-top: 0.93rem;
    border-radius: 4px;
    padding-bottom: 0.2rem;
    position: relative;
    margin-bottom: 0.93rem;
    .houner_window_title{
      font-family: PingFangSC-Medium;
      font-size: 0.18rem;
      color: #474C63;
      letter-spacing: 0;
      text-align: center;
      margin-top: 0.08rem;
    }
    .close {
      width: 0.19rem;
      height: 0.19rem;
      position: absolute;
      right: 0.128rem;
      top: 0.098rem;
    }
    .window_top {
      display: flex;
      align-items: center;
      padding-top: 0.31rem;
      margin-left: 0.35rem;
      img {
        width: 1.07rem;
        height: 0.77rem;
        margin-right: 0.18rem;
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 0.2rem;
        color: #f5a623;
        letter-spacing: 0;
      }
    }
    .city_desc {
      font-family: PingFangSC-Regular;
      font-size: 0.12rem;
      color: #474c63;
      letter-spacing: 0;
      line-height: 0.24rem;
      margin-right: 0.2rem;
      margin-left: 0.2rem;
      margin-top: 0.09rem;
      margin-bottom: 0.2rem;
      padding-top: 0.13rem;
      padding-bottom: 0.13rem;
      padding-left: 0.12rem;
      background: #F9F9F9;
    }
    .window_input {
      margin-right: 0.2rem;
      margin-left: 0.2rem;
      .input_top {
        display: flex;
        padding-bottom: 0.24rem;
        input {
          width: 70%;
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #474C63;
          letter-spacing: 1px;
          text-align: left;
          border: none;
          border-bottom: 1px solid #f0f0f7;
          padding-bottom: 0.1rem;
          padding-left: 0.1rem;
        }
        p{
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #474C63;
          letter-spacing: 1px;
          text-align: left;
          overflow: hidden;
          word-wrap: break-word;
        }
      }
      .city_change {
        display: flex;
        padding-bottom: 0.24rem;
        .city_change_first{
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #474C63;
          letter-spacing: 1px;
          text-align: left;
        }
        .city_change_second{
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #474C63;
          letter-spacing: 1px;
          text-align: left;
          border-bottom: 1px solid #f0f0f7;
          padding-bottom: 0.1rem;
          width: 70%;
          padding-left: 0.1rem;
        }
      }
      .city_detial {
        width: 100%;
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #999999;
        letter-spacing: 1px;
        text-align: left;
        border: none;
        border-bottom: 1px solid #f0f0f7;
        padding-bottom: 0.115rem;
        display: flex;
      }
    }
  }
  .sure_data {
    display: flex;
    align-items: center;
    margin-left: 0.2rem;
    margin-top: 0.145rem;
    margin-bottom: 0.35rem;
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #b4b4b4;
      letter-spacing: 1px;
      margin-left: 0.1rem;
    }
    input {
      background: #ffffff;
    }
  }
  button {
    display: flex;
    display: block;
    margin: 0 auto;
    width: 1.2rem;
    height: 0.36rem;
    background: #239eff;
    border-radius: 4px;
    font-family: PingFangSC-Medium;
    font-size: 0.14rem;
    color: #ffffff;
    letter-spacing: 0;
    text-align: center;
    cursor: pointer;
    margin-top: 0.345rem;
  }
  .two_button{
    display: flex;
    margin-left: 0.28rem;
    margin-right: 0.28rem;
    margin-top: 0.19rem;
    button{
     width: 1.32rem;
     margin: 0;
    }
    .two_button_first{
      margin-right: 0.08rem;
      border: 1px solid #239EFF;
      background: #ffffff;
      color: #239EFF;
    }
    .two_button_second{
      margin-left: 0.08rem;
    }
  }
}
.houner_ok{
  width: 100%;
  height: 100%;
  position: fixed;
  background:rgba(0, 0, 0, 0.5);
  z-index: 9999;
  top: 0;
  .houner_ok_main{
    width: 2.4rem;
    height: 1.4rem;
    background: #ffffff;
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
    border-radius: 4px;
    .houner_ok_top{
      width: 100%;
      height: 0.95rem;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid #f0f0f7;
      img{
        width: 0.4rem;
        height: 0.4rem;
        margin-right: 0.2rem;
      }
      p{
        font-family: PingFangSC-Medium;
        font-size: 0.22rem;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
      }
    }
    .houner_ok_bottom{
      display: flex;
      align-items: center;
      justify-content: center;
      p{
        font-family: PingFangSC-Regular;
        font-size: 0.16rem;
        color: #8A8A8A;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.44rem;
      }
    }
  }
}
</style>
