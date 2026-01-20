<template>
    <div>
        <empty-msg v-if="isScoreState === 0" emptyname="不需要评价"></empty-msg>
        <div v-if="isScoreState === 1">
            <empty-msg v-show="couldScore == 0" :emptyname="'请先完成所有课程再来评价哦～'"></empty-msg>
            <train-score :type2Data="evaluateTit" ref="trainscore" v-show="couldScore == 1 && isTraining == 0" :scoreType=2></train-score>
            <button v-show="couldScore == 1 && isTraining == 0" @click="handleScore()" class="send_score">提交</button>
            <train-echarts ref="trainechart" :chartName="traintitle" :chartTime="traintime" :chartDesc="question" v-show="couldScore == 1 && isTraining == 1" ></train-echarts>
            <div v-show="trainsuccess" class="train_success">
                <div class="train_success_top">
                    <img src="../../../assets/images/successtrain.png" alt="">
                    <p>评分成功！</p>
                </div>
           </div>
            <div class="block"></div>
        </div>
    </div>
</template>
<script>
import { getStudentProductDetail } from "@/api/project";
import TrainScore from "../../../components/trainScore.vue";
import TrainEcharts from "../../../components/trainEchart.vue";
import EmptyTemplate from "../../../components/empity.vue";
import { getProdcutScore } from "@/api/mySelf"
import Cookies from 'js-cookie'
export default {
data(){
    return{
        isScoreState: 0,
        evaluateTit: [],
        question: "",
        traintime:"",
        traintitle:"",
        isTraining:0,
        scores:[],
        couldScore:0,
        trainsuccess:false
    }
},
methods:{
    getData2(){
      getStudentProductDetail(this.$route.query.id).then(r => {
        this.isScoreState = r.data.product_base_info[0].evaluate_state
        if(this.isScoreState){
          this.evaluateTit = []
          //获取学生产品详情
          PostData('product/getEvaluateByProduct',{ product_id: +this.$route.query.id }).then(res => {
            if(res.data.product_evaluate.length == 5){
              res.data.product_evaluate.map((t) => {
                this.evaluateTit.push({name: t.evaluate_content})
              })
            }
          })
        }
      })
    },
    getData(){
      //产品--获取学生产品评价信息（前台） 
        getProdcutScore(this.$route.query.id).then(res => {
          if (res.res_code == 1) {
            this.couldScore = res.data.could_score    
            this.isTraining = res.data.is_comment
            this.scores = res.data.scores
            this.question = res.data.comment
            this.traintime = res.data.comment_time
            this.traintitle = res.data.product_title
            if(this.$refs.trainechart) this.$refs.trainechart.drawLine(this.scores);
          }else{
            console.log(res);
          }
      })
    },
    handleScore(){
        this.$refs.trainscore.handleSend()
        if (Cookies.get("trainscore") == 1) {
            this.trainsuccess = true
            this.getData()
            this.$forceUpdate()
            setTimeout(() => {
                this.trainsuccess = false
            }, 2000);
        }
    }
},
mounted(){
    if(+this.$route.query.id){
        this.getData()
        this.getData2()
    }
},
components: {
    "empty-msg": EmptyTemplate,
    "train-score":TrainScore,
    "train-echarts":TrainEcharts
  }
}
</script>
<style lang="less" scoped>
   .block {
  height: 0.5rem;
}
.send_score {
    border-radius: 2px;
    border-radius: 2px;
    font-family: PingFangSC-Medium;
    font-size: 0.17rem;
    color: #ffffff;
    letter-spacing: 0;
    text-align: center;
    width: 3.45rem;
    height: 0.45rem;
    display: block;
    margin: 0 auto;
    background: #239eff;
    border-radius: 24.5px;
    border-radius: 24.5px;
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
