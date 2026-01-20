<template>
 <div class="main500">
    <p class="title1">{{type == 'stop' ? '抱歉，当前机构已停用！' : '平台正在升级维护'}}</p>
    <img src="../../assets/images/error-page/errpage2.png" alt="">
    <p v-if="type != 'stop'" class="title2">我们的程序员正在挑灯建设维护中......</p>
    <p class="title3">敬请期待！</p>
  </div>
</template>
<script>
export default {
  props: { type: {} },
  name: 'error_500',
  data () {
    return {
    }
  }
}
</script>
<style lang="less">
  .main500{
    background-image: linear-gradient(180deg, #F6FBFF 0%, #E9F8FF 100%);
    width: 100%;
    height: 100%;
    img{
      width: 2.5rem;
      margin: 0 auto;
      display: block;
    }
    .title1{
      font-family: FZZDHJW--GB1-0;
      font-size: 0.26rem;
      color: #239EFF;
      letter-spacing: 0;
      text-align: center;
      margin-top: 0.91rem;
      margin-bottom: 0.563rem;
    }
    .title2{
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474C63;
      letter-spacing: 0;
      text-align: center;
      margin-top: 0.4rem;
    }
    .title3{
      margin-top: 0.15rem;
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474C63;
      letter-spacing: 0;
      text-align: center;
    }
  }
</style>
