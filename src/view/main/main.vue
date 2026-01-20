<template>
<div class="main">
   <keep-alive >
     <router-view :key="$route.fullPath"/>
  </keep-alive>
</div>
</template>
<script>
import './main.less'
import {mapActions} from 'vuex'

export default {
  name: 'Main',
  data () {
    return {
    }
  },
  methods: {
    ...mapActions(['handleLogOut']),
    handleClick() {
      this.$Message({ message: "退出", duration: 1000 });
      this.handleLogOut().then(() => {
        this.$router.push({
          name: 'login'
        })
     })
    },
  },
  mounted () {
  }
}
</script>
