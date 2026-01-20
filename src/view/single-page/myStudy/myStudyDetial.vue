<template>
    <div class="stuDetial">
        <modals @score-result="scoreResult" :isDisableScore="isDisableScore" :cataId="cataId" :scoreId="examiner_score_table_id" :scInfo="scInfo" :scList="scList" @closeModal="closeScoreModal" type="study-score" :show="showScore" :title="scoreTitle" />
        <modals @closeModal="closeDataModal" @gotit="gotit" :btnText="btnText" :title="modalTitle" :type="mType" :show="showData" />
       <div class="s-head">
            <div class="header-main">
                <img @click="goback" src="../../../assets/images/goback2.png" alt>
                <p style="margin-left: 0.4rem;">{{headermsg}}</p>
                <div v-show="formurl" class="video_top_head">
                    <div @click="changeRes()" class="video_top_btn">
                        <p>切换清晰度</p>
                    </div>
                    <div v-show="Resolution" class="video_top_end">
                        <p @click="changeResDetial(1280)">高清1280p</p>
                        <p @click="changeResDetial(720)">标清720p</p>
                        <p @click="changeResDetial(480)">极速480p</p>
                    </div>
                </div>
            </div>
           <video v-show="showVideo" controlsList="nodownload" controls="controls" autoplay="autoplay" x5-video-player-fullscreen="true"
                webkit-playsinline="true" x-webkit-airplay="true" playsinline="true" x5-playsinline x5-video-player-type='h5'
                style="object-fit:fill;outline: none;width:100%;height:1.87rem;" id="video"  :src="formurl?formurl:1"></video>
        </div>
        <div class="stuDetial_main">
            <div class="stuDetial_main_desc">
                <div class="stuDetial_main_desc_top">
                    <div v-for="(t ,i) in tabList" :key="i" @click="changeTab(t.id)" class="list">
                        <p :class="tabtype == t.id ? 'act-tit' : 'de-tit'">{{t.name}}</p>
                        <div v-show="tabtype == t.id" class="border_b"></div>
                    </div>
                </div>
                <div v-show="tabtype == 1" v-for="(itemdex, indexq) in form.curriculum_detail" :key="indexq" class="list_open">
                    <div class="list_open_title">
                        <p>{{itemdex.title}}</p>
                    </div>
                    <div v-for="(item, index) in itemdex.chapter_list" :key="index" class="list_open_lst">
                        <div v-show="form.curriculum_detail[0].show_mode == 0" class="single_list">
                            <p>{{item.group_name}}</p>
                            <img v-if="openids == item.id" @click="handleOpen(indexq,index)" src="../../../assets/images/hide.png" alt="">
                            <img v-else  @click="handleOpen(indexq,index)" src="../../../assets/images/open.png" alt="">
                        </div>
                        <div v-show="item.close == 1" v-for="(item2, index2) in item.children" :key="index2">
                            <div style="background: #fff;" v-if="item2.is_lock == false">
                                <div v-if="item2.type == 0" @click="getItemData(item2.id, 0, item2.next_catalog_id, item2.position, item2.rate_state, item2.curriculum_id)"  :class="selectids == item2.id ? 'single_desc_select':'single_desc'">
                                    <img v-if="item2.finish_state == 2" class="single_desc_finish" src="../../../assets/images/isfinish.png" alt="">
                                    <img v-if="item2.finish_state == 1" class="single_desc_finish" src="../../../assets/images/nofinish.png" alt="">
                                    <img v-if="item2.finish_state == 0" class="single_desc_finish" src="../../../assets/images/nosee.png" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_play" src="../../../assets/images/plays.png" alt="">
                                </div>
                                <div v-if="item2.type == 1" :class="selectids == item2.id ? 'single_desc_select':'single_desc'" @click="playTest(item2.id,item2.type, item2.finish_state,item2.next_catalog_id,item2.curriculum_id)" >
                                    <img v-if="item2.finish_state == 2" class="single_desc_finish" src="../../../assets/images/isfinish.png" alt="">
                                    <img v-if="item2.finish_state == 1" class="single_desc_finish" src="../../../assets/images/nofinish.png" alt="">
                                    <img v-if="item2.finish_state == 0" class="single_desc_finish" src="../../../assets/images/nosee.png" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_pen" src="../../../assets/images/pen.png" alt="">
                                </div>
                                <div v-if="item2.type == 2" :class="selectids == item2.id ? 'single_desc_select':'single_desc'" @click="playTest(item2.id,item2.type, item2.finish_state, item2.next_catalog_id,item2.curriculum_id)" >
                                    <img v-if="item2.finish_state == 2" class="single_desc_finish" src="../../../assets/images/isfinish.png" alt="">
                                    <img v-if="item2.finish_state == 1" class="single_desc_finish" src="../../../assets/images/nofinish.png" alt="">
                                    <img v-if="item2.finish_state == 0" class="single_desc_finish" src="../../../assets/images/nosee.png" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_pen" src="../../../assets/images/pen.png" alt="">
                                </div>
                                <div v-if="item2.type == 3" :class="selectids == item2.id ? 'single_desc_select':'single_desc'" @click="getItemData(item2.id,item2.type, item2.next_catalog_id,item2.curriculum_id)">
                                    <img v-if="item2.finish_state == 2" class="single_desc_finish" src="../../../assets/images/isfinish.png" alt="">
                                    <img v-if="item2.finish_state == 1" class="single_desc_finish" src="../../../assets/images/nofinish.png" alt="">
                                    <img v-if="item2.finish_state == 0" class="single_desc_finish" src="../../../assets/images/nosee.png" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_data" src="../../../assets/images/a-data.png" alt="">
                                </div>
                            </div>
                            <div style="background: #fff;" v-else>
                                <div v-if="item2.type == 0" @click="isloke"  class="single_desc">
                                    <img class="single_desc_lock" :src="seelock" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_play" src="../../../assets/images/plays.png" alt="">
                                </div>
                                <div v-if="item2.type == 1" @click="isloke" class="single_desc" >
                                    <img class="single_desc_lock" :src="seelock" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_pen" src="../../../assets/images/pen.png" alt="">
                                </div>
                                <div v-if="item2.type == 2" @click="isloke" class="single_desc" >
                                    <img class="single_desc_lock" :src="seelock" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_pen" src="../../../assets/images/pen.png" alt="">
                                </div>
                                <div v-if="item2.type == 3" @click="isloke" class="single_desc" >
                                    <img class="single_desc_lock" :src="seelock" alt="">
                                    <!-- <p class="single_desc_number">{{index+1}}.{{index2+1}}</p> -->
                                    <p class="single_desc_title">{{item2.group_name}}</p>
                                    <img class="single_desc_data" src="../../../assets/images/a-data.png" alt="">
                                </div>
                            </div>
                        </div>
                        <div v-if="item.score_table_state" class="score-view">
                            <button :disabled="item.score_is_lock" :class="item.score_is_lock ? 'disbale-score-btn' : 'score-btn'" @click="openScore(item, index,item.curriculum_id)" class="agrey-regular1" plain type="primary">考官评分表</button>
                        </div>
                    </div>
                </div>
                <div style="flex:1" v-show="tabtype == 2">
                    <QuestionsAnswers :type="tabtype" title="问答" />
                </div>
                <div style="flex:1" v-show="tabtype == 3">
                    <QuestionsAnswers :type="tabtype" title="笔记" />
                </div>
                <div v-show="tabtype == 4" class="text_open">
                    <div v-for="(tab4, index2) in form.curriculum_detail" :key="index2" class="teacher_desc">
                        <div class="teacher_top">
                            <div class="first_teacher">
                                <div class="flex">
                                    <img :src='form ? tab4.teacher_img_url : "1"' alt="">
                                    <div class="teacher_name">
                                        <p class="teacher_name_top">{{form ? tab4.teacher_name : "1"}}</p>
                                        <p class="teacher_name_title">课程讲师</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="teacher_bottom">
                            <p>{{form ? tab4.description : "1"}}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="filterdiv" v-show="testshow || checkans || showScoreRes">
       </div>
        <div v-show="testshow" class="test_main">
                <div class="margin" v-if="isTest&&isTestStart">
                    <div class="test_main_top">
                        <p class="test-ask-title">随堂测验</p>
                        <img @click="closetest" src="../../../assets/images/close2.png" alt="">
                    </div>
                    <div v-if="testInfo">
                        <div class="test_info_body">
                            <p class="test-info-text">答题须知：</p>
                            <p class="test-info-text">1、题目数量：{{testInfo.total_question_count}}题</p>
                            <p class="test-info-text" v-if="testInfo.pass_mode">2、通过标准：满分{{testInfo.total_score_count}}分答题成绩≥{{testInfo.pass_score_count}}分</p>
                            <p class="test-info-text" v-else>2、通过标准：答对数量≥{{testInfo.pass_question_count}}题</p>
                            <p class="test-info-text">3、测验时间：{{testInfo.total_question_count}}分钟</p>
                            <p class="test-info-text" v-if="testInfo.test_mode&&isTestDisabled">4、提交次数：本测验限制提交次数，您的提交次数已达上限，只能查看</p>
                            <p class="test-info-text" v-else-if="testInfo.test_mode&&!isTestDisabled">4、提交次数：本测验限制提交次数，只可提交
                                <span style="color: red;font-weight:900;">{{$config.ArabiaToSimplifiedChinese(testInfo.test_count - testInfo.user_test_count)}}</span>次，若均不通过，需重新学习所有课程，请慎重答题</p>
                            <p class="test-info-text" v-else>4、提交次数：本测验不限制提交次数，可反复答题，直至通过</p>
                        </div>
                        <div class="test_button">
                            <button style="width: 100%" @click="startTest" class="test_main_button" type="primary"><p>开始答题</p></button>
                        </div>
                    </div>
                </div>
                <div v-else>
                    <div v-show="showCountdown" class="countdown">
                        <img src="../../../assets/images/coutdown.png" alt="">
                        <p>{{countnumber}}s</p>
                    </div>
                    <div v-for="(item3, index3) in testbody" v-show="index3 == testselectid" :key="index3" class="margin">
                        <div class="test_main_top">
                            <div class="test_main_top_left">
                                <p>已完成</p>
                                <p class="blue">&nbsp;{{index3+1}}</p>
                                <p>/{{testbody.length}}</p>
                            </div>
                            <p class="test-ask-title" v-if="item3.type == 1">随堂测验</p>
                            <p class="test-ask-title" v-else>情景案例</p>
                            <img @click="closetest" src="../../../assets/images/close2.png" alt="">
                        </div>
                        <div class="test_main_body">
                            <p v-if="item3.result.length == 3">{{index3+1}}.{{item3.content.body}}（单选题<span v-if="isTest&&testInfo.pass_mode==1"> {{item3.score_count}}分</span>）：</p>
                            <p v-else>{{index3+1}}.{{item3.content.body}}（多选题<span v-if="isTest&&testInfo.pass_mode==1"> {{item3.score_count}}分</span>）：</p>
                            <video controlsList="nodownload" v-if="JSON.parse(item3.attachment)[0] && (JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'mp4' || JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'mov' || JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'avi')" controls :src="JSON.parse(item3.attachment)[0].url"></video>
                            <img v-if="JSON.parse(item3.attachment)[0] && (JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'jpg' || JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'png' || JSON.parse(item3.attachment)[0].url.substring(JSON.parse(item3.attachment)[0].url.length-3,JSON.parse(item3.attachment)[0].url.length) == 'peg')" :src="JSON.parse(item3.attachment)[0].url" alt="">
                        </div>
                        <div class="test_main_select">
                            <div v-for="(item4, index4) in item3.content.answerList" @click="chiose(testselectid,item4.index,item3.result, item3.limit)" :key="index4" class="test_main_select_main">
                                <div v-if="item3.limit">
                                    <img class="limit-img" :src="item4.limitCom ? raActive : raDefault" alt="">
                                </div>
                                <div v-else>
                                    <div v-if="item3.result.length == 3">
                                        <img v-if="item4.choise == item4.index"  src="../../../assets/images/chiose.png" alt="">
                                        <img v-else  src="../../../assets/images/nochiose.png" alt="">
                                    </div>
                                    <div v-else>
                                        <img v-if="item4.choise == true"  src="../../../assets/images/chiose.png" alt="">
                                        <img v-else  src="../../../assets/images/nochiose.png" alt="">
                                    </div>
                                </div>
                                <p>&nbsp;&nbsp;{{item4.name}}&nbsp;</p>
                                <p>&nbsp;{{item4.desc}}</p>
                            </div>
                       </div>
                        <div class="test_button">
                            <div :class="isTestDisabled ? 'test-disabled' : 'submit'" class="test_main_button" v-if="testbody.length == 1&&!isLimitFinish">
                                <p v-if="isTestDisabled" >{{isTest&&testInfo.test_mode ? `提交（第${testInfo.user_test_count + 1}次）` : '提交'}}</p>
                                <p v-else @click="handleuptest()" >{{isTest&&testInfo.test_mode ? `提交（第${testInfo.user_test_count + 1}次）` : '提交'}}</p>
                            </div>
                            <div v-else>
                                <div class="test_main_button" v-if="index3+1 == 1">
                                    <p @click="nexttest()">{{isTest&&testInfo.test_mode ? `下一题（第${testInfo.user_test_count + 1}次）` : '下一题'}}</p>
                                </div>
                                <div :class="index3+1 == testbody.length&&isLimitFinish ? 'test_main_button_dis' : ''" class="test_main_button2" v-else>
                                    <p @click="lasttest()"  :class="index3+1 == testbody.length&&isLimitFinish ? 'last_test2' : ''" class="last_test gocheckout">{{isTest&&testInfo.test_mode ? `上一题（第${testInfo.user_test_count + 1}次）` : '上一题'}}</p>
                                    <div :class="isTestDisabled ? 'gocheckout-disabled' : 'gocheckout'" v-if="index3+1 == testbody.length&&!isLimitFinish">
                                        <p v-if="isTestDisabled" > {{testBtnText}}</p>
                                        <p v-else @click="handleuptest()">{{testBtnText}}</p>
                                    </div>
                                    <p @click="nexttest()" v-else-if="index3+1 < testbody.length" class="next_test gocheckout">{{isTest&&testInfo.test_mode ? `下一题（第${testInfo.user_test_count + 1}次）` : '下一题'}}</p>
                                </div>
                            </div>
                       </div>
                    </div>
                </div>
            </div>
            <div v-show="checkans" class="check_ans">
                <div class="check_ans_top">
                    <p v-if="testingtype == 1">随堂测验</p>
                    <p v-else>情景案例</p>
                    <img v-if="!isTestRefrch" @click="hideCheck(checkanstype)" src="../../../assets/images/close2.png" alt="">
                </div>
                <div class="check_ans_main">
                    <img :src="checkanstype === 0 ? imgUrl2 : imgUrl1" alt="">
                    <p class="text">{{scoreRes}}</p>
                    <p v-if="isTestRefrch == 1" class="text2">您的提交次数已达上限，需要重新学习本课程！</p>
                    <p class="text">{{checkanstype === 0 ? '恭喜！闯关成功' : '很遗憾！闯关失败了'}}</p>
                </div>
                <div @click="goText" v-if="checkanstype == 0" class="check_ans_bottom">
                    <p>继续看课</p>
                </div>
                <div @click="rePlayTest()" v-else class="check_ans_bottom">
                    <p>{{isTestRefrch ? '知道了' : '重新答题'}}</p>
                </div>
            </div>
            <div v-if="showScoreRes" class="check_ans">
                <div class="check_ans_main">
                    <img :src="passState === 1 ? imgUrl2 : imgUrl1" alt="">
                    <p class="text">{{passState === 1 ? '恭喜您，闯关成功！' : '很遗憾，闯关失败！'}}</p>
                </div>
                <div @click="goStudy" v-if="checkanstype == 0" class="check_ans_bottom">
                    <p>继续看课</p>
                </div>
            </div>
        <div v-show="checkuser" class="check">
            <div class="check_user">
                <div class="check_user_top">
                    <p>身份认证 </p>
                    <img @click="checkUsers()" src="../../../assets/images/close3.png" alt="">
                </div>
                <img class="check_user_main" src="../../../assets/images/usericon.png" alt="">
                <div class="check_user_end">
                    <p>身份认证后可继续看课</p>
                    <button @click="gocheck()">立即认证</button>
                </div>
            </div>
        </div>
        <modals :show="show" @closeModal="closeModal" :back="back" :title="title" @confirm="confirm" :imgUrl="imgUrl" :message="message" :btnText="btnText" :last="last" />
        <div v-show="scoreWindow" class="train_window">
        <div class="train_window_middle">
          <div class="train_window_top">
            <p>课程评分</p>
            <img @click="closeScore()" src="../../../assets/images/close2.png" alt="">
          </div>
          <div  class="train_window_center">
            <train-score :type1Data="evaluateTit" ref="trainscore" :scoreType=1></train-score>
          </div>
          <button  @click="handleSingleScore()" class="train_window_btn">提交</button>
          <div class="block">
          </div>
        </div>
      </div>
    <div v-show="trainsuccess" class="train_success">
        <div class="train_success_top">
            <img src="../../../assets/images/successtrain.png" alt="">
            <p>评分成功！</p>
        </div>
   </div>
    </div>
