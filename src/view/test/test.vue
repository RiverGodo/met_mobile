<template>
    <div class="wrap">
   <ly-tab
    v-model="selectedId"
    :items="items"
    @change="change"
    :options="options">
</ly-tab>
</div>
</template>

<script>
export default {
  data () {
    return {
      selectedId: 0,
      items: [
        {label: '课程反馈'},
        {label: '线上培训'},
        {label: '在线直播'},
        {label: '在线直播'},
        {label: '在线直播'},
        {label: 'iOS'},
        {label: '产品'},
        {label: '人工智能'},
        {label: '设计'}
      ],
      options: {
        activeColor: '#239eff'
        // 可在这里指定labelKey为你数据里文字对应的字段
      },
    }
  },
  methods:{
      change(item,type){
          console.log(item,type);
     }
  }
}
</script>

<style lang="less" scoped>

</style>

