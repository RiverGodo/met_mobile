<template>
  <div class="error-page">
    <div class="content-con">
      <div class="text-con">
       <p>{{ desc }}</p>
      </div>
      <img :src="src" alt="404">
      <back-btn-group class="back-btn-group"></back-btn-group>
    </div>
  </div>
</template>

<script>
import './error.less'
import backBtnGroup from './back-btn-group.vue'
export default {
  name: 'error_content',
  components: {
    backBtnGroup
  },
  props: {
    code: String,
    desc: String,
    src: String
  }
}
</script>