</template>
<script>
import  Headers  from '../../../components/mainHeader'
import Cookies from 'js-cookie'
import imgUrl1 from '@/assets/images/course.png'
import imgUrl2 from '@/assets/images/course3.png'
import imgUrl3 from '@/assets/images/course2.png'
import seelock from '../../../assets/images/seelock.jpg'
import modalsMixins from '_c/modalsMixins.js'
import { getCatalogList, getvideolist,gettestlist,catalogRecordChange,videoSpeedChange,testSpeedChange,catalogDurationChange,getVerifyToken,getVerifyResult,changePop } from "@/api/project";
import TrainScore from "../../../components/trainScore.vue";
import QuestionsAnswers from './Com/QuestionsAnswers'
import { MessageBox, Toast } from 'mint-ui';
import {mapActions} from 'vuex';
import raActive from '@/assets/images/radio/radio-active.png'
import raDefault from '@/assets/images/radio/radio.png'
import merge from 'webpack-merge'
export default {
    mixins: [modalsMixins],
    components:{
        Headers, 
        "train-score":TrainScore,
        QuestionsAnswers,
    },
    data(){
        return{
            isLimitFinish: false,
            raActive, raDefault,
            testFinishState: 0,
            study_mode: 0,
            isDisableScore: null,
            logTime: null,
            nextCataLogId: null,
            isTestDisabled: false,
            isLastSates: false,
            evaluateTit: [],
            isScoreState: 0,
            resData: {},
            student_product_id: null,
            mType: '',
            student_product_state: null,
            btnText: '',
            modalTitle: '',
            scoreRes: '',
            isTestRefrch: false,
            testInfo: null,
            isTestStart: false,
            isTest: false,
            cataId: null,
            isScoreTable: false,
            examiner_score_table_id: 0,
            scInfo: null,
            scList: [],
            scoreTitle: '',
            activeData: null,
            showScore: false,
            showData: false,
            tabList: [{id: 1, name: '目录'},{id: 3, name: '笔记'},{id: 4, name: '介绍'}],
            seelock,
            headermsg:"",
            form:"",
            tabtype:1,
            openids:0,
            formurl:"",
            testbody:"",
            testshow:false,
            chiosindex:"",
            selectids:[],
            testselectid:0,
            testpass:false,
            checkuser:false,
            cloudauthPageUrl:"",
            tabdata:{},
            teachername:"",
            teacherdetail:"",
            imgUrl: null,
            message: '',
            btnText: '',
            imgUrl1,imgUrl2,
            imgUrl3,
            back: false,
            type: null, 
            title: '',
            last:true,
            checkans:false,
            checkanstype:0,
            countnumber:60,
            clearIn:true,
            scoreWindow:false,
            showVideo:true,
            countd:"",
            showCountdown:true,
            lasttesttype:1,
            env:"production",
            checkusers:"",
            trainsuccess:false,
            testingtype:1,
            idsnumb:0,
            lastvideoid:0,
            passState: 0,
            rightCount: 0,
            WrongCount: 0,
            showScoreRes: false,
            lastSection: null,
            scoreItem: null,
            Resolution:false
        }
    },
    computed: {
        testBtnText(){
            return this.isTest&&this.testInfo&&this.testInfo.test_mode ? `提交（第${this.testInfo.user_test_count + 1}次）` : '提交'
        },
        urls(){
            return window.location.search.replace(/['?','curid=','product_id=']/g, "").replace( /&/g, ",").split(",")
        }
    },
    beforeDestroy(){
        if(this.checkusers) clearInterval(this.checkusers)
        if(this.logTime) clearInterval(this.logTime)
    },
    methods:{
        ...mapActions(['handleLogOut']),
        changeRes(){
            this.Resolution = !this.Resolution
        },
        changeResDetial(pix){
            let studentVideos = document.getElementById('video')
            let pixTime = studentVideos.currentTime
            let pixurl = studentVideos.src.split('/')
            studentVideos.src = 'https://vfile.9mededu.com/met_video/'+pix+'P/'+pixurl[pixurl.length - 1]
            studentVideos.currentTime=pixTime
        },
        gotit(){
            if(this.student_product_state === 0){
                this.$router.push({name: 'onlineStudy',query: {id: this.$route.query.currimid}})
            }else {
                PostData('student_product/updateStudentProduct', {student_product_id: this.student_product_id, is_alert: 0}).then(r => {
                    if(r.res_code) this.showModal(this.resData)
                })
            }
        },
        startTest(){
            this.isTestStart = false
            this.showCountdown = true
            this.countDown()
        },
        goText(){
            this.testshow = false
            this.testselectid = 0
            this.checkans = false
            this.showVideo = true
            this.getvideo("video_page")
        },
        scoreSuccess(){
            this.passTest()
        },
        //继续看课
        goStudy(){
            this.showScoreRes = false
            if(this.passState === 1) this.scoreSuccess()
            else {
                const child = this.scoreItem.children&&this.scoreItem.children
                const ITEMX = child.slice(0, child.length-1)
                let ita = ITEMX[0], isAllFinish = [], itemScoreFail = null, videoItem = [], isCurItem = [];
                ITEMX.forEach((ix, h) => {
                    isAllFinish.push(ix.finish_state)
                    if(ix.finish_state === 0 || ix.finish_state === 1 ) isCurItem.push(ix)
                    if(!ix.is_lock&&ix.type === 0) videoItem.push(h)
                })
                if(!isAllFinish.includes(0)&&!isAllFinish.includes(1)){
                    if(videoItem.length>0) itemScoreFail = ITEMX[videoItem[0]]
                    else itemScoreFail = ita
                }else itemScoreFail = isCurItem[0]
                if(itemScoreFail){
                    const item = itemScoreFail
                    if(item.type === 0) { 
                        if(this.selectids !== item.id)  this.getItemData(item.id, 0, item.next_catalog_id, item.position, item.rate_state, item.curriculum_id)
                        else video.play()
                    }
                    if(item.type === 1 || item.type === 2)  this.playTest(item.id, item.type, item.finish_state, item.next_catalog_id, item.curriculum_id)
                    if(item.type === 3) this.getItemData(item.id, item.type, item.next_catalog_id,item.curriculum_id)
                }
            }
        },
        scoreResult({pass_state, right_count, wrong_count}){
            this.passState = pass_state
            this.rightCount = right_count
            this.WrongCount = wrong_count
            this.showScoreRes = true
            testSpeedChange(this.cataId,this.$route.query.id?this.$route.query.id:Cookies.get("classid"), null).then(res => {})
        },
        closeDataModal(){
            this.showData = false
        },
        closeScoreModal(){
            this.showScore = false
        },
        openScore(t, i, changes_curid){
            // console.log(t, this.study_mode,'MMM')
            this.changeURLParam('id',changes_curid)
            this.isDisableScore = t.children[t.children.length-1].finish_state == 2 && this.study_mode == 1
            this.nextCataLogId = t.children[t.children.length-1].next_catalog_id
            this.scoreItem = t
            this.cataId = t.children[t.children.length-1].id
            this.selectids = this.cataId
            //获取评分表
            PostData('product/curriculum_online_catalog/getScoreTableWeb',{ catalog_id: t.id, section_id: this.cataId }).then(r => {
                if(r.res_code == 1){
                    this.showScore = true
                    this.examiner_score_table_id = r.data.examiner_score_table_id
                    this.scInfo = r.data.score_table_info
                    this.scList = r.data.score_table_list
                    this.scoreTitle = r.data.score_table_info&&r.data.score_table_info.title
                    if(video) video.pause()
                    this.setRecordChange(this.cataId, this.nextCataLogId)
                }
            })
        },
        changeTab(types){
           this.tabtype = types
           sessionStorage.setItem('STUDYTABPANE', types)
           this.setInit(types)
       },
       closeModal(){
        this.showVideo = true
        this.show = false
       },
       confirm(){
            if(this.type&&this.type === 3){
                this.$router.push({
                    path:"/myStudyDetial",
                    query:{
                        currimid:this.$route.query.currimid,
                        id:this.form.next_curriculum_id,
                        currname:this.form.next_curriculum_title
                    }
                })
                window.location.reload();
            }
       },
       changePops(){
           changePop(this.$route.query.id?this.$route.query.id:Cookies.get("classid")).then(res => {
            })
       },
       //重新答题
       rePlayTest(){
           this.checkans = false
           if(this.isTestRefrch)  {
               this.closetest()
               if(this.isLastSates){
                    this.modalTitle = '本次考核失败，您的学习次数已达上限，该课程失效，若需继续学习，请重新购买课程！'
                    this.showData = true
                    this.btnText = '返回'
                    this.mType = 'RestrictedLearning'
                    this.student_product_state = 0
               }else this.$router.push({name: 'onlineStudy',query: {id: this.$route.query.currimid}})
           }
           else{
                this.testselectid = 0
                this.playTest(this.selectids,this.lasttesttype, this.testFinishState,this.nextCataLogId,this.$route.query.id)
                this.$forceUpdate()
           }
       },
       //测验通过
       passTest(){
           this.testshow = false
           this.testselectid = 0
           this.checkans = false
           this.getvideo()
           this.$forceUpdate()
           this.showVideo = true
       },
       //展开隐藏小节
       handleOpen(id,ids){
            if (this.form.curriculum_detail[id].chapter_list[ids].close == 2) {
                this.form.curriculum_detail[id].chapter_list[ids].close = 1
            }else{
                this.form.curriculum_detail[id].chapter_list[ids].close = 2
            }
            this.$forceUpdate()
       },
       setRecordChange(section_id, next_catalog_id){
        //    console.log(section_id, next_catalog_id,'section_id, next_catalog_id');
            catalogRecordChange(section_id,this.$route.query.id?this.$route.query.id:Cookies.get("classid"), +this.$route.query.currimid, 0, [section_id, next_catalog_id]).then(res => {})
       },
       //播放视频
       playVideo(section_id, type, next_catalog_id, position, da){
           if(da){
            this.nextCataLogId = next_catalog_id
            this.showVideo = true
            this.checkUser(0) 
            this.formurl = da.video_url
            this.selectids = section_id
            this.lastvideoid = section_id
            var video = document.getElementById("video");
            // console.log(position,'positionposition')
            video.currentTime = position==(parseInt(da.duration)) ? 0 : position
            video.play()
           }
       },
       hideCheck(types){
           if (types == 0) {
               this.getvideo("video_page")
               this.$forceUpdate()
           }
           this.checkans = false
           this.showVideo = true
       },
       //返回上一页
       goback() {
            if(this.checkusers) clearInterval(this.checkusers)
            console.log(this.checkusers,'this.checkusers');
            if (this.$route.name == "mydesc") {
                this.handleLogOut().then(() => {
                this.$router.push({
                    name: "login"
                });
                });
            } else {
                this.$router.push({
                    path:"/myStudy/onlineStudy",
                    query:{
                        id:this.$route.query.currimid
                    }
                })
            }
        },
        //下载文件
        downData(testid, testtype, da){
            clearTimeout(this.countd)
            this.lasttesttype = testtype
            this.checkUser(0) 
            this.testpass = false
            this.selectids = testid
            this.clearIn = true
            var video = document.getElementById("video");
            video.pause()
            this.showVideo = true
            this.testingtype = testtype
            if(da){
                this.activeData = da
                this.dataTitle = da.attachment_name
                this.mType = 'study-data'
                this.btnText = '知道了'
                this.modalTitle = '移动端暂不支持资料下载，请使用电脑端登录下载并解锁课程！'
                this.showData = true
            }
        },
        deleteCatalog(){
            MessageBox({title: '提示', message: '课程已发生变化，当前章节已删除 ！', confirmButtonText: '好的，知道了', confirmButtonClass: 'score-confirm-btn'}).then(action => {
                this.getvideo()
            });
        },
        //开始测试
       playTest(testid,testtype, finish_state, next_catalog_id,change_curid){
            this.changeURLParam('id',change_curid)
            clearTimeout(this.countd)
            this.lasttesttype = testtype
            this.testFinishState = finish_state
            this.checkUser(0) 
            this.testpass = false
            this.selectids = testid
            this.nextCataLogId = next_catalog_id
            this.clearIn = true
            var video = document.getElementById("video");
            video.pause()
            this.showVideo = false
            this.testingtype = testtype
            gettestlist(testid).then(res => {
                if (res.res_code == 1) {
                    if(res.data.length>0){
                        this.testbody = res.data
                        this.testshow = true
                        this.countnumber = res.data.length * 60
                        this.isTest = testtype == 1
                        this.isTestStart = testtype == 1
                        this.showCountdown = false
                        this.isLimitFinish = false
                        this.testselectid = 0
                        if(testtype == 1) { 
                            this.testInfo = res.data[0]
                            if(this.testInfo.test_mode&&this.testInfo.test_count) this.isTestDisabled = this.testInfo.test_count === this.testInfo.user_test_count
                            console.log(this.isTestDisabled,'isTestDisabled');
                            if(this.study_mode == 1&&finish_state==2){ //编号 2775 当产品限制次数时， 测验可以查看， 打开的页面保留原有做题痕迹
                                this.isTestDisabled = true
                                this.isLimitFinish = true
                                this.startTest()
                            }
                        }else{
                            this.isTestDisabled = false
                        }
                        this.testbody.map((item, l) => {
                            item.content = JSON.parse(item.content)   
                            item.limit = this.isLimitFinish
                            if(this.isLimitFinish){
                                const { answerList } = item.content
                                if(answerList.length>0){
                                    answerList.map((ix, m) => {
                                        ix.limitCom = item.answers.includes(m)
                                    })
                                }
                            }
                        })
                        this.setRecordChange(testid, next_catalog_id)
                    }else this.deleteCatalog()
                }
            })
       },
       //倒计时
       countDown(){
            this.countd = setInterval(() => {
               if (this.clearIn) {
                if (this.countnumber == 0) {
                   this.countnumber = 60
                   this.handleuptest()
                   clearTimeout(this.countd)
                }else{
                    this.countnumber = this.countnumber-1
                }  
               }else{
                  clearTimeout(this.countd) 
               }
           }, 1000);
       },
       closetest(){
           this.testshow = false
           this.clearIn = false
           this.showVideo = true
       },
       //选择选项
       chiose(ids,ids2,result, limit){
           if(!limit){
                let add = this.testbody[ids].content
                if (result.length == 3) {
                    for (let p = 0; p < add.answerList.length; p++) {
                        if (add.answerList[p].choise == ids2) {
                            add.answerList[p].choise = -1
                            this.testbody[ids].content = add
                        }else{
                            add.answerList[p].choise = ids2
                            this.testbody[ids].content = add
                        }     
                    }
                    console.log(this.testbody[ids], ids2,'this.testbody[ids]');
                }else{
                    for (let p = 0; p < add.answerList.length; p++) {
                        if (p == ids2) {
                        if (add.answerList[p].choise == true) {
                            add.answerList[p].choise = false
                            this.testbody[ids].content = add
                            }else{
                                add.answerList[p].choise = true
                                this.testbody[ids].content = add
                            }    
                        } 
                    }
                }
                this.$forceUpdate()
           }
       },
       //获取小节信息
       getItemData(catalog_id, catalog_type, next_catalog_id, position, rate_state,changes_curid){
        this.changeURLParam('id',changes_curid)
        PostData('curriculum_online/getSectionDetail', {section_id: catalog_id}).then(res => {
            if(res.res_code == 1) {
                this.nextCataLogId = next_catalog_id
                if(catalog_type === 3) {
                    if(res.data.data_list.length>0) { 
                        this.downData(catalog_id, catalog_type, next_catalog_id,res.data.data_list[0])
                        this.setRecordChange(catalog_id, next_catalog_id)
                    }
                    else this.deleteCatalog()
                }
                if(catalog_type === 0) {
                    if(res.data.video_list.length>0) { 
                        this.playVideo(catalog_id, catalog_type, next_catalog_id, position,res.data.video_list[0])
                        this.setRecordChange(catalog_id, next_catalog_id)
                    }else this.deleteCatalog()
                }
            }else Toast(res.msg)
        })
       },
       setPlayItem({id, type, finish, next_catalog_id, next_type, position, is_lock, rate_state, next_finish, next_is_lock, finish_state, next_position, two_catalog_id, two_type, two_is_lock, two_position, two_finish, curriculum_id}){
           console.log(rate_state,id, type, 'catalog_id, catalog_type', type, is_lock, next_catalog_id, next_type, finish);
            if(is_lock) Toast('课程已发生变化，当前章节暂未解锁 ！ ')
            else{
                if(rate_state === 0) {
                    if(type === 0 || type == 3) this.getItemData(id, type, next_catalog_id, position, rate_state,curriculum_id)
                    if(type == 1 || type == 2) this.playTest(id, type, finish_state, next_catalog_id,curriculum_id)
                    if(type == 4 && !finish) this.scoreModal()
                }
                if(rate_state === 1&&next_type!='next_type'){
                    if(next_is_lock) Toast('课程已发生变化，当前章节暂未解锁 ！ ')
                    else{
                        if(next_type === 0 || next_type == 3) this.getItemData(next_catalog_id, next_type, id, next_position, rate_state,curriculum_id)
                        if(next_type == 1 || next_type == 2) this.playTest(next_catalog_id, next_type, next_finish ? 2 : 0, id,curriculum_id)
                        console.log(next_type, next_finish, two_catalog_id, two_type);
                        if(next_type == 4){
                            if(next_finish){
                                console.log(two_catalog_id, two_type,'two_catalog_id, two_type');
                                if(!two_is_lock&&two_type!='two_type'){
                                    if(two_type === 0 || two_type== 3) this.getItemData(two_catalog_id, two_type, id, two_position, rate_state,curriculum_id)
                                    if(two_type == 1 || two_type== 2) this.playTest(two_catalog_id, two_type, two_finish ? 2 : 0, id,curriculum_id)
                                }else Toast("课程已发生变化，当前章节暂未解锁 ！ ")
                            }else this.scoreModal() 
                        }
                    }
                }
            }
       },
        studyActiveItem(d){
            let activeItem = null
            const list = d.curriculum_catalog
            list.map((t, i) => {
                if(t.children.length>0){
                    t.children.map((it, l) => {
                        if(l===(t.children.length - 1)) {
                            if((i + 1) < list.length&&list[i + 1].children&&list[i + 1].children.length>0){
                                it.next_catalog_id = list[i + 1].children[0].id
                                it.next_type = list[i + 1].children[0].type
                                it.next_finish = list[i + 1].children[0].finish
                                it.next_position = list[i + 1].children[0].position
                                it.next_is_lock = list[i + 1].children[0].is_lock
                            }else{
                                it.next_catalog_id = 'next_curriculum'
                                it.next_type = 'next_type'
                                it.next_finish = 'next_finish'
                                it.next_position = 'next_position'
                                it.next_is_lock = 'next_is_lock'
                            }
                        }else {
                            it.next_catalog_id = t.children[l + 1].id
                            it.next_type = t.children[l + 1].type
                            it.next_finish = t.children[l + 1].finish
                            it.next_position = t.children[l + 1].position
                            it.next_is_lock = t.children[l + 1].is_lock
                        }
                        if(l===(t.children.length - 2)&&it.next_type==4&&it.next_finish) {
                            it.two_catalog_id = list.length === (i + 1) ?  'next_curriculum' : list[i + 1].children[0].id
                            it.two_type = list.length === (i + 1) ?  'two_type' : list[i + 1].children[0].type
                            it.two_is_lock = list.length === (i + 1) ?  'two_is_lock' : list[i + 1].children[0].is_lock
                            it.two_position = list.length === (i + 1) ?  'two_position' : list[i + 1].children[0].position
                            it.two_finish = list.length === (i + 1) ?  'two_finish' : list[i + 1].children[0].finish
                        }
                        if(it.id === d.record_section.catalog_id) activeItem = it
                    })
                }
            })
            if(d.record_section.catalog_id === 0) activeItem = list[0].children[0]
            // console.log(activeItem,'activeItem');
            if(activeItem) this.setPlayItem(activeItem)
            else Toast('课程已发生变化，之前学习的章节已删除 ！')
       },
       showModal(d){
           this.paneInit(() => {
                const next_online_id = d.next_curriculum_id
                const {finish_state, is_comment, is_pop} = d.curriculum_detail[0]
                const {evaluate_state, user_study_count, study_count, qa_state} = d.product_info
                this.isLastSates = +(+user_study_count + 1) === study_count
                if(qa_state&&this.tabList.length==3) this.tabList.splice(1,0, {id: 2, name: '问答'})
                if(finish_state === 2){ 
                    if(is_comment === 0&&evaluate_state){
                        this.evaluateTit = []
                        PostData('product/getEvaluateByProduct',{ product_id: +this.$route.query.currimid }).then(res => {
                            if(res.data.curriculum_evaluate.length == 5){
                                res.data.curriculum_evaluate.map((t) => {
                                    this.evaluateTit.push({name: t.evaluate_content})
                                })
                                setTimeout(() => {
                                    this.testshow = false
                                    video.pause()
                                    this.showVideo = false
                                    this.scoreWindow = true
                                }, 100);
                            }
                        })
                    }else{
                        console.log(is_pop,next_online_id,'next_online_id');
                        if (is_pop === 0) {
                            setTimeout(() => {
                                this.testshow = false
                                video.pause()
                                this.showVideo = false
                            }, 100);
                            if (next_online_id > 0) {
                                this.setModal(3,this.imgUrl3,'继续学习','恭喜您完成本次课程！再接再厉！', true,true,this.$route.query.currimid)
                            }else{
                                this.setModal(3,this.imgUrl3,'返回','恭喜您完成所有课程！', true,false,this.$route.query.currimid)
                            }
                            this.changePops()
                        }else this.studyActiveItem(d)
                    }
                }else this.studyActiveItem(d)
           })
       },
       getvideo(){
           getCatalogList(+this.$route.query.currimid, +this.$route.query.id).then(res => {
            //    console.log(res);
               if(res.res_code === 1){
                    if(res.data[0].online_list.length === 0) Toast('课程不存在，请返回学习中心 ！')
                    const onlines = res.data[0].online_list.length > 0 ? res.data[0].online_list[0] : null
                    const d = {
                        next_curriculum_id: onlines ? res.data[0].next_online_id : 0,
                        next_curriculum_title: onlines ?  res.data[0].next_online_title : 0,
                        curriculum_catalog: onlines ? onlines.chapter_list : [],
                        curriculum_detail: onlines ? res.data[0].online_list : [{
                            title: '',
                            description: '',
                            data_num: 0,
                            homework_num: 0,
                            finish_state: 0,
                            is_comment: 0,
                            is_pop: 0,
                            is_lock: false
                        }],
                        product_info: onlines ? res.data[0] : {},
                        record_section: {
                            catalog_id: onlines ? onlines.record_last_section_id : 0,
                            chapter_id: onlines ? onlines.record_last_chapter_id : 0,
                            catalog_type: onlines ? onlines.record_last_section_type : 0,
                            finish: onlines ? onlines.record_last_section_finish : 0
                        }
                    }
                    this.form = d
                    // console.log(this.form);
                    this.resData = d
                    this.headermsg = d.product_info.title
                    const {study_mode, study_count, user_study_count, is_alert, student_product_id, student_product_state} = d.product_info
                    this.study_mode = study_mode
                    this.student_product_id = student_product_id
                    if(this.form.curriculum_catalog.length>0){
                        for (let i = 0; i < this.form.curriculum_catalog.length; i++) {
                            this.form.curriculum_catalog[i].close = 1
                            this.form.curriculum_catalog[i].score_is_lock = false
                            if(this.form.curriculum_catalog[i].score_table_state === 1) {
                                this.isScoreTable = true
                                const ITEMS = this.form.curriculum_catalog[i]
                                this.form.curriculum_catalog[i].score_is_lock = ITEMS.children[ITEMS.children.length - 1].is_lock
                            }
                        }
                        if(!res.data[0].online_list[0].is_lock){
                            if(study_mode == 1&&is_alert == 1) {
                                const state = +student_product_state
                                const title = state === 0 ? '本次考核失败，您的学习次数已达上限，该课程失效，若需继续学习，请重新购买课程！' : 
                                `该课程限制学习次数在最多${study_count}次，您已学习${user_study_count}次，现开启第${+user_study_count + 1}轮学习，请认真学习，在限制次数内，通过最终考核，否则，课程将会失效！`
                                this.modalTitle = title
                                this.showData = true
                                this.btnText = state === 0 ? '返回' : '知道了'
                                this.student_product_state = state
                                this.mType = 'RestrictedLearning'
                            }else this.showModal(d)
                        }else {
                            Toast('课程暂未解锁 ！')
                        }
                    }
               }
           })
       },
       setModal(type, img, text, msg, b, d,p){
           this.imgUrl = img
           this.btnText = text
           this.message = msg
           this.show = true
           this.back = b
           this.type = type
           this.title = type&&type!=3 ? '随堂测验' : ''
           this.last = d
           this.idsnumb = p
       },
       handleuptest(){
            let numb = 0
            let all_numb = 0
            let anwserD1 = []
            console.log(this.testbody,'this.testbody');
            for (let i = 0; i < this.testbody.length; i++) {
                anwserD1.push({answer: 0, indexArr: [], video_test_detail_id: this.testbody[i].video_test_detail_id, score_count: this.testbody[i].score_count})
                let ads = this.testbody[i].content
                if (this.testbody[i].result.length == 3) {
                    for (let p = 0; p < ads.answerList.length; p++) {
                        all_numb += 1
                        if (ads.answerList[p].index === ads.answerList[p].choise){
                            anwserD1[i].indexArr.push(ads.answerList[p].choise)
                        }
                        if (ads.answerList[p].answer == true) {
                            if (ads.answerList[p].index === ads.answerList[p].choise) {
                                numb += 1
                            }
                        }else{
                            if (ads.answerList[p].index !== ads.answerList[p].choise) {
                                numb += 1
                            }
                        }
                    }
                }else{
                    for (let p = 0; p < ads.answerList.length; p++) {
                        all_numb += 1
                        if(Boolean(ads.answerList[p].choise))  anwserD1[i].indexArr.push(p)
                        if ( Boolean(ads.answerList[p].answer) === Boolean(ads.answerList[p].choise)) {
                            numb += 1
                        }
                    }
                }  
                anwserD1[i].answer = JSON.stringify(anwserD1[i].indexArr) === this.testbody[i].result ? 1 : 0
            }
            let da = {
                product_id: +this.$route.query.currimid,
                curriculum_id: +this.$route.query.id,
                video_test_id: this.testbody[0].id,
                detail_list: anwserD1,
            }
            PostData('video/video/addTestHistory', da).then(r => {
                if(r.res_code == 1){
                    const {pass_mode, is_pass, right_count, student_score_count, is_refresh} = r.data
                    const achievement = pass_mode ? student_score_count + '分' : '答对' + right_count + '题'
                    this.isTestRefrch = is_refresh
                    this.scoreRes = '您的成绩为：' + achievement
                    if(is_refresh) app.isShowClose = false
                    if(is_pass){
                        this.showCountdown = false
                        clearTimeout(this.countd)
                        this.checkans = true
                        this.checkanstype = 0
                        this.testshow = false
                        testSpeedChange(this.selectids,this.$route.query.id?this.$route.query.id:Cookies.get("classid"), null).then(res => {
                            if(res.res_code === 1) {
                            }
                        })
                    }else{
                        this.showCountdown = false
                        clearTimeout(this.countd)
                        this.checkans = true
                        this.checkanstype = 1
                        this.testshow = false
                    }
                }
            })
       },
       nexttest(){
           this.testselectid = this.testselectid+1
       },
       lasttest(){
           if (this.testselectid == 0) {
          }else{
               this.testselectid = this.testselectid-1
           }
       },
       gocheck(){
           window.open(this.cloudauthPageUrl)
       },
       checkUser(num){
           var video = document.getElementById("video");
           if(video){
               console.log(this.$route.query.id);
                catalogDurationChange(this.lastvideoid,this.$route.query.id,video.currentTime,num).then(res => {
                    if (res.res_code == 1) {
                        console.log(res.data.is_open_auth, res.data)
                        if (res.data.need_certify == 1&&res.data.is_open_auth === 1) { 
                            video.pause()
                            this.showVideo = false
                            setTimeout(() => {
                                this.testshow = false
                            }, 100);
                            getVerifyToken(res.data.userinfo.realname,res.data.userinfo.id_card_number).then(res2 => {
                                if (res2.res_code == 1) {
                                    if (this.env == "production") {
                                        let aurl = encodeURIComponent(`${BaseSizeUrl}/myRetestSingle?currimid=`+this.$route.query.currimid+"&id="+this.$route.query.id+"&currname="+this.$route.query.currname+"&check=1")
                                        this.cloudauthPageUrl = res2.data.cloudauthPageUrl + "&successRedirect=" + aurl
                                    }else{
                                        let burl = encodeURIComponent(`${BaseSizeUrl}/myRetestSingle?currimid=`+this.$route.query.currimid+"&id="+this.$route.query.id+"&currname="+this.$route.query.currname+"&check=1")
                                        this.cloudauthPageUrl = res2.data.cloudauthPageUrl + "&successRedirect=" + burl
                                    }
                                }else{
                                    console.log(res2.msg);
                                }
                            })
                        }
                    }else{
                        console.log(res.msg);
                    }
                })
           }
       },
       isloke(){
           Toast("该课程暂未解锁!")
       },
       closeScore(){
           this.showVideo = true
           this.scoreWindow = false
       },
       handleSingleScore(){
            this.$refs.trainscore.handleSingleSend(this.$route.query.id)
            if (Cookies.get("trainscore") == 1) {
                this.trainsuccess = true
                this.scoreWindow = false
                this.showVideo = true
                this.getvideo();
                this.$forceUpdate();
                setTimeout(() => {
                    this.trainsuccess = false
                }, 2000);
            }
        },
        checkUsers(){
            this.checkuser = false
        },
        scoreModal(){
            MessageBox({title: '提示', message: '请完成评分表 ！', confirmButtonClass: 'score-confirm-btn'}).then(action => {
            });
        },
        getDataType1(){
            this.env = process.env.NODE_ENV
            if (this.$route.query.id && this.$route.query.currname) {
                Cookies.set("classid",this.$route.query.id)
                Cookies.set("currname",this.$route.query.currname)
            }
            var video = document.getElementById("video");
            video.addEventListener('ended',() =>{  
                videoSpeedChange(this.selectids,this.$route.query.id?this.$route.query.id:Cookies.get("classid"), null).then(res => {
                    if (res.res_code == 1) this.getvideo()
                })
            })  
            this.getvideo()
            this.checkusers = setInterval(() => {
                if (this.checkuser == false) {
                this.checkUser(10) 
                }
            }, 10000);
            this.checkUser(0) 
        },
        setInit(tab){
            if(tab == 1) { 
              if(+this.$route.query.id)  this.getDataType1()
            }
            if(tab == 2&&this.tabList.length==3) this.tabList.splice(1,0, {id: 2, name: '问答'}) 
        },
        paneInit(fn){
            if(this.isScoreTable){
                PostData('product/getGuideScoreTableState', {product_id: +this.$route.query.currimid}).then(r => {
                    if(r.data.guide_score_table_state === 0) {
                        video.pause()
                        MessageBox({
                            title: '考官您好！',
                            message: '您报名的课程中需要您使用评分表对视频内容进行评分，可以随时点开评分表，进行打分哦 ！',
                            confirmButtonText: '好的，知道了',
                            confirmButtonClass: 'score-confirm-btn'
                        }).then(action => {
                            PostData('product/modifyGuideScoreTableState', {product_id: +this.$route.query.currimid}).then(r => {
                                if(r.res_code == 1){
                                    video.play()
                                    fn()
                                }
                            })
                        });
                    }
                    if(r.data.guide_score_table_state === 1) fn()
                })   
            }else fn()   
        },
        //改变路由参数同时不跳转页面
        changeURLParam(name, value){
            this.urls[0] = value
            var url = document.URL, resultUrl = ''
            var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i')
            var r = window.location.search.substr(1).match(reg);
            var replaceText = name + '=' + value;
            if (r != null) {
                var tmp = url.replace(unescape(name + '=' + r[2]), replaceText);
                resultUrl = (tmp);
            } else {
                if (url.match('[\?]')) {
                    resultUrl = url + '&' + replaceText;
                }
                else {
                    resultUrl = url + '?' + replaceText;
                }
            }
            console.log(this.$route);
            this.$router.push({
                query:merge(this.$route.query,{'id':value})
            })
            // console.log(this.$route);
            history.replaceState(null, null, resultUrl)
        }
    },
    mounted(){
        this.tabtype == 1
        if(this.logTime) clearInterval(this.logTime)
        this.logTime = setInterval(() => {
            this.$config.sendLogTypes(+this.$route.query.currimid, 60, 1)
        }, 60000)
        if(sessionStorage.getItem('STUDYTABPANE')){
            let tab = sessionStorage.getItem('STUDYTABPANE')
            this.tabtype = +tab
            this.setInit(tab)
        }else if(this.tabtype == 1) this.getDataType1()
    },
}
</script>
<style>
    .score-confirm-btn{
        font-size: .16rem !important;
    }
