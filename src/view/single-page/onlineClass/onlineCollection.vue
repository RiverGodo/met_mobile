<template>
  <div>
    <div class="collection_top">
      <img class="collection_img" :src="collection_detail.img_url" alt>
      <div class="collection_title">
        <div class="collection_icon">
          <p>合集</p>
        </div>
        <p >{{collection_detail.title}}</p>
      </div>
      <p class="collection_desc">{{collection_detail.short_description}}</p>
    </div>
    <div class="collection_main">
      <p class="collection_main_title">包含{{products.length}}门课程</p>
      <div v-for="(item, index) in products" :key="index" @click="goOnlineclass(item.id)" class="collection_main_for">
        <img v-if="item.video_img" :src="item.video_img" alt>
        <img v-else :src="item.default[0]" alt="">
        <p>{{item.title}}</p>
      </div>
    </div>
    <div class="block"></div>
    <div class="desc_end">
      <div v-if="!hc" @click="jumpKF" class="onlinetalk">
        <img src="../../../assets/images/consult.png" alt>
        <p>咨询</p>
      </div>
      <div class="option-infos" @click="goOption" v-if="paystate == 0 && !hc">
        <img class="option-help" src="../../../assets/images/help.png"/>
        <p>操作说明</p>
      </div>
      <div v-if="paystate == 0" :class="hc ? 'hc-gotobuy' : ''" @click="gopay()" class="gotobuy">
        <p>立即报名</p>
      </div>
      <div v-else style="background: #dddddd;" class="gotobuy purchaseds">
        <p>已购买</p>
      </div>
    </div>
  </div>
</template>
<script>
import { getMyselfCollection } from "../../../api/getClass"
export default {
    data(){
        return{
          paystate:null,
          collectionData:{},
          collection_detail:{},
          products:{}
        }
    },
  computed: {
    hc(){
      return IsHc
    }
  },
  methods: {
    jumpKF() {
      window.open(
        "https://cschat-ccs.aliyun.com/index.htm?tntInstId=_1EpihUm&scene=SCE00004251"
      );
    },
    goOption(){
      this.$router.push('Us?name=use')
    },
    getData(){
        getMyselfCollection(this.$route.query.collection_id).then(res => {
            if (res.res_code == 1) {
              this.collection_detail = res.data.collection_detail
              this.products = res.data.products  
              if (res.data.collection_detail.bought == true) {
                this.paystate = 1
              }else this.paystate = 0
            }else{
                this.$router.push({
                    path:"/login"
                })
            }
        })
    },
    goOnlineclass(id){
        this.$router.push({
            path:"/onlineClassDesc",
            query:{
                id:id,
                collection_id:this.$route.query.collection_id
            }
        })
    },
    gopay() {
          this.$router.push({
            path: "/pay",
            query: {
              collection_id: this.$route.query.collection_id
            }
          });
    },
  },
  mounted(){
      this.getData()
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
.block {
  height: 0.45rem;
}
.collection_top{
    border-bottom: 8px solid #f0f0f7;
    .collection_img{
        width: 100%;
        height: 2.109rem;
    }
    .collection_title{
        font-family: PingFangSC-Medium;
        font-size: 0.2rem;
        color: #474C63;
        letter-spacing: 0;
        line-height: 0.3rem;
        margin-left: 0.16rem;
        margin-right: 0.16rem;
        margin-top: 0.15rem;
        margin-bottom: 0.11rem;
        display: flex;
        align-items: center;
        .collection_icon{
          width: 0.4rem;
          height: 0.22rem;
          background: #2187FF;
          border-radius: 11px;
          margin-right: 0.05rem;
          p{
            font-family: PingFangSC-Medium;
            font-size: 0.14rem;
            color: #FFFFFF;
            letter-spacing: 0;
            text-align: center;
            line-height: 0.22rem;
          }
        }
    }
    .collection_desc{
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #474C63;
        letter-spacing: 0.88px;
        text-align: justify;
        line-height: 0.22rem;
        margin-left: 0.16rem;
        margin-right: 0.16rem;
        margin-bottom: 0.2rem;
    }
}
.collection_main{
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    .collection_main_title{
        font-family: PingFangSC-Medium;
        font-size: 0.2rem;
        color: #474C63;
        letter-spacing: 0;
        margin-top: 0.2rem;
    }
    .collection_main_for{
        img{
            width: 100%;
            height: 1.929rem;
            margin-top: 0.2rem;
            border-radius: 4px;
        }
        p{
            font-family: PingFangSC-Medium;
            font-size: 0.18rem;
            color: #212121;
            letter-spacing: 0;
            line-height: 0.24rem;
            margin-top: 0.151rem;
            margin-bottom: 0.19rem;
        }
    }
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
</style>
