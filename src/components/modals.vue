<template>
    <div v-if="show" class="main">
    <transition name="fade">
        <div v-if="type == 'set-notes' || type == 'del-notes'" class="study-bottom">
          <div class="content" v-if="type == 'set-notes'">
            <div @click="edits" class="items">
              <img class="imgs" :src="noteEdit" />
              <p class="texts">编辑</p>
            </div>
             <div @click="selDeletes" style="margin-left:0.7rem" class="items">
              <img class="imgs" :src="noteDelete1" />
              <p class="texts">删除</p>
            </div>
          </div>
          <div v-if="type == 'del-notes'" class="del-content">
            <div @click="deletes" class="items2">
              <img class="del-img" :src="noteDelete2" />
              <span class="del-text">确认删除</span>
            </div>
          </div>
          <div @click="closeModal" class="cancel">取消</div>
        </div>
        <div class="m-study-score" v-else-if="type == 'study-score'">
          <p class="grey-medium1 m-title">{{title}}</p>
          <div style="height:calc(100% - 0.49rem);">
            <ScoreTable @score-result="scoreResult" @sClose="sClose" :isDisableScore="isDisableScore" :cataId="cataId" :scoreId="scoreId" :show="show" :scList="scList" :scInfo="scInfo"/>
          </div>
        </div>
        <div class="m-study-data" v-else-if="type == 'study-data' || type == 'RestrictedLearning'">
          <img style="width: .35rem" src="../assets/images/warn.jpg"/>
          <p class="study-data-text">{{title}}</p>
          <button class="study-data-btn" @click="gotIt">{{btnText}}</button>
        </div>
        <div :class="'m-' + type" class="perfect-modal" v-else-if="isShow()">
          <p v-if="type == 'perfect'" class="perfect-title">{{title}}</p>
          <div v-else>
            <p class="grey-medium1 m-title">{{title}}</p>
            <div class="m-content">
              <p class="code-title grey-medium1" v-if="type == 'code-agree'">报名条件</p>
              <div v-html="content"></div>
              <div v-if="type == 'code-agree'">
                <p style="margin-top: .2rem;" class="code-title grey-medium1">培训须知</p>
                <div class="enroll-agreement">
                  <span>本课程需签订</span>
                  <span @click="registrationAgree" class="registration-agree">培训须知</span>
                  <img @click="agreeChecked" class="m-selectpay" :src="isChecked ? selectPay : selectBlack" alt="">
                </div>
              </div>
            </div>
          </div>
          <div class="perfect-foot">
             <div @click="closeModal" class="p-cancel">取消</div>
             <button @click="confirm" class="p-btn">{{btnText}}</button>
          </div>
        </div>
        <div v-else-if="type == 'pay-success'">
          <div class="pay-view">
             <p class="pay-msg">{{message}}</p>
             <p class="pay-text">正在支付，请稍等...</p>
          </div>
        </div>
        <div v-else class="message">
          <span class="title" v-if="title">{{title}}</span>
          <img class="close" @click="closeModal" src="../assets/images/close2.png"/>
          <img class="imgs" :src="imgUrl" />
          <p class="text">{{message}}</p>
          <button v-if="last" @click="confirm" class="btn">{{btnText}}</button>
          <button v-if="back" @click="goBack" class="btn2">返回</button>
        </div>
    </transition>
    </div>
</template>
<script>
import noteEdit from '../assets/images/note-edit.png'
import noteDelete1 from '../assets/images/note-delete.png'
import noteDelete2 from '../assets/images/note-delete2.png'
import selectPay from '../assets/images/selectpay.png'
import selectBlack from '../assets/images/selectblack.png'
import ScoreTable from './score-table'
export default {
  components: { ScoreTable },
  props: {
      isDisableScore: {},
      scList: {},
      scInfo: {},
      scoreId: {},
      cataId: {},
      show: {
          type: Boolean,
          default: false
      },
      back: {
          type: Boolean,
          default: false
      },
      type:{
          type: String,
          default: ''
      },
      imgUrl: {},
      message: {},
      btnText: {
          type: String,
          default: ''
      },
      title: {
          type: String,
          default: ''
      },
      last:{
        type: Boolean,
        default:true
      },
      idsnumb:{
        type:Number,
        default:0
      },
      content: {},
      isChecked: {}
  },
  watch: {
    message(_new){
      console.log(_new,' PPP')
    }
  },
  data() {
    return {
      noteEdit, noteDelete1, noteDelete2, selectBlack, selectPay
    };
  },
  methods: {
    gotIt(){
      if(this.type == 'RestrictedLearning') this.$emit('gotit')
      this.closeModal()
    },
    scoreResult(d){
      this.$emit('score-result', d)
    },
    sClose(){
      this.closeModal()
    },
    isShow(){
      const ARR = ['perfect', 'registration-agree', 'code-agree']
      return ARR.includes(this.type)
    },
    deletes(){
      this.$emit('deletes')
    },
    edits(){
      this.$emit('edits')
    },
    selDeletes(){
      this.$emit('SelDeletes')
    },
    closeModal(){
      this.$emit('closeModal')
    },
    agreeChecked(){
      this.$emit('agreeChecked', this.isChecked)
    },
    registrationAgree(){
      this.$emit('registrationAgree')
    },
    goBack(){
       this.$router.push({
          path:"/myStudy",
          query:{
            id:this.$route.query.currimid
          }
        })
    },
    confirm(){
        this.closeModal()
        this.$emit('confirm')
    }
  }
};
</script>
<style scoped lang="less">
  .enroll-agreement{
    display: flex;
    align-items: center;
  }
 .m-selectpay{
    width: 0.18rem;
    height: 0.18rem;
    margin-left: .2rem;
  }
