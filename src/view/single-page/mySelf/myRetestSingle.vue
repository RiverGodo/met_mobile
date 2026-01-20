<template>
   <div id="success" class="message">
       <div class="header-main">
            <img @click="goback" src="../../../assets/images/goback2.png" alt>
            <p>验证成功</p>
        </div>
        <img class="back" src="../../../assets/images/personsuccess.png" alt="">
        <p>身份验证成功！</p>
    </div>
</template>
<script>
import { getVerifyResult } from "@/api/project";
export default {
    data() {
        return{
       }
    },
    methods:{
        goback(){
            this.$router.push({
                path:"/myStudyDetial",
                query:{
                    currimid:this.$route.query.currimid,
                    id:this.$route.query.id,
                    currname:this.$route.query.currname,
                    check:1
                }
            })
        }
    },
    mounted(){
         getVerifyResult().then(res => {
                if (res.res_code == 1) {
                }
            }) 
    }
}
</script>
<style lang="less" scoped>
    .message .back{
        width: 2.65rem;
        height: 2.19rem;
        display: block;
        margin: 0 auto;
        margin-top: 1rem;
    }
    .message p{
        font-family: PingFangSC-Regular;
        font-size: 0.2rem;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.16rem;
    }  
    .header-main {
        background-image: linear-gradient(90deg, #02AAFF 0%, #0288FE 100%);
        box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
        padding-top: 0.16rem;
        display: flex;
        padding-bottom: 0.11rem;
        position: fixed;
        width: 100%;
        top: 0;
        p {
            display: block;
            margin: 0 auto;
            color: #ffffff;
            font-family: PingFangSC-Medium;
            font-size: 0.14rem;
            letter-spacing: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            width: 2rem;
        }
        img {
            width: 0.08rem;
            height: 0.13rem;
            position: absolute;
            left: 0.16rem;
            top: 0.18rem;
        }
    }
</style>
