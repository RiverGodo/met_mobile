<template>
    <div>
    <empty-msg v-if="student_product_state === 0" :emptyname="'此产品已冻结'"></empty-msg>
    <empty-msg v-else-if="haveproduct == false" :emptyname="'暂无线上培训课'" ></empty-msg>
    <div v-else >
       <div class="study-main">
       <div v-show="tabledata.length != 0" v-for="(item, index) in tabledata" :key="index" class="video-main">
          <div v-if="item.is_lock == false" style="display:flex;width:100%;">
            <img  class="video-avatar" :src="item.img_url" alt>
            <div v-if="item.total_section_count != 0" @click="goStudy(item.id,item.title)" class="lazyplay-main">
              <img class="lazyplay" src="../../../assets/images/playcenter.png" alt>
            </div>
            <div v-else @click="noClass()" class="lazyplay-main">
              <img class="lazyplay" src="../../../assets/images/playcenter.png" alt>
            </div>
            <div class="video-detial">
              <p v-if="item.total_section_count != 0" @click="goStudy(item.id,item.title)" class="title">{{item.title}}</p>
              <p v-else @click="noClass()" class="title">{{item.title}}</p>
              <div v-if="item.total_section_count != 0" class="progress">
                <div :style="{'width': item.seen_section_count/item.total_section_count*100 + '%'}"></div>
              </div>
              <div v-else class="progress">
                <div :style="{'width': 0*100 + '%'}"></div>
              </div>
              <div class="video-detial-end">
                <p
                  v-if="item.seen_section_count == 0 && item.seen_section_count != item.total_section_count"
                  class="detial detial-lock"
                >已学{{item.seen_section_count}}/{{item.total_section_count}}课时</p>
                <p
                  v-else-if="item.seen_section_count != 0 && item.seen_section_count != item.total_section_count"
                  class="detial"
                >已学{{item.seen_section_count}}/{{item.total_section_count}}课时</p>
                <p class="detial detial-lock" v-else-if="item.seen_section_count == 0 && item.total_section_count == 0">
                    已学0课时
                </p>
                <div style="display:flex;align-items: center;" v-else>
                  <img src="../../../assets/images/isdown.png" alt>
                  <p class="detial">已学{{item.total_section_count}}课时</p>
                </div>
                <div v-show="item.seen_section_count == item.total_section_count && item.total_section_count != 0" class="isstydu-text">
                    <p @click="checkScore(item.id)" v-if="item.is_comment === 1&&isScoreState" class="detial detial-lock">已评价</p>
                    <p @click="gotoScore(item.id)" v-if="item.is_comment === 0&&isScoreState" class="detial detial-lock" style="background: #F0F0F7;color: #6F808A;" >未评价</p>
                </div>
             </div>
            </div>
          </div>
          <div v-else style="display:flex;width:100%;">
            <img class="video-avatar" :src="item.img_url" alt>
            <div class="lazyplay-main">
              <img class="lazyplay" src="../../../assets/images/nodown.png" alt>
            </div>
            <div class="video-detial">
              <p class="title title-lock">{{item.title}}</p>
              <div class="progress">
             </div>
              <div class="video-detial-end">
                <div class="video-detial-lock">
                  <img src="../../../assets/images/islock.png" alt>
                </div>
             </div>
            </div>
          </div>
        </div>
      </div>
      <div v-show="homeworkdata.length != 0" class="homework_main">
        <div class="homework">
         <p>相关作业</p>
        </div>
       <div @click="noFunc(1)"  v-for="(homework, index2) in homeworkdata" :key="index2" class="homework_main_desc">
          <p class="homework_title">{{homework.homework_title}}</p>
          <p class="homework_class">所属课程：《{{homework.curriculum_title}}》</p>
        </div>
      </div>
      <div v-show="textdata.length != 0" class="homework_main">
        <div class="homework">
         <p>相关资料</p>
        </div>
       <div @click="noFunc(2)" v-for="(text, index3) in textdata" :key="index3" class="homework_main_desc">
          <p class="homework_title">{{text.department_title}}</p>
          <p class="homework_class">所属课程：《{{text.title}}》</p>
        </div>
      </div>
      <div v-show="scoreWindow" class="train_window">
        <div class="train_window_middle">
          <div class="train_window_top">
            <p>{{windowTitle}}</p>
            <img @click="scoreWindow = false" src="../../../assets/images/close2.png" alt="">
          </div>
          <div v-if="scoreState == 0" class="train_window_center">
            <train-score ref="trainscore" :type1Data="evaluateTit" :scoreType=1></train-score>
          </div>
          <train-echarts ref="trainechart" :chartName="traintitle" :chartTime="traintime" :chartDesc="question" v-else></train-echarts>
          <button v-if="scoreState == 0" @click="handleSingleScore()" class="train_window_btn">提交</button>
          <div class="block">
          </div>
        </div>
      </div>
      <div v-show="trainsuccess" class="train_success">
        <div class="train_success_top">
            <img src="../../../assets/images/successtrain.png" alt="">
            <p>评分成功！</p>
        </div>
     </div>
      <no-window ref="nowindow"></no-window>
    </div>
    </div>
