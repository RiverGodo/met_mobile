<template>
    <div class="empity_main">
        <img src="../assets/images/nohouner.png" alt="">
        <p>{{emptyname}}</p>
    </div>
</template>

<script>
export default {
    data() {
        return{
            msg:"没有课程"
        }
    },
    props:{
        emptyname:String,
        required: true
    }
}
</script>


<style lang="less" scoped>
    .empity_main{
        img{
            width: 1.72rem;
            height: 1.1rem;
            display: block;
            margin: 0 auto;
            margin-top: 0.79rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 14px;
            color: #999999;
            letter-spacing: 0;
            text-align: center;
            padding-bottom: 0.755rem;
            margin-top: 0.1rem;
        }
    }
</style>

