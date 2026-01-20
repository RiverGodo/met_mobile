<template>
<div>
  <div v-if="islogin == false && projectdata.length != 0 ">
    <div class="block"></div>
    <div class="header-main">
      <img class="userheader" :src="userUrl" alt="">
      <p>{{message}}</p>
      <img v-if="selectBar" @click="changeProduct" class="selectdown" src="../assets/images/downselect2.png" alt="">
      <img v-else @click="changeProduct" class="selectdown" src="../assets/images/downselect.png" alt="">
  </div>
    <div @click="canselectBar()" class="selectbar_main" v-show="selectBar">
        <div @click="canselectBar()" id="barscroll" v-if="selectBar" class="selectbar" style="z-index:2003;max-height:4rem;-webkit-overflow-scrolling: touch;overflow:scroll;">
          <div class="selectbar_single" v-for="(item, index) in projectdata" :key="index">
            <img v-if="item.is_lock == 1" src="../assets/images/graylock.png" alt="">
            <img v-else-if="item.is_comment == 1" src="../assets/images/greenselect.png" alt="">
            <img v-else  src="../assets/images/grayselect.png" alt="">
            <p class="sel-title" v-if="setTexts(item) == '已过期' || setTexts(item) == '已冻结'" style="color: #B4B4B4;">{{item.title}}</p>
            <p class="sel-title" v-else-if="item.is_lock == 0" :class="$route.query.id ? $route.query.id == item.id ? 'blue':'none' : $route.query.liveid == item.id ? 'blue':'none'"  @click="changestudy(item.id,item.type)">{{item.title}}</p>
            <p class="sel-title" v-else style="color: #B4B4B4;">{{item.title}}</p>
            <p class="sel-text" v-text="setTexts(item)"></p>
          </div>
       </div>
      </div>
    <div v-if="this.$route.query.id" class="contniu">
      <div @click="morestudy(1)" class="likebutton">
        <img src="../assets/images/continuestudy.png" alt>
        <p v-if="percintdata.product_last_study_time == null">开始学习</p>
        <p v-else>继续学习</p>
      </div>
      <div class="contniu_text">
        <p>培训已完成</p>
        <p style="color: #239EFF;">{{this.percintdata.rate}}</p>
        <p>，抓紧时间继续学习吧！</p>
      </div>
    </div>
    <div v-else class="contniu">
      <div @click="morestudy(2)" class="likebutton">
        <img src="../assets/images/continuestudy.png" alt>
        <p v-if="this.livedata.rate == '0%'">开始学习</p>
        <p v-else>继续学习</p>
      </div>
      <div class="contniu_text">
        <p>培训已完成</p>
        <p style="color: #239EFF;">{{this.livedata.rate}}</p>
        <p>，抓紧时间继续学习吧！</p>
      </div>
    </div>
  </div>
   <div v-else class="nobuy">
        <img src="../assets/images/classnobuy.png" alt>
        <p>学到知羞处，方知艺不精</p>
        <button @click="gotoStudy">我要参加培训</button>
    </div>
