<template>
  <div id="app">
    <router-view/>
  </div>
</template>
<script>
export default {
  name: 'App',
  mounted(){
    if(IsHc) document.title = '联盟学习中心'
  }
}
</script>
<style lang="less">
.size{
  width: 100%;
  height: 100%;
}
html,body{
  .size;
}
#app {
  .size;
}
*{
    touch-action: pan-y;
}
</style>
