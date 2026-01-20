<template>
    <div>
        <div v-for="(item, index) in offlinedata" :key="index" class="offline">
            <p class="offline_title">{{item.title}}</p>
            <p class="offline_desc">{{item.description}}</p>
            <div @click="noFunc(3)" v-for="(item2, index2) in item.curriculum_template" :key="index2" class="offline_main">
                <div class="offline_main_left">
                    <div class="offline_left_top">
                        <p v-if="item2.type == 1" class="type">讲座</p>
                        <p v-if="item2.type == 2" class="type">实践</p>
                        <p v-if="item2.type == 3" class="type">考试</p>
                        <p class="name">{{item2.title}}</p>
                    </div>
                    <div class="offline_left_end">
                        <img src="../../../assets/images/placeicon.png" alt="">
                        <p>{{item2.class_address}}</p>
                    </div>
                </div>
                <div class="offline_main_right">
                    <img :src="item2.teacher_img_url" alt="">
                    <p>{{item2.teacher_name}}</p>
                </div>
            </div>
        </div>
        <no-window ref="nowindow"></no-window>
        <empty-msg v-show="offlinedata.length == 0" :emptyname="'暂无线下培训课'" ></empty-msg>
    </div>
</template>
<script>
import { frontGetOffList } from "../../../api/getClass"
import noFuncWindow from "../../../components/noFuncWindow.vue";
import EmptyTemplate from "../../../components/empity.vue";
export default {
    data() {
        return {
            offlinedata:""
        }
    },
    methods:{
        getData(){
            frontGetOffList(this.$route.query.id).then(res => {
                if (res.data.curriculum_offlines) {
                   this.offlinedata = res.data.curriculum_offlines 
                }
            })
        },
        noFunc(type){
            this.$refs.nowindow.openWin(type)
            this.noScroll();
        }
    },
    mounted(){
        this.getData()
    },
    components: {
        "no-window":noFuncWindow,
        "empty-msg": EmptyTemplate
    }
}
</script>
<style lang="less" scoped>
    .offline{
        padding-left: 0.15rem;
        padding-right: 0.15rem;
        border-bottom: 10px solid #f0f0f7;
        .offline_title{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            color: #212121;
            letter-spacing: 0;
            margin-top: 0.2rem;
            margin-bottom: 0.1rem;
        }
        .offline_desc{
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #6F808A;
            letter-spacing: 0;
            line-height: 0.24rem;
            margin-bottom: 0.15rem;
        }
        .offline_main{
            display: flex;
            align-items: flex-end;
            border-bottom: 1px solid #f0f0f7;
            padding-bottom: 0.19rem;
            .offline_main_left{
                .offline_left_top{
                    display: flex;
                    align-items: center;
                    margin-bottom: 0.1rem;
                    margin-top: 0.14rem;
                    .type{
                        width: 0.3rem;
                        height: 0.16rem;
                        margin-right: 0.08rem;
                        background: #2187FF;
                        border-radius: 1px;
                        font-family: PingFangSC-Medium;
                        font-size: 0.11rem;
                        color: #FFFFFF;
                        letter-spacing: 0.69px;
                        text-align: center;
                    }
                    .name{
                        font-family: PingFangSC-Regular;
                        font-size: 0.18rem;
                        color: #212121;
                        letter-spacing: 0;
                    }
                }
                .offline_left_end{
                    display: flex;
                    align-items: center;
                    img{
                        width: 0.12rem;
                        height: 0.14rem;
                        margin-right: 0.1rem;
                    }
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.13rem;
                        color: #6F808A;
                        letter-spacing: 0;
                    }
                }
            }
            .offline_main_right{
                margin-left: auto;
                text-align: center;
                img{
                    width: 0.32rem;
                    height: 0.32rem;
                    border-radius: 50%;
                }
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.13rem;
                    color: #212121;
                    letter-spacing: 0;
                    line-height: 0.14rem;
                    margin-top: 0.08rem;
                    width: 0.39rem;
                    overflow: hidden;
                    text-overflow:ellipsis;
                    white-space:nowrap;
                }
            }
        }
    }
</style>