</style>
<style lang="less" scoped>
    .limit-img{
        cursor: not-allowed;
    }
    .s-head{
        position: fixed;
        top: 0;
        height: 2.58rem;
        width: 100%;
    }

    .test-ask-title{
        font-size: .16rem;
    }
    .test-info-text{
        font-size: .16rem;
        margin-bottom: .20rem;
        line-height: .28rem;
        font-family: PingFangSC-Regular;
    }
    .test_info_body{
        margin-bottom: 0.8rem;
        margin-top: 0.3rem;
    }
    .score-res{
        margin-top: .2rem;
        font-size: .14rem !important;
    }
    .score-view{
        display: flex;
        align-items: center;
        justify-content: center;
        height: .5rem;
        .score-btn{
            width: 1.5rem;
            height: .32rem;
            background-color: #fff;
            border: 1px solid #2187FF;
            border-radius: .025rem;
        }
        .disbale-score-btn{
            width: 1.5rem;
            height: .32rem;
            color: #c5c8ce;
            background-color: #f7f7f7;
            background-color: #fff;
            border: 1px solid #dcdee2;
            border-radius: .025rem;
        }
    }
    .tit{
        font-family: PingFangSC-Regular;
        font-size: 0.16rem;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.42rem;
    }
    .stuDetial{
        width: 100%;
        height: 100%;
        background: #fff;
        display: flex;
        flex-direction: column;
        position: relative;
        .stuDetial_main{
            width: 100%;
            margin-top: 2.58rem;
            overflow: hidden;
            flex: 1;
            display: flex;
            flex-direction: column;
            .stuDetial_main_desc{
                display: flex;
                flex-direction: column;
                flex: 1;
                overflow: hidden;
                overflow-y: auto;
                padding-bottom: 0.5rem;
                .stuDetial_main_desc_top{
                    background: #fff;
                    display: flex;
                    height: 0.42rem;
                    min-height: 0.42rem;
                    margin-bottom: 0.1rem;
                    .list{
                        width: 49%;
                    }
                    .text{
                        width: 49%;
                    }
                    .act-tit{
                      .tit;
                      color:  #212121;
                    }
                    .de-tit{
                      .tit;
                      color: #6F808A;
                    }
                    .border_b{
                        border: 1px solid #239BF9;
                        width: 0.5rem;
                        margin: 0 auto;
                    }
                }
                .teacher_top{
                    width: 100%;
                    height: 0.74rem;
                    display: flex;
                    background: #fff;
                   .first_teacher{
                        width: 49%;
                        display: flex;
                    }
                    .last_teacher{
                        width: 49%;
                        display: flex;
                    }
                    img{
                        width: 0.44rem;
                        height: 0.44rem;
                        border-radius: 50%;
                        margin-right: 0.15rem;
                    }
                    .flex{
                        display: flex;
                        margin: 0 auto;
                        margin-top: 0.15rem;
                    }
                    .teacher_name_top{
                        font-family: PingFangSC-Medium;
                        font-size: 0.18rem;
                        color: #212121;
                        letter-spacing: 0;
                        line-height: 0.18rem;
                    }
                    .teacher_name_title{
                        font-family: PingFangSC-Regular;
                        font-size: 0.14rem;
                        color: #8A8A8A;
                        letter-spacing: 0;
                        line-height: 0.14rem;
                        margin-top: 0.12rem;
                    }
                }
                .teacher_bottom{
                    padding: 0.2rem;
                    font-family: PingFangSC-Regular;
                    font-size: 0.14rem;
                    color: #212121;
                    letter-spacing: 1px;
                    text-align: justify;
                }
                .single_desc{
                    display: flex;
                    padding-left: 0.16rem;
                    padding-bottom: 0.1rem;
                    padding-top: 0.1rem;
                    font-family: PingFangSC-Regular;
                    font-size: 0.14rem;
                    color: #212121;
                    letter-spacing: 0;
               }
                .single_desc_select{
                    display: flex;
                    padding-left: 0.16rem;
                    padding-bottom: 0.1rem;
                    padding-top: 0.1rem;
                    font-family: PingFangSC-Regular;
                    font-size: 0.14rem;
                    color: #239BF9;
                    letter-spacing: 0;
                    background: #fff;
                }
                .single_desc_title{
                        padding-left: 0.17rem;
                        word-break: break-all;
                        padding-right: 0.05rem;
                    }
                    .single_desc_play{
                        width: 0.17rem;
                        height: 0.13rem;
                        margin-left: auto;
                        margin-right: 0.16rem;
                        margin-top: 0.04rem;
                    }
                    .single_desc_pen{
                        margin-left: auto;
                        margin-right: 0.16rem;
                        width: 0.16rem;
                        height: 0.16rem;
                    }
                    .single_desc_data{
                        width: 0.16rem;
                        min-width: 0.16rem;
                        height: 0.19rem;
                        margin: auto 0.16rem auto auto;
                    }
                    .single_desc_finish{
                        width: 0.16rem;
                        min-width: 0.16rem;
                        height: 0.16rem;
                        margin-right: 0.04rem;
                        margin-top: 0.02rem;
                    }
                    .single_desc_lock{
                        margin-right: 0.04rem;
                        width: 0.14rem;
                        min-width: 0.14rem;
                        height: 0.18rem;
                    }
                .list_open{
                    color: #ffffff;
                    .single_list{
                        height: 0.5rem;
                        line-height: 0.5rem;
                        padding-left: 0.16rem;
                        background: #fff;
                        font-family: PingFangSC-Regular;
                        font-size: 0.14rem;
                        color: #212121;
                        letter-spacing: 0;
                        display: flex;
                        align-items: center;
                        border-bottom: 1px solid #f0f0f0;
                        img{
                            width: 0.12rem;
                            height: 0.06rem;
                            margin-left: auto;
                            margin-right: 0.16rem;
                       }
                    }
                    .list_open_title{
                        color: #212121;
                        font-size: 0.18rem;
                        padding-left: 0.16rem;
                        padding-top: 0.2rem;
                        padding-bottom: 0.2rem;
                        border-bottom: 1px solid #f0f0f0;
                    }
                }
            }
        }
        .test_main{
            background: #ffffff;
            position: fixed;
            bottom: 0;
            border-radius: 0.15rem 0.15rem 0 0;
            border-radius: 0.15rem 0.15rem 0px 0px;
            width: 100%;
            z-index: 5;
            .margin{
                margin-top: 0.12rem;
                padding-left: 0.2rem;
                padding-right: 0.2rem;
                background: #ffffff;
                max-height: 6rem;
                overflow: auto;
            }
            .test_main_top{
                display: flex;
                margin-bottom: 0.22rem;
                position: absolute;
                width: 94%;
                background: #ffffff;
                p{
                    margin: 0 auto;
                }
                .test_main_top_left{
                    display: flex;
                    position: absolute;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.12rem;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: right;
                        line-height: 0.22rem;
                    }
                    .blue{
                        color: #239BF9;
                    }
                }
                img{
                    width: 0.12rem;
                    height: 0.12rem;
                    margin-top: 0.04rem;
                    position: absolute;
                    right: 0.2rem;
                }
            }
            .test_main_body{
                margin-bottom: 0.2rem;
                margin-top: 0.3rem;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.16rem;
                    color: #333333;
                    letter-spacing: 0.89px;
                    text-align: justify;
                    line-height: 0.24rem;
                }
                img{
                    width: 100%;
                    height: 0.9rem;
                    margin-top: 0.1rem;
                }
                video{
                    width: 100%;
                    height: 0.9rem;
                    margin-top: 0.1rem;
                }
            }
            .test_main_select{
                padding-bottom: 1.6rem;
                .test_main_select_main{
                    display: flex;
                    margin-bottom: 0.15rem;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.14rem;
                        color: #666666;
                        letter-spacing: 0;
                    }
                    img{
                        width: 0.18rem;
                        height: 0.18rem;
                    }
                }
            }
            .test_button{
                position: fixed;
                z-index: 998;
                bottom: 0;
                width: 100%;
                right: 0;
            }
            .test-disabled{
                background: #f7f7f7 !important;
                height: 0.52rem;
                width: 100%;
                p{
                    color: #c5c8ce !important;
                }
            }
            .test_main_button{
                height: 0.52rem;
                background: #239BF9;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 0.18rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 0.52rem;
                }
            }
            .test_main_button_dis{
               background-color: #fff !important;
            }
            .test_main_button2{
                background: #239BF9;
            }
            .test_main_button2{
                display: flex;
                height: 0.52rem;
                .gocheckout{
                    width: 49%;
                    font-family: PingFangSC-Regular;
                    font-size: 0.18rem;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 0.52rem;
                }
                .gocheckout-disabled{
                    background: #f7f7f7 !important;
                    color: #c5c8ce !important;
                    width: 51%;
                    font-family: PingFangSC-Regular;
                    font-size: 0.18rem;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 0.52rem;
                }
                .last_test2{
                    border-right: none !important;
                    width: 100% !important;
                }
                .last_test{
                    background: #ffffff;
                    border-top: 1px solid #239BF9;
                    border-right: 1px solid #239BF9;
                    color: #239BF9;
                }
            }
        }
        .check{
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.40);
            position: absolute;
            top:0;
            bottom: 0;
            z-index: 9999;
            .check_user{
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                margin: auto;
                width: 2.95rem;
                height: 3.39rem;
                background: #ffffff;
                border-radius: 5px;
                .check_user_top{
                    display: flex;
                    background: #4DADFC;
                    height: 1.12rem;
                    border-radius:  5px 5px 0px 0px;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.18rem;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        text-align: center;
                        display: block;
                        margin: 0 auto;
                        margin-top: 0.25rem;
                    }
                    img{
                        width: 0.16rem;
                        height: 0.16rem;
                        position: absolute;
                        right: 0.2rem;
                        top: 0.2rem;
                    }
                }
                .check_user_main{
                    width: 1.01rem;
                    height: 0.93rem;
                    position: absolute;
                    top: 0px;
                    left: 0;
                    right: 0;
                    bottom: 1.26rem;
                    margin: auto;
                }
                .check_user_end{
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 0.14rem;
                        color: #666666;
                        letter-spacing: 0;
                        text-align: center;
                        line-height: 1.6rem;
                    }
                    button{
                        display: block;
                        margin: 0 auto;
                        background: #4DADFC;
                        box-shadow: 0 2px 10px 0 rgba(77,173,252,0.40);
                        border-radius: 18px;
                        border-radius: 18px;
                        width: 1.2rem;
                        height: 0.36rem;
                        font-family: PingFangSC-Medium;
                        font-size: 0.14rem;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        text-align: center;
                    }
                }
            }
        }
    }
    .filterdiv{
        height: 100%;
        position: fixed;
        top: 0; 
        bottom: 0;
        left: 0;
        right: 0;
        background: #252531;
        z-index: 4;
        img{
            position: fixed;
            top: 0;
            width: 100%;
            height: 100%;
        }
    }
    .countdown{
        position: absolute;
        right: 0.2rem;
        top: -0.31rem;
        display: flex;
        align-items: flex-end;
        img{
            width: 0.16rem;
            height: 0.16rem;
            margin-right: 0.05rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.18rem;
            color: #B4B4B4;
            letter-spacing: 0;
            text-align: right;
            line-height: 0.14rem;
        }
    }
    .check_ans{
        position: fixed;
        width: 100%;
        bottom: 0;
        left: 0;
        right: 0;
        background: #FFFFFF;
        border-radius: 15px 15px 0 0;
        border-radius: 15px 15px 0px 0px;
        z-index: 6;
        .check_ans_top{
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #333333;
                letter-spacing: 1px;
                text-align: center;
                margin-top: 0.12rem;
                padding-bottom: 0.11rem;
                border-bottom: 1px solid #fafafa;
            }
            img{
                position: absolute;
                top: 0.19rem;
                right: 0.20rem;
                width: 0.12rem;
                height: 0.12rem;
                cursor: pointer;
            }
        }
        .check_ans_main{
            text-align: center;
            .text2{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #333333;
                margin-bottom: .1rem;
            }
            img{
                width: 1.57rem;
                height: 1.52rem; 
                margin-top: 0.6rem;
                margin-bottom: 0.25rem;   
            }
            .text{
                font-family: PingFangSC-Regular;
                font-size: 0.2rem;
                color: #333333;
                letter-spacing: 0;
                margin-bottom: .1rem;
            }
        }
        .check_ans_bottom{
            height: 0.52rem;
            width: 100%;
            background: #239EFF;
            margin-top: 0.93rem;
            cursor: pointer;
            p{
                font-family: PingFangSC-Regular;
                font-size: 0.18rem;
                color: #FFFFFF;
                letter-spacing: 0.5px;
                text-align: center;
                line-height: 0.53rem;
            }
        }
    }
