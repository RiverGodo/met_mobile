<template>
  <div>
    <p class="p_middle">{{ second }}秒后自动返回网站首页</p>
   <div @click="backHome" class="error_botton">
      <img src="../../assets/images/error-page/error_back.png" alt="">
      <p>立即返回首页</p>
    </div>
 </div>
</template>
<script>
import './error.less'
export default {
  name: 'backBtnGroup',
  data () {
    return {
      second: 5,
      timer: null
    }
  },
  methods: {
    backHome () {
      this.$router.replace({
        path:"/"
      })
    },
    backPrev () {
      this.$router.replace({
        path:"/"
      })
    }
  },
  mounted () {
    this.timer = setInterval(() => {
      if (this.second === 0) this.backPrev()
      else this.second--
    }, 1000)
  },
  beforeDestroy () {
    clearInterval(this.timer)
    this.timer = null
  }
}
</script>
