<template>
        <div>
            <div v-show="showWin" class="nowin">
                <div class="nowin_main">
                    <img @click="closeWin()" class="close" src="../assets/images/close2.png" alt="">
                    <img v-if="typewin == 1" class="nowin_img" src="../assets/images/nohomework.png" alt="">
                    <img v-else class="nowin_img" src="../assets/images/nohomebook.png" alt="">
                    <p v-if="typewin == 1">作业功能暂未开放，请使用电脑登录查看！</p>
                    <p v-if="typewin == 3">线下课功能暂未开放，请使用电脑登录查看！</p>
                    <p v-if="typewin == 2">资料功能暂未开放，请使用电脑登录查看！</p>
                    <div @click="closeWin()" class="nowin_btn">
                        <p>知道了</p>
                    </div>
                </div>
            </div>
        </div>
</template>

<script>
    export default {
        data() {
            return {
                showWin:false,
                typewin:0
            }
        },
        methods:{
            closeWin(){
                this.showWin = false
                this.canScroll();
            },
            openWin(type){
                this.showWin = true,
                this.typewin = type
            }
        }
    }
</script>

<style lang="less" scoped>
    .nowin{
        background: rgba(0,0,0,0.50);
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
        .nowin_main{
            width: 3rem;
            height: 3rem;
            background: #ffffff;
            border-radius: 10px;
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            margin: auto;
            .nowin_img{
                width: 1.517rem;
                height: 0.94rem;
                display: block;
                margin: 0 auto;
                margin-top: 0.44rem;
            }
            .close{
                width: 0.184rem;
                height: 0.184rem;
                position: absolute;
                top: 0.1rem;
                right: 0.1rem;
            }
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.16rem;
                color: #6F808A;
                letter-spacing: 0;
                text-align: center;
                line-height: 0.28rem;
                margin-left: 0.52rem;
                margin-right: 0.52rem;
                margin-top: 0.19rem;
                margin-bottom: 0.2rem;
            }
            .nowin_btn{
                width: 1.32rem;
                height: 0.36rem;
                background: #239EFF;
                border-radius: 4px;
                margin: 0 auto;
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 0.14rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: center;
                    margin: 0 auto;
                    line-height: 0.36rem;
                }
            }
        }
    }
</style>