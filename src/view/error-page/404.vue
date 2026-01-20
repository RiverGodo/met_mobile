<template>
  <error-content code="404" desc="抱歉，没有找到页面君！" :src="src"/>
</template>

<script>
import error404 from '@/assets/images/error-page/error-404.png'
import errorContent from './error-content.vue'
export default {
  name: 'error_404',
  components: {
    errorContent
  },
  data () {
    return {
      src: error404
    }
  }
}
</script>
