<template>
  <div>
    <div style="width:100%;height:0.47rem"></div>
    <userHeaders :message="headermsg"></userHeaders>
   <myStudy v-show="study"></myStudy>
    <mainStudys v-show="mainstudy"></mainStudys>
    <offlineStudy v-show="offlinestudy"></offlineStudy>
  </div>
</template>

<script>
import userHeaders from '../../../components/user-header.vue'
import myStudy from '../myStudy/myStudy.vue'
import mainStudys from '../mainStudy/mainStudy.vue'
import offlineStudy from '../myStudy/offlineStudy.vue'
export default {
  name: 'home',
  data(){
    return{
      study:true,
      mainstudy:false,
      offlinestudy:false,
      active1:'color:#3daaff',
      active2:'color:#333333',
      active3:'color:#333333',
      headermsg:"线上培训",
    }
  },
  methods:{
    selfStudy(){
      this.study = true,
      this.mainstudy = false,
      this.offlinestudy = false,
      this.active1 = 'color:#3daaff',
      this.active2 = 'color:#333333',
      this.active3 = 'color:#333333'
    },
    mainStudy(){
      this.study = false,
      this.mainstudy = true,
      this.offlinestudy = false,
      this.active1 = 'color:#333333',
      this.active2 = 'color:#3daaff',
      this.active3 = 'color:#333333'
    },
    offlineStudy(){
      this.offlinestudy = true,
      this.study = false,
      this.mainstudy = false,
      this.active1 = 'color:#333333',
      this.active2 = 'color:#333333',
      this.active3 = 'color:#3daaff'
    }
  },
  components:{
    userHeaders,
    myStudy,
    mainStudys,
    offlineStudy
  }
}
</script>

<style lang="less" scoped>
.view-tab{
  height: 0.53rem;
  background: #FFFFFF;
  border-bottom: 1px solid #979797;
  justify-content: space-around;
  text-align: center;
  span{
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #333333;
    letter-spacing: 0;
    line-height: 0.54rem;
    cursor: pointer;
  }
}
</style>
