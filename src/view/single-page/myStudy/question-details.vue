<template>
    <div class="question-details">
        <heads title="问答详情" />
        <div v-if="details" @click="toDetails(t)" class="list" style="width: calc(100% - 0.4rem);">
            <div class="c-head">
                <div class="head-img">
                    <img class="img" :src="headImg"/>
                    <div v-if="details.state" class="state1">精华</div>
                </div>
                <div class="details">
                    <div class="user">
                        <div class="left">
                            <p class="grey-medium1">{{details.realname}}</p>
                            <p style="margin-top:0.05rem" class="grey-regulars1">{{details.create_time}}</p>
                        </div>
                    </div>
                    <p class="grey-medium1" style="margin-top:0.1rem">{{details.title}}</p>
                </div>
            </div>
            <div class="desc" v-html="details.detail"></div>
        </div>
        <div class="replys">
            全部回复（{{tutorsList.length}}）
        </div>
        <div v-if="tutorsList.length>0" class="tutors">
            <div class="tutor" v-for="(t,i) in tutorsList" :key="i">
                <div class="tt-head">
                    <img class="timg" :src="t.head_img_url"/>
                    <p class="grey-medium2">{{t.realname}}</p>
                    <div v-if="t.type == 0" class="delete-img" @click="deletes(t, i)"><img :src="deleteImg" />删除</div>
                    <p class="rights grey-regulars1">{{t.create_time}}</p>
                </div>
                <p class="desc2">{{t.answer}}</p>
            </div>
        </div>
        <div v-else class="no">
            <img class="no-notes" :src="noNotes" />
            <p class="type-title2">暂无回复</p>
        </div>
        <div class="foot" style="width: calc(100% - 0.4rem);">
            <div @click="clReply" class="inputs-view">
                <img class="imgr" :src="replys" />
                <span class="grey-regulars2">写回复，为同学解答</span>
            </div>
        </div>
    </div>
</template>
<script>
    import heads from '../../../components/heads.vue'
    import noNotes from '../../../assets/images/no-notes.png'
    import replys from '../../../assets/images/replys.png'
    import deleteImg from '../../../assets/images/delete.png'
    export default {
        components: { heads },
        data() {
            return {
                headImg: '', deleteImg,
                noNotes, replys,
                tutorsList: [],
                details: null
            }
        },
        mounted(){
            this.getDate()
        },
        methods: {
            clReply(){
                this.$router.push({name: 'questions-edit', query: {type: 4, edit: false, question_id: this.details.id, product_id: this.$route.query.currimid, id: this.$route.query.id}})
            },
            //删除回复
            deletes(t, i){
                PostData('product/removeAnswer', {answer_id: t.id}).then((r) => {
                    if(r.res_code == 1) {
                        this.tutorsList.splice(i, 1)
                    }
                })
            },
            //查看回复
            getDate(){
                PostData('product/lookAnswersByQuestion', {question_id: +this.$route.query.question_id}).then((r) => {
                    if(r.res_code == 1){
                        this.details = r.data
                        this.headImg = r.data.head_img_url
                        this.tutorsList = r.data.answers || []
                    }
                })
            },
        }
    }
</script>
<style lang="less" scoped>
    .grey-medium1{
        font-family: PingFangSC-Medium;
        font-size: .16rem;
        color: #212121;
    }
    .grey-medium2{
        font-family: PingFangSC-Medium;
        font-size: .12rem;
        color: #212121;
    }
    .grey-regulars1{
        opacity: 0.7;
        font-family: PingFangSC-Regular;
        font-size: 0.12rem;
        color: #6F808A;
    }
    .grey-regulars2{
        opacity: 0.7;
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #6F808A;
    }
    .question-details{
        display: flex;
        flex-direction: column;
        width: 100%;
        .foot{
            height: .5rem;
            display: flex;
            justify-content: center;
            align-items: center;
            border: .01rem solid #F0F0F7;
            padding: 0 .2rem;
            position: fixed;
            bottom: 0;
            background-color: #fff;
            .inputs-view{
                height: .34rem;
                width: 100%;
                border: none;
                background: #F0F0F7;
                border-radius: .17rem;
                display: flex;
                align-items: center;
                padding-left: 0.3rem;
                .imgr{
                    width: .17rem;
                    height: .17rem;
                    margin-right: 0.1rem;
                }
            }
        }
        .list{
            margin-top: 0.6rem;
            display: flex;
            flex-direction: column;
            padding: 0.2rem 0.2rem 0.1rem 0.2rem;
            .c-head{
                display: flex;
                .head-img{
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    width: .5rem;
                    padding-right: .1rem;
                    .img{
                        width: 0.4rem;
                        height: 0.4rem;
                        border-radius: 0.2rem
                    }
                    .state1{
                        margin-top: .15rem;
                        background: #FFDFAC;
                        border-radius: 0.02rem;
                        width: 0.32rem;
                        height: 0.15rem;
                        color: #B05C00;
                        font-size: 0.10rem;
                        text-align: center;
                        line-height: 0.15rem;
                    }
                }
                .details{
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                    .user{
                        width: inherit;
                        position: relative;
                        display: flex;
                        align-items: center;
                        .left{
                        }
                    }
                }
            }
            .desc{
                margin-top: .1rem;
                font-family: PingFangSC-Regular;
                font-size: 0.14rem;
                color: #212121;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.22rem;
            }
        }   
        .tutors{
            padding: 0 0.2rem;
            margin-bottom: 0.6rem;
        }  
        .no{
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
            margin: 0.3rem 0 0.8rem 0;
            .no-notes{
                height: 1.22rem;
                width: 1.33rem;
            }
            .type-title2{
                opacity: 0.7;
                font-family: PingFangSC-Regular;
                font-size: 0.12rem;
                color: #6F808A;
                margin-top: 0.2rem;
            }
        }
        .tutor{
            display: flex;
            flex-direction: column;
            border-radius: 0.02rem;
            padding: 0.15rem 0;
            border-bottom: 0.01rem solid #F0F0F7;
            .tt-head{
                display: flex;
                align-items: center;
                position: relative;
                .timg{
                    width: 0.2rem;
                    height: 0.2rem;
                    border-radius: 0.1rem;
                    margin-right: 0.1rem;
                }
                .rights{
                    position: absolute;
                    right: 0.15rem;
                }
                .delete-img{
                    margin-left: 0.1rem;
                    font-family: PingFangSC-Medium;
                    font-size: .10rem;
                    color: #8489A1;
                    img{
                        margin-right: 0.05rem;
                    }
                }
            }
            .desc2{
                margin-top: .05rem;
                font-family: PingFangSC-Regular;
                font-size: 0.14rem;
                color: #6F808A;
                letter-spacing: 0;
                text-align: justify;
                line-height: 0.22rem;
            }
        }
        .replys{
            height: .4rem;
            line-height: .4rem;
            padding-left: .2rem;
            width: 100%;
            border-bottom: 0.01rem solid #F0F0F7;
        }
    }
</style>