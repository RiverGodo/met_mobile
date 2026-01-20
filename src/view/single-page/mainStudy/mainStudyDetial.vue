<template>
  <div class="stumDetial">
    <div class="sheader-main">
      <p @click="back" class="back">返回</p>
      <p>在线直播</p>
    </div>
    <img
      class="sheader-play"
      src="https://ss1.bdstatic.com/70cFvXSh_Q1YnxGkpoWK1HF6hhy/it/u=2181711937,4147085500&fm=26&gp=0.jpg"
      alt
    >
    <div class="sdetial-main">
      <p class="sdetial-number">在线人数12人</p>
      <div v-for="(item, index) in items" :key="index" class="sdetial-talk">
        <img
          class="sdetial-header"
          src="https://ss1.bdstatic.com/70cFvXSh_Q1YnxGkpoWK1HF6hhy/it/u=2181711937,4147085500&fm=26&gp=0.jpg"
          alt
        >
        <p class="talk-text">直播聊天内容xxxxx</p>
      </div>
      <div class="input-type">
        <input type="text" placeholder="输入框">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      items: [1, 2, 3]
    };
  },
  methods: {
    back() {
      this.$router.back(-1);
    }
  }
};
</script>

<style lang="less" scoped>
.stumDetial {
  background-color: #979797;
  height: 100%;
  .sheader-main {
    width: 100%;
    background: #333333;
    height: 3.4375rem;
    text-align: center;
    line-height: 3.4375rem;
    font-family: PingFangSC-Regular;
    font-size: 1.5625rem;
    color: #ffffff;
    letter-spacing: 0;
    .back {
      position: absolute;
      font-size: 1rem;
      left: 1rem;
    }
  }
  .sheader-play {
    width: 100%;
    height: 14.9375rem;
  }
  .sdetial-main {
    height: 100%;
    .sdetial-number {
      margin-top: 0.5rem;
      width: 96%;
      text-align: right;
      font-family: PingFangSC-Regular;
      font-size: 0.875rem;
      color: #ffffff;
      letter-spacing: 0;
    }
    .sdetial-talk {
      display: flex;
      margin-top: 1.1875rem;
      .sdetial-header {
        border-radius: 50%;
        width: 2.75rem;
        height: 2.75rem;
        background-color: #d8d8d8;
        margin-left: 1.5625rem;
        margin-right: 0.8125rem;
      }
      .talk-text {
        line-height: 2.75rem;
        font-family: PingFangSC-Regular;
        font-size: 0.875rem;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
    .input-type{
        position: fixed;
        width: 100%;
        height: 2.75rem;
        bottom: 1rem;
        input{
            display: block;
            margin: 0 auto;
            width: 90%;
            height: 100%;
            background: #FFFFFF;
            border: 1px solid #979797;
            border-radius: 2px;
            padding-left: 1.3125rem;
            font-family: PingFangSC-Regular;
            font-size: 0.875rem;
            color: #333333;
            letter-spacing: 0;
        }
    }
  }
}
</style>