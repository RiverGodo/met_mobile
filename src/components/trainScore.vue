<template>
  <div>
    <div v-if="scoreType == 1" class="train_type1">
      <div class="score_train_middle" v-if="type1Data&&type1Data.length>0">
        <div v-for="(item, index) in type1Data" :key="index" class="score_train_middle_select">
          <p>{{index+1}}. {{item.name}}：</p>
          <div class="score_input">
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio4'" type="radio" />
            <label :for="index+1+'radio4'">
              <span>优秀</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio3'" type="radio" />
            <label :for="index+1+'radio3'">
              <span>良好</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio2'" type="radio" />
            <label :for="index+1+'radio2'">
              <span>一般</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio1'" type="radio" />
            <label :for="index+1+'radio1'">
              <span>差</span>
            </label>
          </div>
        </div>
        <div class="score_train_end">
          <p>其他意见/建议：</p>
          <textarea id="textareare" v-model="textarea" placeholder="您的评价有助于我们做出更好的内容～" type="text"></textarea>
       </div>
      </div>
    </div>
    <div v-else class="train_type2">
      <div class="score_train_middle" v-if="type2Data&&type2Data.length>0">
        <div v-for="(item, index) in type2Data" :key="index" class="score_train_middle_select">
          <p>{{index+1}}. {{item.name}}：</p>
          <div class="score_input">
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio4'" type="radio" />
            <label :for="index+1+'radio4'">
              <span>优秀</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio3'" type="radio" />
            <label :for="index+1+'radio3'">
              <span>良好</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio2'" type="radio" />
            <label :for="index+1+'radio2'">
              <span>一般</span>
            </label>
            <input class="scoreinput" :name="'radio'+index" :id="index+1+'radio1'" type="radio" />
            <label :for="index+1+'radio1'">
              <span>差</span>
            </label>
          </div>
        </div>
        <div class="score_train_end">
          <p>其他意见/建议：</p>
          <textarea id="textareare" class="score-textareare" v-model="textarea" placeholder="您的评价有助于我们做出更好的内容～" type="text"></textarea>
       </div>
      </div>
    </div>
 </div>
</template>
<script>
import { getScore, scoreTask } from "@/api/mySelf";
import Cookies from "js-cookie";
export default {
  data() {
    return {
      score: [],
      textarea: "",
    };
  },
  props: {
    scoreType: Number,
    default: 1,
    type1Data: {
      type: Array,
      default: () => []
    },
    type2Data: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    //完善评分
    handleSend() {
      var inputs = document.getElementsByClassName("scoreinput");
      let score = [];
      for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) {
          let admber = {};
          admber.type = parseInt(inputs[i].id.slice(0, 1));
          admber.score = parseInt(inputs[i].id.slice(6, 7) * 25);
          score.push(admber);
        }
      }
      let comments = document.getElementById("textareare").value;
      if (score.length == 5) {
        Cookies.set("trainscore",1)
        scoreTask(this.$route.query.id, score, comments).then(res => {
          if (res.res_code == 1) {
          } else {
            console.log(res);
          }
        });
      }else{
        alert("请完善评分！")
        Cookies.set("trainscore",0)
      }
    },
    handleSingleSend(ids) {
      var inputs = document.getElementsByClassName("scoreinput");
      let score = [];
      for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) {
          let admber = {};
          admber.type = parseInt(inputs[i].id.slice(0, 1));
          admber.score = parseInt(inputs[i].id.slice(6, 7) * 25);
          score.push(admber);
        }
      }
      let comments = document.getElementById("textareare").value;
      if (score.length == 5) {
        Cookies.set("trainscore",1)
        getScore(ids, score, comments).then(res => {
          if (res.res_code == 1) {
          } else {
            console.log(res);
          }
        });
      }else{
        alert("请完善评分！")
        Cookies.set("trainscore",0)
      }
    }
  }
};
</script>
<style lang="less" scoped>
.score-textareare{
  line-height: .28rem;
  padding: .1rem;
}
.score_train_middle {
  margin-top: 0.19rem;
  margin-left: 0.15rem;
  margin-right: 0.15rem;
  .score_train_middle_select {
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #333333;
      letter-spacing: 0;
      line-height: 0.16rem;
      margin-bottom: 0.2rem;
    }
    .score_input {
      display: flex;
      align-items: baseline;
      margin-left: 0.16rem;
      margin-bottom: 0.25rem;
      input {
        cursor: pointer;
      }
      label {
        font-family: PingFangSC-Regular;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        line-height: 0.16rem;
        margin-left: 0.1rem;
        margin-right: 0.2rem;
        cursor: pointer;
      }
    }
  }
}
.score_train_end {
  margin-bottom: 1rem;
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #333333;
    letter-spacing: 0;
    line-height: 0.16rem;
    margin-bottom: 0.15rem;
  }
  textarea {
    background: #ffffff;
    border: 1px solid #dddddd;
    box-shadow: inset 0 1px 4px 0 rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    border-radius: 4px;
    width: 96%;
    height: 0.8rem;
    font-size: 0.14rem;
    padding-left: 0.1rem;
    padding-top: 0.1rem;
  }
  button {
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
    margin-bottom: 0.22rem;
    background: #239eff;
    border-radius: 24.5px;
    border-radius: 24.5px;
  }
}
</style>
