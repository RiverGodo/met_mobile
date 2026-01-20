<template>
    <div class="questions-answers">
       <div class="head" style="width: calc(100% - 0.4rem);">
            <div @click="opens" class="left">
                {{typeTit}}
                <img v-if="type == 2" :class="isOpens ? 'uppers' : 'lower'" :src="lower"/>
                <span v-if="type == 3&&nodeCount">（{{nodeCount}}）</span>
            </div>
            <div @click="write" class="right">
                <img class="imgs" :src="isOpens ? geryEdit : edit"/>
                <span :class="isOpens ? 'type-title2' : 'type-title'">{{typeTitle}}</span>
            </div>
       </div>
       <div class="content">
           <div v-if="isNotes" class="no">
               <img class="no-notes" :src="noNotes" />
               <p class="type-title2">暂无{{typeTitle2}}</p>
           </div>
           <div v-else-if="!isNotes&&list.length>0&&type==2" style="width: calc(100% - 0.4rem);" @click="toDetails(t)" class="list" v-for="(t,i) in list" :key="i">
               <div class="head-img">
                   <img class="img" :src="t.head_img_url"/>
                   <div v-if="t.state" class="state1">精华</div>
               </div>
               <div class="details">
                   <div class="user">
                       <div class="left">
                           <p class="grey-medium1">{{t.realname}}</p>
                           <p style="margin-top:0.05rem" class="grey-regulars1">{{t.create_time}}</p>
                       </div>
                       <div class="right">
                           <img :src="reply"/>
                           <span class="grey-regulars2" style="margin-left: 0.08rem">{{t.answer_count}}</span>
                           <div v-if="t.t_answer_state==0" class="ask-delete" @click.stop="askDeletesItem(t, i)">
                               <img :src="deleteImg" alt="" /> 删除
                            </div>
                       </div>
                   </div>
                    <p class="grey-medium1" style="margin-top:0.1rem">{{t.title}}</p>
                    <div class="desc" v-html="t.detail"></div>
                    <div v-if="t.answers.length>0" v-for="(it,i) in t.answers" :key="i" class="tutor">
                        <div class="tt-head">
                            <img class="timg" :src="it.head_img_url"/>
                            <p class="grey-regulars1">{{it.realname}}</p>
                            <p class="rights grey-regulars1">{{it.create_time}}</p>
                        </div>
                        <p class="desc2">{{it.answer}}</p>
                    </div>
               </div>
           </div>
           <div v-if="type == 3">
               <div class="note" v-for="(t,i) in noteList" :key="i">
                   <div class="msg" v-html="t.note"></div>
                   <div class="sets">
                       <img class="n-img" :src="times"/>
                       <span class="grey-regulars1">{{t.create_time}}</span>
                       <div @click="sets(t, i)" class="n-right grey-regulars2">...</div>
                   </div>
               </div>
           </div>
       </div>
       <div style="height: calc(100% - 0.5rem)" class="all-selects" v-if="isOpens">
           <div class="lists">
                <div @click="selItem(i)" class="items" v-for="(t,i) in selects" :key="i">
                {{t}}
                <img v-if="activeItem == i" class="icons" :src="icons" />
                </div>
           </div>
       </div>
       <modals @deletes="deletes" type="del-notes" :show="delShow" @closeModal="closeModal2" />
       <modals @edits="edits" @SelDeletes="SelDeletes" type="set-notes" :show="show" @closeModal="closeModal"  />
    </div>
