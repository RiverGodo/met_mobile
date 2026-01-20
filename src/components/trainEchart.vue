<template>
  <div>
    <div class="typeEchart">
      <div class="radarmap_middle">
        <div class="radarmap_middle_top">
          <p class="title">{{chartName}}</p>
          <p class="time">{{chartTime}}</p>
        </div>
        <div id="myCharts" :style="{width: '3.8rem', height: '2.5rem', margin:'0 auto'}"></div>
        <div v-show="chartDesc" class="radarmap_end">
          <p class="title">其他意见/建议：</p>
          <p class="desc">{{chartDesc}}</p>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import myCharts from "echarts";
export default {
  data() {
    return {
   };
  },
  methods:{
    drawLine(scores) {
      // 基于准备好的dom，初始化echarts实例
      let myChart = myCharts.init(document.getElementById("myCharts"));
      window.onresize = myChart.resize;
      // 绘制图表
      myChart.setOption({
        color: "rgba(35,158,255,0.40)",
        width: "auto",
        height: "auto",
        radar: {
          name:{
             formatter: (text) => {
                text = text.replace(/\S{6}/g, function(match) {
                    return match + '\n'
                })
                return text
            },
          },
          splitNumber:4,
          indicator: [
            { text: "总体满意度", max: 100 },
            { text: "课件质量", max: 100 },
            { text: "对工作帮助性", max: 100 },
            { text: "线下课安排合理性", max: 100 },
            { text: "线上课安排合理性", max: 100 }
          ],
        radius: 100,
        center: ["47%", "56%"],
        axisLine: {
                lineStyle: {
                    color: 'rgba(240,240,247,1)',
                    },
            },
        splitLine : {
            show : true,
            lineStyle : {
                width : 1,
                color : 'rgba(240,240,247,1)', // 设置网格的颜色
            },
        },
        splitArea : {
          areaStyle:{
            color:['rgba(252,252,253,1)','rgba(250,250,250,1)']
          }
        }
        },
        textStyle:{
            fontSize:13,
            color:'#474C63'
        },
        series: {
          type: "radar",
          tooltip: {
            trigger: "item"
          },
          itemStyle: { normal: { areaStyle: { type: "default" } } },
          data: [
            {
              value: scores.length == 5 ? [scores[4].score > 100 ? 0:scores[4].score, scores[3].score > 100 ? 0:scores[3].score, scores[2].score > 100 ? 0:scores[2].score, scores[1].score > 100 ? 0:scores[1].score, scores[0].score > 100 ? 0:scores[0].score] : [0,0,0,0,0] ,
              itemStyle: {
                    normal: {
                        color: 'rgba(35,158,255,0.4)'
                    },
                },
            }
          ]
        },
     });
    }
  },
  props: {
    scoreType: Number,
    default: 1,
    chartName: String,
    chartTime: String,
    chartDesc: String,
    required: true
  }
};
</script>
<style lang="less" scoped>
.typeEchart {
  width: 100%;
}
.radarmap_middle {
  .radarmap_middle_top {
    margin-top: 0.19rem;
    margin-left: 0.15rem;
    margin-right: 0.15rem;
    .title {
      font-family: PingFangSC-Regular;
      font-size: 0.18rem;
      color: #333333;
      letter-spacing: 0;
      line-height: 0.18rem;
      border-left: 3px solid #239eff;
      padding-left: 0.05rem;
   }
    .time {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #b4b4b4;
      letter-spacing: 0;
      line-height: 0.14rem;
      margin-top: 0.15rem;
      margin-bottom: 0.13rem;
    }
  }
  .radarmap_end {
    margin-left: 0.15rem;
    margin-right: 0.15rem;
    .title {
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #333333;
      letter-spacing: 0;
      line-height: 0.16rem;
      border-left: 3px solid #239eff;
      padding-left: 0.05rem;
      margin-top: 0.37rem;
    }
    .desc {
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #212121;
      letter-spacing: 0;
      line-height: 0.28rem;
      margin-top: 0.1rem;
      margin-left: 0.08rem;
    }
  }
}
</style>
