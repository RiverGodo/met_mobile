<template>
    <div>
        <div class="class_main_aboutus">
            <div v-for="(news, index3) in newslist" :key="index3" @click="gobuy(news.id)" class="about_us new-lists">
                <p class="title">{{news.title}}</p>
                <p class="about_us_end">{{news.tit}}</p>
                <img :src="news.img_url" alt>
            </div>
        </div>
        <div class="block">
       </div>
    </div>
</template>
<script>
import {
  getNewsListWeb
} from "@/api/project";
    export default {
        data() {
            return {
                newslist: {},
            }
        },
        methods:{
            getData(){
                //行业资讯--列表(前台)
                getNewsListWeb().then(res => {                    
                    this.newslist = res.data.data;
                    if(this.newslist.length>0){
                        const WID = document.documentElement.getBoundingClientRect().width
                        const rem = WID*100/375
                        const size = Number.parseInt(((WID - 0.32*rem) * 2 - (0.2*rem))/(0.15*rem))
                        console.log(size,'size')
                        this.newslist.map(t => {
                            t.tit = t.description.includes('（') ? t.description.slice(0, size - 1) + '...' : t.description.slice(0, size) + '...'
                        })
                    }
                });
            },
            gobuy(id) {
                this.$router.push({
                    path: "/newsDesc",
                    query: {
                    news_id: id
                    }
                });
            }
        },
        mounted(){
            this.getData();
        }
    }
</script>
<style lang="less" scoped>
    .class_main_aboutus {
    margin-left: 0.16rem;
    margin-right: 0.16rem;
    p {
      font-family: PingFangSC-Medium;
      font-size: 16px;
      color: #333333;
      letter-spacing: 0;
      text-align: justify;
    }
    .about_us {
      padding-top: 0.2rem;
      padding-bottom: 0.1rem;
      .title{
        font-family: PingFangSC-Medium;
        font-size: 0.18rem;
        color: #212121;
        letter-spacing: 0;
        line-height: 0.28rem;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .about_us_end{
        font-family: PingFangSC-Regular;
        font-size: 0.15rem;
        color: #6F808A;
        letter-spacing: 0;
        line-height: 0.24rem;
        padding-top: 0.1rem;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        display: -o-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        -o-line-clamp: 2;
        -o-box-orient: vertical;
      }
      img{
          width: 100%;
          padding-top: 0.1rem;
      }
    }
  }
  .block {
  height: 0.5rem;
}
</style>