.registration-agree{
  font-family: PingFangSC-Regular;
  color: #2187FF;
  text-decoration: underline;
  margin-left: .1rem;
}
.code-title{
  height: .26rem;
  line-height: .26rem;
  margin-bottom: 0.1rem;
}
.m-title{
  height: .49rem;
  line-height: .49rem;
  text-align: center;
  border-bottom: 1px solid #f0f0f7;
}
.m-content{
  max-height: 4.6rem;
  min-height: 1rem;
  overflow: hidden;
  overflow-y: auto;
  padding: .16rem;
}
.m-perfect{
    width: 2.8rem;
}
.m-registration-agree, .m-code-agree, .m-study-score{
  width: 100%;
  position: absolute;
  bottom: 0;
}
.m-study-data{
  width: 2.8rem;
  background-color: #fff;
  padding: .2rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .study-data-text{
    margin: .2rem 0;
    font-size: .14rem;
  }
  .study-data-btn{
    .btn-size;
    background: #239EFF;
    color: #fff;
    font-size: 0.16rem;
  }
}
.m-study-score{
  background-color: #fff;
  height: 75%;
  display: flex;
  flex-direction: column;
}
.perfect-modal{
  background-color: #fff;
  .perfect-title{
    padding: .2rem;
    text-align: center;
    border-bottom: 1px solid #f0f0f7;
    font-family: PingFangSC-Regular;
    font-size: .16rem;
    color: #212121;
  }
  .p-btn-sty{
    flex: 1;
    height: .49rem;
    line-height: .49rem;
    text-align: center;
    font-family: PingFangSC-Regular;
    font-size: .16rem;
    background-color: #fff;
  }
  .perfect-foot{
    display: flex;
    border-top: 1px solid #f0f0f7;
    .p-cancel{
      .p-btn-sty;
      color: #6F808A;
      border-right: 1px solid #f0f0f7;
    }
    .p-btn{
      .p-btn-sty;
      color: #2187FF;
    }
  }
}
.close{
    position: absolute;
    top: .1rem;
    right: .1rem;
    width: .2rem;
    height: .2rem;
}
.main{
  position: fixed;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
  z-index: 2222;
  background: rgba(0,0,0,0.40);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap
}
.btn-size{
  width: 1.9rem;
  height: .32rem;
  border-radius: .05rem;
}
.study-bottom{
  width: 100%;
  min-height: 1rem;
  background-color: #fff;
  position: absolute;
  bottom: 0;
  border-top-left-radius: .1rem;
  border-top-right-radius: .1rem;
  .cancel{
    height: .49rem;
    line-height: .49rem;
    text-align: center;
    border-top: .01rem solid #f0f0f0;
    font-family: PingFangSC-Regular;
    font-size: .15rem;
    color: #212121;
  }
  .del-content{
    height: .69rem;
    display: flex;
    align-items: center;
    justify-content: center;
    .items2{
      display: flex;
      align-items: center;
      .del-imgs{
        width: .16rem;
        height: .18rem;
      }
      .del-text{
        margin-left: .1rem;
        font-family: PingFangSC-Regular;
        font-size: .15rem;
        color: #FB4053;
      }
    }
  }
  .content{
    height: 1.16rem;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .items{
      width: .5rem;
      display: flex;
      flex-direction: column;
      height: .77rem;
      .imgs{
        width: .5rem;
        height: .5rem;
      }
      .texts{
        margin-top: .1rem;
        font-family: PingFangSC-Regular;
        font-size: .12rem;
        color: #212121;
        text-align: center;
      }
    }
  }
}
.pay-view{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .pay-msg{
    color: #fff;
    font-size: .28rem;
    margin-bottom: 0.3rem;
  }
  .pay-text{
    color: #fff;
  }
}
.message {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0.01rem;
  border-radius: 0.1rem;
  width: 3.1rem;
  height: 3.1rem;
  font-size: 1vw;
  color:#000;
  background-color: #fff;
  z-index: 3333;
  border:1px solid #d2d2d2;
  .title{
      position: absolute;
      top: .01rem;
  }
  .imgs{
      margin-top: .2rem;
      width: 1.9rem;
  }
  .text{
      margin-top: .2rem;
      font-size: .13rem;
      font-size: .18rem;
  }
  .btn2{
      .btn-size;
      margin-top: .1rem;
      background: #fff;
      color: #239EFF;
      border: .01rem solid #239EFF;
      font-size: .16rem;
  }
  .btn{
      .btn-size;
      margin-top: .2rem;
      background: #239EFF;
      color: #fff;
      font-size: .16rem;
  }
}
.message-icon{
  margin-right:.5vw;
}
.message-text{
  text-align:left;
}
.fade-enter-active,
.fade-leave-active {
  transition: 0.3s ease-out;
}
.fade-enter {
  opacity: 0;
  transform: scale(1.2);
}
.fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>