.train_window{
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  background: rgba(51,51,51,0.50);
  z-index: 9999;
  .train_window_middle{
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: #ffffff;
    height: 5rem;
    border-radius: 15px 15px 0px 0px;
    overflow-y: auto;
    .train_window_top{
      display: flex;
      align-items: center;
      margin-top: 0.12rem;
      padding-bottom: 0.11rem;
      border-bottom: 1px solid #FAFAFA;
      p{
        font-family: PingFangSC-Regular;
        font-size: 0.18rem;
        color: #333333;
        letter-spacing: 1px;
        text-align: center;
        margin: 0 auto;
     }
      img{
        width: 0.12rem;
        height: 0.12rem;
        position: absolute;
        top: 0.2rem;
        right: 0.2rem;
      }
    }
  }
  .train_window_btn{
    width: 100%;
    height: 0.52rem;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #239EFF;
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #FFFFFF;
    letter-spacing: 0;
    text-align: center;
  }
}
.header-main {
  background-image: linear-gradient(90deg, #333333 0%, #333333 100%);
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
  padding-top: 0.22rem;
  display: flex;
  padding-bottom: 0.22rem;
  height: 0.2rem;
  width: 100%;
  z-index: 3;
  p {
    display: block;
    // margin: 0 auto;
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
    top: 0.25rem;
  }
}
.train_success{
    width: 2.3rem;
    height: 1.1rem;
    background: #FFFFFF;
    box-shadow: 0 4px 10px 0 rgba(0,0,0,0.20);
    border-radius: 5px;
    border-radius: 5px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    z-index: 9999;
    .train_success_top{
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        img{
            width: 0.4rem;
            height: 0.4rem;
            margin-right: 0.1rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.2rem;
            color: #212121;
            letter-spacing: 0;
            text-align: justify;
            line-height: 0.18rem;
        }
    }
    .train_success_end{
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #239EFF;
            letter-spacing: 0;
            text-align: center;
            line-height: 0.4rem;
        }
    }
}
    .video_top_head{
        position: absolute;
        right: 0.1rem;
        top: 0.22rem;
        .video_top_btn{
            width: 1rem !important;
            // background: #fff;
            p{
                width: 1rem !important;
                text-align: center;
                font-size: 0.14rem;
            }
        }
        .video_top_end{
            width: 1rem !important;
            background: #fff;
            position: fixed;
            top: 0;
            right: 0;
            p{
                width: 1rem !important;
                text-align: center;
                font-size: 0.12rem;
                padding-top: 0.02rem;
                padding-bottom: 0.02rem;
                color: #333333;
            }
        }
    }
</style>
