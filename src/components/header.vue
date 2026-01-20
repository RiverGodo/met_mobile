<template>
    <div class="main-headers">
        <div v-if="hc">
            <img class="loginlogo2" src="../assets/hc/hc-logo.png" alt="">
            <p class="logotitle">联盟学习中心</p>
        </div>
        <div v-else>
            <img class="loginlogo" :src="imgUrl" alt="">
            <p class="logotitle">{{title}}</p>
        </div>
    </div>
</template>
<script>
    export default {
        computed:{
            hc(){
                return IsHc
            },
            title(){
                return sessionStorage.getItem('$organizationTitle')
            },
            imgUrl(){
                return sessionStorage.getItem('$organizationImg')
            }
        },
    }
</script>
<style lang="less" scoped>
    .main-headers{
        .logo{
            margin: 0 auto;
            padding-top: 0.3rem;
            text-align: center;
            display: flex;
            position: relative;
        }
        .loginlogo{
            width: 0.52rem;
            .logo;
        }
        .loginlogo2{
            height: 0.52rem;
            .logo;
        }
        .logotitle{
            font-family: PingFangSC-Medium;
            font-size: 0.16rem;
            color: #FFFFFF;
            letter-spacing: 0;
            text-align: center;
            margin-top: 0.1rem;
            margin-bottom: 0.3rem;
        }
    }
</style>