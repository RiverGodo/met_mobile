<template>
    <div class="newsmian">
        <p class="newstitle">{{newsingle.title}}</p>
        <div class="newsdetial">
            <p>发布时间：</p>
            <p>{{newsingle.update_time}} &nbsp;</p>
       </div>
        <div class="newsdesc">
            <div class="newsdesc_top">
                <div class="long"></div>
                <div class="short"></div>
            </div>
            <p>{{newsingle.description}}</p>
            <div class="newsdesc_end">
                <div class="short"></div>
                <div class="long"></div>
            </div>
        </div>
        <div class="newshtml">
            <p v-html="newsingle.content">{{newsingle.content}}</p>
        </div>
    </div>
</template>

<script>
import { getNewsDetailWeb } from "@/api/project";
export default {
    data(){
        return{
            newsingle:{}
        }
    },
     methods:{
        getdata() {
             getNewsDetailWeb(this.$route.query.news_id).then(res => { 
                 this.newsingle = res.data[0]
             })
        }
    },
     mounted(){
        this.getdata()
    }
}
</script>

<style lang="less" scoped>
    .newstitle{
        font-family: PingFangSC-Medium;
        font-size: 0.2rem;
        color: #333333;
        letter-spacing: 0;
        text-align: justify;
        line-height: 0.3rem;
    }
    .newsdetial{
        display: flex;
        margin-top: 0.1rem;
        margin-bottom: 0.35rem;
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.12rem;
            color: #848D98;
            letter-spacing: 0;
            text-align: justify;
        }
    }
    .newsdesc{
        margin-bottom: 0.35rem;
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #666666;
            letter-spacing: 0;
            text-align: justify;
            line-height: 0.26rem;
            margin-top: 0.1rem;
            margin-bottom: 0.1rem;
        }
        .short{
            width: 0.24rem;
            height: 0.01rem;
            background: #f0f0f7;
            margin-top: 0.03rem;
        }
        .long{
            width: 0.44rem;
            height: 0.01rem;
            background: #f0f0f7;
            margin-top: 0.03rem;
        }
        .newsdesc_end{
            margin-left: auto;
            width: 0.44rem;
            .short{
                margin-left: auto;
            }
        }
    }
    .newsmian{
        margin-top: 0.2rem;
        margin-left: 0.2rem;
        margin-right: 0.2rem;
    }
    /deep/.newshtml{
        img{
            width: 100%;
        }
        p{
            font-size: 0.16rem !important;
        }
    }
</style>
