<template>
    <div class="aboutus">
        <img :src="imgUrl" alt="">
        <p>{{title}}</p>
        <div class="aboutus_main" v-for="(item, index) in tabledata" @click="goPush(item.routers)" :key="index">
            <p>{{item.name}}</p>
            <img src="../../../assets/images/usergo.png" alt="">
        </div>
    </div>
</template>

<script>
import hcImg from '../../../assets/hc/hc-logo.png'
export default {
    data(){
        return{
            tabledata:[
                {
                    name:"关于我们",
                    routers:"aboutus"
                },
                {
                    name:"九划教育",
                    routers:"jiuhua"
                },
                {
                    name:"服务条款",
                    routers:"line"
                },
                {
                    name:"隐私声明",
                    routers:"list"
                },
                {
                    name:"使用说明",
                    routers:"use"
                }
            ]
        }
    },
    computed: {
        hc(){
            return IsHc
        },
        title(){
            return this.hc ? '联盟学习中心' :  sessionStorage.getItem('$organizationTitle')
        },
        imgUrl(){
            return this.hc ? hcImg : sessionStorage.getItem('$organizationImg')
        }
    },
    methods:{
        goPush(names){
            this.$router.push({
                name:"Us",
                query:{
                    name:names
                }
            })
        }
    }
}
</script>

<style lang="less" scoped>
    .aboutus{
        img{
            width: 1rem;
            height: 1rem;
            display: block;
            margin: 0 auto;
            padding-top: 0.8rem;
            margin-bottom: 0.2rem;
        }
        p{
            text-align: center;
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #848D98;
            letter-spacing: 0;
            text-align: center;
            line-height: 0.2rem;
            margin-bottom: 0.6rem;
        }
        .aboutus_main{
            height: 0.52rem;
            display: flex;
            align-items: center;
            padding-left: 0.17rem;
            padding-right: 0.16rem;
            border-bottom: 1px solid #E8E8E8;
            img{
                width: 0.06rem;
                height: 0.1rem;
                margin: 0;
                margin-left: auto;
                padding-top: 0;
            }
            p{
                text-align: left;
               margin-bottom: 0;
            }
        }
    }
</style>