</div>
</template>
<script>
import { mapActions, mapState } from "vuex";
import { setToken, getToken } from "@/libs/util";
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock';
import { getMyselflist,getStudentProductDetail } from "@/api/project";
import { getStudentLiveDetail } from "@/api/live"
export default {
  data() {
    return {
      token: getToken(),
      projectdata: "",
      islogin:false,
      userUrl:"//jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20190529165746.png",
      selectBar:true,
      projectname:"没有课程",
      target:null,
      percintdata:{},
      message:"没有课程",
      isbuy:false,
      integrated:false,
      livedata:""
    };
  },
  mounted() {
    this.selectBar = false;
    this.getMyselfProject();
    this.target = document.querySelector("#app")
    this.getData()
  },
  watch:{
    $route(to,from){
      this.getMyselfProject();
      this.target = document.querySelector("#app")
      this.getData()
    }
  },
  methods: {
    ...mapActions(["getProductListForMyself","handleLogOut","getUserInfo"]),
    //判断时间
     setTimeDays(dateStr, type, timeValue){
      const startTime = new Date(dateStr);
      const nowCurrentTime = new Date().getTime();
      let endtime = 0;
      const fullDay = startTime.getUTCDate();
      if(type === '年'){
        startTime.setDate(fullDay + timeValue*365)
        endtime = startTime;
      }
      if(type === '月'){
        startTime.setDate(fullDay + timeValue*31)
        endtime = startTime;
      }
      if(type === '日'){
        startTime.setDate(fullDay + timeValue)
        endtime = startTime;
      }
      const endCurrentTime = endtime.getTime();
      if(endCurrentTime <= nowCurrentTime) return '已过期'
      else{
        const cha = endCurrentTime - nowCurrentTime;
        const days = Math.ceil(cha / (24 * 3600 * 1000));
        return '剩余' + days + "天"
      }
    },
    //返回显示状态
    setTexts(t){
       if(t.state === 0) return '已冻结'
       else if(t.type == "product"){
          if(t.validity_term_state == "0") return '永久有效'
          else {
            return this.setTimeDays(t.buy_time, t.validity_term_unit, +t.validity_term_value)
          }
        }else return '永久有效'
    },
    //获取个人资料信息
    getMyselfProject() {
      this.getUserInfo().then(user => {
        if (user) {
          this.userUrl = user.head_img_url
          this.integrated = user.is_open_auth === 0 ? 1 : user.integrated
          this.getProductListForMyself().then(res => {
            if (res) {
            this.projectdata = res;
              if (!this.$route.query.id && !this.$route.query.liveid) {
                  this.$router.push({
                    name:"onlineStudy",
                    query:{
                      id:res[0].id
                    }
                  })
                }else{
                  if (Object.keys(this.$route.query).length == 0) {
                    this.message = res[0].title;
                  } else {
                    for (let i = 0; i < res.length; i++) {
                      if (this.$route.query.liveid) {
                         if (res[i].id == this.$route.query.liveid) {
                           if (res[i].type == 'live') {
                              this.message = res[i].title;
                              break;
                           }
                          }
                      }else{
                         if (res[i].id == this.$route.query.id) {
                          this.message = res[i].title;
                          break;
                        }
                      }
                    }
                  }
                }
            }
          });
        }else{
          this.islogin = true
        }
      })
    },
     gotoStudy(){
      this.$router.push({
        path:'/classRoom'
      })
    },
    handlego() {
      this.$router.push({
        name: "mydesc"
      });
    },
    //展示选择框
    changeProduct(){
      if (this.selectBar == true) {
          this.selectBar = false
          this.canScroll()
          this.target.style.overflow = "auto";
      }else{
          this.getMyselfProject();
          this.selectBar = true
          this.noScroll()
          this.target.style.overflow = "hidden";
      }
    },
    //选择课程点击
    changestudy(id,type){ 
      this.selectBar = false
      this.target.style.overflow = "auto";
      if (type == 'live') {
        this.$router.push({
          path:"/liveSingleStudy",
          query:{
            liveid:id
          }
        })
      }else{
        this.$router.push({
          path:"/myStudy",
          query:{
            id:id
          }
        })
      }
    },
    //关闭弹窗
    canselectBar() {
      this.selectBar = false;
      this.target.style.overflow = "auto";
    },
    //继续学习点击
    morestudy(id){
      if (this.integrated) {
        console.log(this.$config,'this.$config')
        this.$config.sendLogTypes(+this.percintdata.product_id, 0, 1)
        if (id == 1) {
          if (this.percintdata.last_study_curriculum_id) {
            this.$router.push({
              path: "/myStudyDetial",
              query: {
                currimid: this.percintdata.product_id,
                id:  this.percintdata.last_study_curriculum_id,
              }
            });
          }else{
            getMyselflist( this.$route.query.id ).then(res => {
              if (res.res_code == 1) {
                 this.$router.push({
                    path: "/myStudyDetial",
                    query: {
                      currimid: this.percintdata.product_id,
                      id: res.data[0].id,
                    }
                  });
              }
            });
          }
        }else{
          window.location.href = this.livedata.last_study_live_catalog_url
        }
      }else{
        alert("请完成个人认证！")
        this.$router.push({
          path: "/myself"
        });
      }
    },
    //获取继续学习信息
    getData(){
      if (this.$route.query.liveid) {
        getStudentLiveDetail(this.$route.query.liveid).then(res => {
          this.livedata = res.data
        })
      }else{
        getStudentProductDetail(this.$route.query.id).then(res => {
          this.percintdata = res.data
        })
      }
    }
  }
};
</script>
<style lang="less" scoped>
.block {
  height: 0.5rem;
}
.sel-text{
  float: right; 
  color: #8492a6; 
  font-size: .13rem;
  width:1.5rem;
  text-align: right;
  margin-right: 0.16rem;
}
.header-main {
  background: #ffffff;
  padding-top: 0.09rem;
  display: flex;
  padding-bottom: 0.09rem;
  box-shadow: 0 2px 4px 0 rgba(77, 173, 252, 0.15);
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 9999;
  align-items: center;
  p {
    display: block;
    margin: 0 auto;
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #333333;
    letter-spacing: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    width: 2rem;
  }
  .userheader {
    width: 0.32rem;
    height: 0.32rem;
    border-radius: 15px;
    border-radius: 15px;
    margin-left: 0.16rem;
  }
  .selectdown{
    width: 0.24rem;
    height: 0.24rem;
    margin-right: 0.16rem;
  }
}
 .selectbar{
    position: fixed;
    top: 0.5rem;
    width: 100%;
    border: 1px solid #F0F0F7;
    background: #ffffff;
    box-shadow: 0 6px 8px 0 rgba(0,0,0,0.10);
    border-radius: 4px;
    border-radius: 4px;
    padding-top: 0.25rem;
    .sel-title{
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #333333;
      letter-spacing: 1px;
      line-height: 0.2rem;
      width: 100%;
      text-align: left;
      margin-right: 0.1rem;
        overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap
    }
    .selectbar_single{
      display: flex;
      align-items: center;
      margin-bottom: 0.14rem;
      img{
        width: 0.177rem;
        height: 0.177rem;
        margin-left: 0.151rem;
        margin-right: 0.102rem;
      }
    }
  }
.selectbar_main{
      width: 100%;
      position: absolute;
      z-index:2000;
      background-color: rgba(0,0,0,0.5);
      overflow-y: scroll;
      -webkit-overflow-scrolling: touch;
      height: 14rem;
  }
  .blue{
    color: #239dff !important;
  }
.block {
  height: 0.5rem;
}
.contniu {
  height: 1.2rem;
  background: url("../assets/images/studyback.jpg") no-repeat;
  background-size: cover;
  padding-top: 0.24rem;
  .likebutton {
    display: flex;
    justify-content: center;
    width: 1.6rem;
    height: 0.36rem;
    background: #239eff;
    box-shadow: 0 2px 10px 0 rgba(77, 173, 252, 0.4);
    border-radius: 0.18rem;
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
  z-index: 2;
  height: 100%;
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