</template>
<script>
import { getMyselflist,getList,getListtext,getStudentProductDetail } from "@/api/project";
import { mapActions, mapState } from "vuex";
import EmptyTemplate from "../../../components/empity.vue";
import TrainScore from "../../../components/trainScore.vue";
import TrainEcharts from "../../../components/trainEchart.vue";
import Cookies from 'js-cookie';
import noFuncWindow from "../../../components/noFuncWindow.vue";
export default {
     data() {
      return {
        evaluateTit: [],
        isScoreState: 0,
        student_product_state: null,
        tabledata: {},
        homeworkdata:{},
        textdata:{},
        percintdata:{},
        scoreWindow:false,
        scoreState:0,
        question:"",
        scores:"",
        traintitle:"",
        traintime:"",
        windowTitle:"课程评分",
        productsid:0,
        trainsuccess:false,
        haveproduct:false
      };
  },
  methods: {
    ...mapActions(["getProductListForMyself"]),
    //跳转到学习详情页
    goStudy(ids, title) {
      const {integrated, is_open_auth} = this.user_info
      const integratedSate = is_open_auth === 0 ? 1 : integrated
      console.log(integratedSate,'integratedSate', this.user_info);
      if (integratedSate) {
        if(+this.$route.query.id) this.$config.sendLogTypes(+this.$route.query.id, 0, 1)
        this.$router.push({
          path: "/myStudyDetial",
          query: {
            currimid: +this.$route.query.id,
            id: ids,
            currname: title
          }
        });
        sessionStorage.removeItem('STUDYTABPANE')
      }else{
        alert("请完成个人认证！")
        this.$router.push({
          path: "/checkMyself"
        });
      }
    },
    noClass(){
      alert("暂无课程章节")
    },
    getMyclass(){
        getMyselflist(this.$route.query.id).then(res => {
          if (res.res_code == 1) {
            this.tabledata = res.data;
            this.haveproduct = res.data.length > 0
          }
        });
    },
    getMyHomework(){
      getList(this.$route.query.id).then(res => {
        if (res.res_code == 1) {
            this.homeworkdata = res.data.data
        }
      })
    },
    getMyText() {
      getListtext(this.$route.query.id).then(res => {
        if (res.res_code == 1) {
            this.textdata = res.data.data
        }
      })
    },
    morestudy(){
      const {integrated, is_open_auth} = this.user_info
      const integratedSate = is_open_auth === 0 ? 1 : integrated
      if (integratedSate) {
        if(+this.$route.query.id) this.$config.sendLogTypes(+this.$route.query.id, 0, 1)
        if (this.percintdata.last_study_curriculum_id) {
          this.$router.push({
            path: "/myStudyDetial",
            query: {
              currimid: this.percintdata.last_study_curriculum_id,
              id: this.tabledata[0].id,
              currname: this.tabledata[0].title
            }
          });
          sessionStorage.removeItem('STUDYTABPANE')
        }else{
          this.$router.push({
            path: "/myStudyDetial",
            query: {
              currimid: this.tabledata[0].id,
              id: this.tabledata[0].id,
              currname: this.tabledata[0].title
            }
          });
          sessionStorage.removeItem('STUDYTABPANE')
        }
      }else{
        alert("请完成个人认证！")
        this.$router.push({
          path: "/myself"
        });
      }
    },
    getData(){
      //获取学生产品详情
      getStudentProductDetail(this.$route.query.id).then(r => {
        if(r.res_code == 1){
          this.percintdata = r.data
          this.student_product_state = r.data.product_base_info[0].student_product_state
          if(this.student_product_state !== 0)  this.getMyclass()
          this.isScoreState = r.data.product_base_info[0].evaluate_state
            if(this.isScoreState){
              this.evaluateTit = []
              PostData('product/getEvaluateByProduct',{ product_id: +this.$route.query.id }).then(res => {
                console.log(res,'rr');
                if(res.data.curriculum_evaluate.length == 5){
                  res.data.curriculum_evaluate.map((t) => {
                    this.evaluateTit.push({name: t.evaluate_content})
                  })
                }
              })
            }
          }
      })
    },
    //查看课程评分
    checkScore(id){
      for (let i = 0; i < this.tabledata.length; i++) {
        if (this.tabledata[i].id == id) {
          this.question = this.tabledata[i].comment
          this.scores = this.tabledata[i].scores
          this.traintitle = this.tabledata[i].title
          this.traintime = this.tabledata[i].comment_time
          setTimeout(() => {
              this.$refs.trainechart.drawLine(this.scores);
          }, 100);
          break;
        }
      }
      this.scoreState = 1
      this.windowTitle = "查看课程评分"
      this.scoreWindow = true
    },
    //提交评分
    handleSingleScore(){
      this.$refs.trainscore.handleSingleSend(this.productsid)
      if (Cookies.get("trainscore") == 1) {
          this.trainsuccess = true
          setTimeout(() => {
            this.trainsuccess = false
          }, 2000);
          this.scoreWindow = false
          this.getMyclass();
          this.$forceUpdate();
      }
    },
    gotoScore(id){
      this.scoreState = 0
      this.scoreWindow = true
      this.productsid = id
    },
    noFunc(type){
      this.$refs.nowindow.openWin(type)
      this.noScroll();
    },
    setInit(){
      this.getData()
      this.getMyHomework()
      this.getMyText()
    }
  },
  mounted() {
    if(+this.$route.query.id) this.setInit()
  },
  watch:{
    $route(_new){
      this.setInit()
    }
  },
  computed:{
    ...mapState({ user_info: state => state.user }),
  },
  components: {
    "empty-msg": EmptyTemplate,
    "train-score":TrainScore,
    "train-echarts":TrainEcharts,
    "no-window":noFuncWindow
  }
}
</script>
<style lang="less" scoped>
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
      width: 1.28rem;
      height: 0.72rem;
      max-width: 1.28rem;
      max-height: 0.72rem;
      min-width: 1.28rem;
      min-height: 0.72rem;
      margin-right: 0.15rem;
    }
    .video-detial {
      width: 100%;
      .title {
        margin-bottom: 0.2rem;
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #212121;
        letter-spacing: 0;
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
        align-items: center;
        img {
          width: 0.14rem;
          height: 0.14rem;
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
          width: 0.52rem;
          height: 0.14rem;
          font-size: 0.1rem;
          letter-spacing: 0.71px;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
      .isstu-lock {
        p {
          color: #b4b4b4;
          background: #f0f0f7;
        }
      }
      .progress {
        height: 0.05rem;
        background: #f6f6f6;
        border-width: 1px;
        border-color: #ffffff;
        border-style: solid;
        border-radius: 5px;
        margin-bottom: 0.09rem;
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
      width: 1.28rem;
      height: 0.72rem;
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
    font-size: 0.18rem;
    color: #141111;
    letter-spacing: 2px;
    line-height: 0.2rem;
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
  margin-top: 1.6rem;
  img {
    display: block;
    margin: 0 auto;
  }
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #b4b4b4;
    letter-spacing: 0;
    text-align: center;
    line-height: 0.14rem;
    margin-top: 0.17rem;
  }
  button {
    width: 2.5rem;
    height: 0.45rem;
    background: #239eff;
    border-radius: 24.5px;
    border-radius: 24.5px;
    font-family: PingFangSC-Regular;
    font-size: 17px;
    color: #ffffff;
    letter-spacing: 1px;
    text-align: center;
    display: block;
    margin: 0 auto;
    margin-top: 0.4rem;
  }
}
.studyTab{
  display: flex;
  justify-content: space-between;
  padding-left: 0.2rem;
  padding-right: 0.2rem;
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
  }
  .active{
    font-family: PingFangSC-Medium;
    font-size: 0.16rem;
    color: #474C63;
    letter-spacing: 0;
    line-height: 0.2rem;
  }
  .blue_end{
    width: 0.18rem;
    height: 0.02rem;
    background: #239EFF;
    border-radius: 12px;
    border-radius: 1.5px;
    margin: 0 auto;
  }
}
.train_window{
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  background: rgba(51,51,51,0.50);
  z-index: 9999;
  .train_window_middle{
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: #ffffff;
    height: 5rem;
    border-radius: 15px 15px 0px 0px;
   .train_window_center{
      overflow-y: auto;
      height: 5rem;
    }
    .train_window_top{
      display: flex;
      align-items: center;
      margin-top: 0.12rem;
      padding-bottom: 0.11rem;
      border-bottom: 1px solid #FAFAFA;
      p{
        font-family: PingFangSC-Regular;
        font-size: 0.18rem;
        color: #333333;
        letter-spacing: 1px;
        text-align: center;
        margin: 0 auto;
     }
      img{
        width: 0.12rem;
        height: 0.12rem;
        position: absolute;
        top: 0.2rem;
        right: 0.2rem;
      }
    }
  }
  .train_window_btn{
    width: 100%;
    height: 0.52rem;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: #239EFF;
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #FFFFFF;
    letter-spacing: 0;
    text-align: center;
  }
}
.train_success{
    width: 2.3rem;
    height: 1.1rem;
    background: #FFFFFF;
    box-shadow: 0 4px 10px 0 rgba(0,0,0,0.20);
    border-radius: 5px;
    border-radius: 5px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    z-index: 9999;
    .train_success_top{
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        img{
            width: 0.4rem;
            height: 0.4rem;
            margin-right: 0.1rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.2rem;
            color: #212121;
            letter-spacing: 0;
            text-align: justify;
            line-height: 0.18rem;
        }
    }
    .train_success_end{
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #239EFF;
            letter-spacing: 0;
            text-align: center;
            line-height: 0.4rem;
        }
    }
}
</style>
