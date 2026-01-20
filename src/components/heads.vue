<template>
    <div class="headers">
        <p v-if="isBackType" @click="goBack" class="h-lefts">{{backTit}}</p>
        <img v-else class="h-left" @click="goBack" src="../assets/images/goback.png" alt>
        <p class="title">{{title}}</p>
        <p @click="confirm" v-if="operation" class="h-right">{{operation}}</p>
    </div>
</template>
<script>
    export default {
        props: {
            isBackType: {
                type: Boolean,
                default: false // true 文字 false 图标
            },
            backTit: {
                 type: String,
                default: ''
            },
            title: {
                type: String,
                default: ''
            },
            operation: {
                type: String,
                default: ''
            },
        },
        data() {
            return {
           }
        },
        methods: {
            goBack(){
                this.$emit('clear')
                this.$router.back(-1);
            },
            confirm(){
                this.$emit('confirm')
            }
        }
    }
</script>
<style lang="less" scoped>
    .headers {
        background-color: #fff;
        box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
        padding-top: 0.16rem;
        display: flex;
        padding-bottom: 0.11rem;
        position: fixed;
        width: 100%;
        top: 0;
        z-index: 2002;
        .title {
            display: block;
            margin: 0 auto;
            color: #212121;
            font-family: PingFangSC-Medium;
            font-size: 0.15rem;
            letter-spacing: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            width: 2rem;
            text-align: center;
        }
        .h-left {
            width: 0.08rem;
            height: 0.13rem;
            position: absolute;
            left: 0.16rem;
            top: 0.18rem;
        }
        .h-lefts{
            position: absolute;
            left: 0.16rem;
            top: 0.18rem;
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #6F808A;
            line-height: 0.15rem;
        }
        .h-right {
            position: absolute;
            right: 0.16rem;
            top: 0.18rem;
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #4098FF;
            line-height: 0.15rem;
        }
}
</style>