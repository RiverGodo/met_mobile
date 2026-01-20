<template>
    <div class="menubar">
        <div v-for="(item, index) in menuListPersonal" :key="index" class="menubar_main">
            <div v-if="item.routerName == 'health-index'&&hc">
               <a class="tabbar" :href="healthUrl">
                   <img class="item-img" v-if="$route.name == item.routerName || $route.name == item.routerName1 || $route.name == item.routerName2 || $route.name == item.routerName3 || $route.name == item.routerName4" :src="item.imgb" alt="">
                   <img class="item-img" v-else :src="item.imga" alt="">
                   <p style="color:#4DADFC" v-if="$route.name == item.routerName || $route.name == item.routerName1 || $route.name == item.routerName2 || $route.name == item.routerName3 || $route.name == item.routerName4"> {{item.name}}</p>
                   <p v-else>{{item.name}}</p>
                </a>
            </div>
            <div v-else>
                 <router-link class="tabbar" :to="{name: item.routerName, query:{id:$route.query.id}}">
                   <img :class="hc&&index == 1 ? 'item-img-re': 'item-img'" v-if="$route.name == item.routerName || $route.name == item.routerName1 || $route.name == item.routerName2 || $route.name == item.routerName3 || $route.name == item.routerName4" :src="item.imgb" alt="">
                   <img :class="hc&&index == 1 ? 'item-img-re': 'item-img'" v-else :src="item.imga" alt="">
                   <p style="color:#4DADFC" v-if="$route.name == item.routerName || $route.name == item.routerName1 || $route.name == item.routerName2 || $route.name == item.routerName3 || $route.name == item.routerName4"> {{item.name}}</p>
                   <p v-else>{{item.name}}</p>
                </router-link>
            </div>
        </div>
    </div>
</template>
<script>
import index from "../assets/images/index.png"
import index2 from "../assets/images/index2.png"
import find from "../assets/images/find.png"
import find2 from "../assets/images/find2.png"
import study from "../assets/images/study.png"
import study2 from "../assets/images/study2.png"
import myself from "../assets/images/myself.png"
import myself2 from "../assets/images/myself2.png"
import news from "../assets/images/news.png"
import news2 from "../assets/images/news2.png"
import healthUrl from '_conf/healthUrl'
import recommend from '../assets/hc/recommend.png'
import recommendActive from '../assets/hc/recommend-active.png'
export default {
 data(){
     return{
         healthUrl,
     }
 },
 computed: {
     hc(){
         return IsHc
     },
     menuListPersonal(){
         let arr = [
            {
                name: "首页",
                routerName: "index",
                routerName1:"index",
                routerName2:"index",
                routerName3:"index",
                routerName4:"index",
                imga:index,
                imgb:index2,
            }, 
            {
                name:"课程",
                routerName:"classRoom",
                routerName1:"classRoom",
                routerName2:"classRoom",
                routerName3:"classRoom",
                routerName4:"classRoom",
                imga:find,
                imgb:find2
            },
            {
                name:"学习",
                routerName:"onlineStudy",
                routerName1:"hounerStudy",
                routerName2:"scoreStudy",
                routerName3:"liveStudy",
                routerName4:"offlineStudy",
                imga:study,
                imgb:study2
            },
            {
                name: '账号',
                routerName: "myself",
                routerName1:"myself",
                routerName2:"myself",
                routerName3:"myself",
                routerName4:"myself",
                imga:myself,
                imgb:myself2
            }
        ]
         if(IsHc){
            arr[0].routerName = 'health-index'
            arr[0].routerName1 = 'health-index'
            arr[0].routerName2 = 'health-index'
            arr[0].routerName3 = 'health-index'
            arr[0].routerName4 = 'health-index'
            arr.splice(1, 0,  {
                name: "推荐",
                routerName: "index",
                routerName1:"index",
                routerName2:"index",
                routerName3:"index",
                routerName4:"index",
                imga:recommend,
                imgb:recommendActive,
            })
         }else {
           arr.splice(2, 0,  {
                name:"资讯",
                routerName:"newsDetial",
                routerName1:"newsDetial",
                routerName2:"newsDetial",
                routerName3:"newsDetial",
                routerName4:"newsDetial",
                imga:news,
                imgb:news2
            })
         }
         return arr
     }
 },
 mounted(){
}
}
</script>
<style lang="less" scoped>
.menubar{
    position: fixed;
    bottom: 0;
    width: 100%;
    border-top: 1px solid #dddddd;
    display: flex;
    justify-content: space-around;
    font-family: PingFangSC-Regular;
    font-size: 0.1rem;
    color: #B8BBBF;
    letter-spacing: 0;
    text-align: center;
    background: #ffffff;
    z-index: 2;
    .menubar_main{
        padding-top: 0.05rem;
        padding-bottom: 0.05rem;
        -webkit-tap-highlight-color:rgba(255,255,255,0);
        .item-img{
            width: 0.3rem;
            height: 0.3rem;
        }
        .item-img-re{
            width: 0.24rem;
            height: 0.24rem;
            margin-top: 0.03rem;
            margin-bottom: 0.03rem;
        }
        .tabbar{
            font-family: PingFangSC-Regular;
            font-size: 0.1rem;
            color: #B8BBBF;
            letter-spacing: 0;
            text-align: center;
        }
    }
}
</style>