</template>
<script>
    import edit from '../../../../assets/images/edit.png'
    import geryEdit from '../../../../assets/images/grey-edit.png'
    import noNotes from '../../../../assets/images/no-notes.png'
    import deleteImg from '../../../../assets/images/delete.png'
    import reply from '../../../../assets/images/reply.png'
    import times from '../../../../assets/images/times.png'
    import lower from  '../../../../assets/images/lower.png'
    import icons from  '../../../../assets/images/select-icon.png'
    import modalsMixins from '_c/modalsMixins.js'
    import { MessageBox } from 'mint-ui';

    export default {
        mixins: [modalsMixins],
        props: {
            type: {
                type: Number,
                default: 0
            },
            title: {
                type: String,
                default: ''
            },
        },
        data() {
            return {
                deleteImg,
                delShow: false,
                actveItems: null,
                activeIndex: 0,
                message: '删除',
                show: false,
                selects: ['全部问答', '精华问答', '我的问答'],
                isOpens: false,
                edit, noNotes, reply, times, lower, icons, geryEdit,
                isNotes: false,
                activeItem: 0,
                nodeCount: 0,
                noteList: [],
                list: [],
            }
        },
        watch: {
            type(_new){
                if(_new == 2 || _new == 3) this.getList()
            }
        },
        methods: {
            getList(){
                let arr = ['ALL','CHOICENESS','MY']
                let d = this.type == 3 ? {curriculum_id: +this.$route.query.id,product_id:+this.$route.query.currimid} : {
                    curriculum_id: +this.$route.query.id,
                    product_id:+this.$route.query.currimid,
                    keyword_type: arr[this.activeItem], 
                    page_num: 1, 
                    page_size: 999999
                }
                PostData(this.listUrl, d).then((r) => {
                    if(r.res_code == 1){
                        if(this.type == 2) {
                            this.list = r.data.data || []
                            this.isNotes = !(this.list&&this.list.length>0)
                        }
                        if(this.type == 3){
                            this.noteList = r.data.notes || []
                            this.nodeCount = r.data.note_count
                            this.isNotes = !(this.noteList&&this.noteList.length>0)
                        }
                    }
                })
            },
            deleteAsk(t, i){
                PostData('question/delQuestionAndAnswer', {question_id: t.id}).then(r => {
                    if(r.res_code == 1){
                        this.list.splice(i, 1)
                    }
                })
            },
            askDeletesItem(t, i){
                MessageBox({
                    title: '提示',
                    message: '确定要删除该提问 ？',
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    showCancelButton: true
                }).then(action => {
                    if(action == 'confirm') this.deleteAsk(t, i)
                });
            },
            deletes(){
                this.delShow = false
                PostData('product/removeNote', {note_id: this.actveItems.id}).then((r) => {
                    if(r.res_code == 1){
                        this.noteList.splice(this.activeIndex, 1)
                        --this.nodeCount
                    }
                })
            },
            SelDeletes(){
                this.show = false
                this.delShow = true
            },
            closeModal(){
                this.show = false
            },
            closeModal2(){
                this.delShow = false
            },
            confirm(){
           },
            selItem(i){
                this.activeItem = i
            },
            opens(){
                this.isOpens = !this.isOpens
            },
            toDetails(t){
                this.$router.push({name: 'question-details', query: {question_id: t.id, product_id: this.$route.query.currimid, id: this.$route.query.id}})
            },
            edits(){
                sessionStorage.setItem('STUDYNOTES', JSON.stringify(this.actveItems))
                this.$router.push({name: 'questions-edit', query: {type: this.type, edit: true, product_id: this.$route.query.currimid, id: this.$route.query.id}})
            },
            write(){
                if(!this.isOpens) this.$router.push({name: 'questions-edit', query: {type: this.type, edit: false, product_id: this.$route.query.currimid, id: this.$route.query.id}})
            },
            sets(t, i){
                this.actveItems = t
                this.activeIndex = i
                this.show = true
            }
        },
        computed:{
            typeTit(){
                return this.type == 3 ? '我的笔记' : this.type == 2 ? '全部问答' : ''
            },
            listUrl(){
                return this.type == 3 ? 'product/getNoteListForStudent' : this.type == 2 ? 'product/getQuestionListForPage' : ''
            },
            typeTitle(){
                return this.type == 3 ? '写笔记' : this.type == 2 ? '提问' : ''
            },
            typeTitle2(){
                return this.type == 3 ? '笔记' : this.type == 2 ? '问答' : ''
            },
        }
    }
</script>
<style lang="less" scoped>
    .uplioad{
        width: 100px;
        height: 50px;
        background-color: red;
    }
    .file-img{
        width: 100%;
    }
    .font14{
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
    }
    .grey-medium1{
        font-family: PingFangSC-Medium;
        font-size: .16rem;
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
    .questions-answers{
        display: flex;
        flex-direction: column;
        height: 100%;
        width: 100%;
        position: relative;
        .lower{
            width: .1rem;
            height: .06rem;
        }
        .uppers{
            .lower;
            transform: rotate(180deg)
        }
        .all-selects{
            position: absolute;
            top: .5rem;
            width: 100%;
            background: rgba(0,0,0,0.50);
            .lists{
                padding: 0 .2rem;
                background-color: #fff;
                .items{
                    height: .49rem;
                    border-bottom: .01rem solid #F0F0F7;
                    line-height: .49rem;
                    font-family: PingFangSC-Regular;
                    font-size: .14rem;
                    color: #212121;
                    display: flex;
                    align-items: center;
                    position: relative;
                    .icons{
                        width: .16rem;
                        height: .16rem;
                        position: absolute;
                        right: .2rem;
                    }
                }
            }
        }
        .head{
            height: 0.5rem;
            display: flex;
            align-items: center;
            padding: 0 0.2rem;
            .left{
                font-family: PingFangSC-Regular;
                color: #6F808A;
                letter-spacing: 0;
                font-size: 0.14rem;
            }
            .right{
                position: absolute;
                right: 0.2rem;
                .imgs{
                    width: 0.14rem;
                    height: 0.14rem;
                    margin-right: 0.08rem;
                }
                .type-title{
                    .font14;
                    color: #4098FF;
                }
                .type-title2{
                    .font14;
                    color: #6F808A;
                }
            }
        }
        .content{
            width: 100%;
            .note{
                background-color: #f7f7fb;
                padding: .15rem;
                border-radius: .04rem;
                margin: 0.2rem;
                .msg{
                    font-family: PingFangSC-Regular;
                    font-size: .14rem;
                    color: #212121;
                    letter-spacing: 0;
                    line-height: .24rem;
                }
                .sets{
                    margin-top: .15rem;
                    display: flex;
                    align-items: center;
                    height: .14rem;
                    position: relative;
                    .n-img{
                        width: .1rem;
                        height: .1rem;
                        margin-right: .05rem;
                    }
                    .n-right{
                        position: absolute;
                        right: 0;
                        line-height: .14rem;
                        letter-spacing: .03rem;
                    }
                }
            }
            .no{
                display: flex;
                flex-direction: column;
                align-items: center;
                width: 100%;
                margin-top: 0.3rem;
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
            .list{
                display: flex;
                padding: 0.2rem;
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
                        .right{
                            position: absolute;
                            right: 20px;
                            display: flex;
                            align-items: center;
                            .ask-delete{
                                margin-left: 0.1rem;
                                font-family: PingFangSC-Medium;
                                font-size: .10rem;
                                color: #8489A1;
                                img{
                                    margin-right: 0.05rem;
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
                    .tutor{
                        display: flex;
                        flex-direction: column;
                        padding: 0.15rem 0.1rem;
                        background: #F7F7FB;
                        border-radius: 0.02rem;
                        margin-top: 0.1rem;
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
                }
            }
        }
    }
</style>