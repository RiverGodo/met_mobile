<template>
    <div class="study-main">
        <div v-for="(item, index) in items" :key="index" @click="goStudy" class="video-main">
            <p class="video-state">直播中</p>
            <img src="https://ss1.bdstatic.com/70cFvXSh_Q1YnxGkpoWK1HF6hhy/it/u=2181711937,4147085500&fm=26&gp=0.jpg" alt="">
            <div class="video-detial">
                <p class="title">全科医生岗位素质提升</p>
                <p class="time">直播时间3月1日 11:00</p>
                <div class="detial-bottom">
                    <p class="detial">讲师xxx</p>
                    <p class="detial fright">已学</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data(){
        return{
            items:[1,2,3]
        }
    },
    methods:{
        goStudy(){
            this.$router.push('/mainStudy')
        }
    }
}
</script>

<style lang="less" scoped>
    .study-main{
        margin-top: 1.4375rem;
        margin-left: 0.8125rem;
        margin-right: 1.1875rem;
        .video-main{
            height: 4.9375rem;
            display: flex;
            margin-bottom: 1.9375rem;
            position: relative;
            img{
                background: #E7E7E7;
                border-radius: 2px;
                width: 8.6875rem;
                height: 4.9375rem;
                margin-right: 1.3125rem;
            }
            .video-state{
                position: absolute;
                top:0.75rem;
                left:0.6875rem;
                font-family: PingFangSC-Regular;
                font-size: 0.875rem;
                color: #333333;
                letter-spacing: 0;
            }
            .video-detial{
                width: 100%;
                .title{
                    font-family: PingFangSC-Regular;
                    font-size: 1rem;
                    color: #333333;
                    letter-spacing: 0;
                    margin-bottom: 0.625rem;
                }
                .time{
                    margin-bottom: 0.4375rem;
                    font-family: PingFangSC-Regular;
                    font-size: 0.875rem;
                    color: #333333;
                    letter-spacing: 0;
                }
                .detial-bottom{
                    display: flex;
                    .detial{
                        font-family: PingFangSC-Regular;
                        font-size: 0.875rem;
                        color: #333333;
                        letter-spacing: 0;
                    }
                    .fright{
                        margin-left: auto;
                    }
                }
            }
        }
    }
</style>
