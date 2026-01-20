<template>
    <div>
        <router-view/>
        <selectBar></selectBar>
    </div>
</template>

<script>

import selectBar from '../../../components/selectBar.vue'
export default {
  data(){
    return{
      headermsg:"首页",
    }
  },
  components:{
    selectBar
  },
}
</script>

<style>
</style>
