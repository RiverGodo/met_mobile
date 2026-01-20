<template>
    <div class="s-view">
       <div class="s-main">
            <p class="grey-regular2">
                总计：{{scInfo.question_count}}题
                <span style="margin-left: 0.2rem">通过标准：
                    <span v-if="scInfo.pass_mode == 1 || scInfo.pass_mode == 2 ">标准分±{{scInfo.float_score_num}}之内</span>
                    <span v-if="scInfo.pass_mode == 2">、</span>
                    <span v-if="scInfo.pass_mode === 0 || scInfo.pass_mode == 2 ">{{scInfo.pass_count}}题</span>
                </span>
            </p>
            <div style="margin-top: .035rem;" class="s-info">
                <div class="sc-item s1">项目</div>
                <div class="sc-item s2">内容</div>
                <div class="sc-item s3">得分</div>
            </div>
            <div v-for="(t,i) in scList" :key="i">
                <div style="background: #F0F0F7;" class="sc-title">{{t.title}}</div>
                <div style="display: flex" v-for="(it,j) in t.content_children" :key="j + 1000">
                    <div class="sc-item2" :style="isIos ? 'width: 84%' : 'width: calc(84% - 1px)'">{{it.content}}</div>
                    <div :class="isDisableScore ? 'dis-sc-item' : ''" @click="openMobileSelects([i, j], it.full_score)" class="sc-item s3">
                        <span>{{it.examiner_answer_score}}</span>
                    </div>
               </div>
                <div style="width: 100%" v-for="(it,j) in t.children" :key="j + 10000">
                    <div style="display: flex;width: 100%" v-if="it.children.length>0">
                        <div style="width: 11%" class="sc-item sc-text-center">{{it.title}}</div>
                        <div style="flex: 1;">
                            <div class="s-flex" v-for="(item, k) in it.content_children" :key="k + 3000">
                                <div :style="isIos ? 'width: 82%' : 'width: calc(81% + 2px)'"  class="sc-item2">{{item.content}}aa</div>
                                <div :style="isIos ? 'width: 18%' : 'width: calc(19% - 1px)'" :class="isDisableScore ? 'dis-sc-item' : ''" @click="openMobileSelects([i, j, k], item.full_score)" class="sc-item">
                                    <span>{{item.examiner_answer_score}}</span>
                                </div>
                           </div>
                            <div class="s-flex" v-for="(itc, m) in it.children" :key="m + 30000">
                                <div :style="isIos ? 'width: 14%' : 'width: calc(13% + 4px)'" lass="sc-item sc-text-center">{{itc.title}}</div>
                                <div class="sc-row">
                                    <div class="s-flex" v-for="(itx, h) in itc.content_children" :key="h + 5000">
                                        <div :style="isIos ? 'width: 79.5%' : 'width: calc(79%)'" class="sc-item2">{{itx.content}}</div>
                                        <div :style="isIos ? 'width: 20.5%' : 'width: calc(21% + 1px)'" :class="isDisableScore ? 'dis-sc-item' : ''" @click="openMobileSelects([i, j, m, h], itx.full_score)" class="sc-item">
                                            <span>{{itx.examiner_answer_score}}</span>
                                        </div>
                                   </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else class="s-flex">
                        <div class="sc-item sc-text-center s1">{{it.title}}</div>
                        <div style="flex: 1">
                            <div style="display: flex;" v-for="(item, k) in it.content_children" :key="k + 3000">
                                <div :style="isIos ? 'width: 79.5%' : 'width: calc(79%)'" class="sc-item2">{{item.content}}</div>
                                <div :style="isIos ? 'width: 20.5%' : 'width: calc(21% + 1px)'" :class="isDisableScore ? 'dis-sc-item' : ''" @click="openMobileSelects([i, j, k], item.full_score)" class="sc-item">
                                    <span>{{item.examiner_answer_score}}</span>
                                </div>
                           </div>
                       </div>
                    </div>
                </div>
            </div>
            <div v-if="scInfo" class="s-info">
                <div class="sc-item s1">合计</div>
                <div class="sc-item s2">{{scInfo.full_score_num}}</div>
                <div class="sc-item s3">{{scoreResultData}}</div>
            </div>
       </div>
       <div class="s-foot">
           <div v-if="!isDisableScore" :class="isFinishScore ? '' : 'sc-grey-btn'" @click="saveScore(false)" class="item">提交</div>
           <div @click="saveScore(true)" class="item save">收起</div>
       </div>
    </div>
</template>
<script>
    import MobileSelect from 'mobile-select'
    //计算得分--内容层级
    let isContentChildren = (t, {bool, scoresData}) => {
        if(t.hasOwnProperty('content_children')&&t.content_children.length>0){
            t.content_children.forEach(it => {
                bool = bool&&(it.examiner_answer_score > 0 || it.examiner_answer_score === 0 || it.examiner_answer_score === '0')
                let score = it.examiner_answer_score&&it.examiner_answer_score!=null ? +it.examiner_answer_score : 0
                scoresData += score
            })
        }
        return {bool, scoresData}
    }
    let scoresInit = () => {
        return {
            bool: true,
            scoresData: 0
        }
    }
    //计算得分--三级数据
    let isScoreFinsh = (list, {bool, scoresData}) => {
        list.map((t) => {
            let da = isContentChildren(t, {bool, scoresData})
            bool = bool&&da.bool
            scoresData = da.scoresData
            if(t.hasOwnProperty('children')&&t.children.length>0){
                t.children.map((it) => {
                    let da2 = isContentChildren(it, {bool, scoresData})
                    bool = bool&&da2.bool
                    scoresData = da2.scoresData
                    if(it.hasOwnProperty('children')&&it.children.length>0){
                        it.children.map((itc) => {
                            let da3 = isContentChildren(itc, {bool, scoresData})
                            //bool是否提交
                            bool = bool&&da3.bool
                            scoresData = da3.scoresData
                        })
                    }
                })
            }
        })
        return {bool, scoresData}
    }
    export default {
        props: {
            scInfo: {},
            scList: {},
            show: {},
            scoreId: {},
            cataId: {},
            isDisableScore: {}
        },
        watch: {
            scList(_new){
                this.list = _new
            },
            scoreId(_new){
                this.examiner_score_table_id = _new
            }
        },
        data() {
            return {
                scoreResultData: 0,
                isFinishScore: false,
                list: [],
                activeSel: '',
                sheetVisible: false,
                activeIndex: [],
                examiner_score_table_id: 0.
            }
        },
        computed: {
            isIos(){
                return IsIos
            }
        },
        mounted(){
            this.list = this.scList
            this.examiner_score_table_id = this.scoreId
            this.setInit()
        },
        methods: {
            //设置下拉分数选项
            setFullData(num){
                let arr = []
                for(let i = num ; i > -1; i --){
                    let text = i == num ? '满分 ' + num : i
                    let text2 = (i + 0.5) == num ? '满分 ' + num : i + 0.5
                    if(i != (num)) arr.push({id: i + 0.5, value: text2})
                    arr.push({id: i, value: text})
                }
                return arr
            },
            //下拉分数
            openMobileSelects(active, full){
                if(!this.isDisableScore){
                    this.activeIndex = active
                    let doc = document.createElement('div')
                    doc.id = 'MobileSelects'
                    document.body.appendChild(doc)
                    let mobileSelects = new MobileSelect({
                        trigger: "#MobileSelects",
                        title: "选择分数",
                        wheels: [ {  data: this.setFullData(full) } ],
                        keyMap: {  id: "id", value: "value" },
                        triggerDisplayData: false,
                        callback: (ids, data) => {
                            const score = data[0].id
                            this.setItemData(score)
                        }
                    });
                    doc = document.getElementById('MobileSelects')
                    doc.click()
                    doc.remove()
                }
            },
            //score_table_details处理参数
            getScoreData(list, d = []){
                list.map((t) => {
                    if(t.hasOwnProperty('content_children')&&t.content_children.length>0){
                        t.content_children.forEach(it => {
                            d.push({score_table_detail_id: it.id, examiner_answer_score: it.examiner_answer_score})
                        })
                    }
                    if(t.hasOwnProperty('children')&&t.children.length>0){
                        return this.getScoreData(t.children, d)
                    }
                })
                return d
            },
            //具体的接口方法
            setScore(url, d, bool){
                PostData('product/curriculum_online_catalog/' + url, d).then(r => {
                    if(r.res_code == 1){
                        let studentVideos = document.getElementById('video')
                        this.sClose()
                        if(this.isFinishScore&&!bool) {
                            this.$emit('score-result', r.data)
                            if(r.data.pass_state === 1 ) if(studentVideos) studentVideos.play()
                        }else{
                            if(studentVideos) studentVideos.play()
                        }
                    }
                })
            },
            //提交与保存评分
            saveScore(bool){
                let da = this.getScoreData(this.list)
                let d = {
                    score_table_id: this.scInfo.id, 
                    examiner_score_table_id: this.examiner_score_table_id,
                    score_table_details: da,
                    catalog_id: this.cataId
                }
                let url = ''
                if(bool) url = 'scoreByExaminer'
                else url = this.isFinishScore ? 'submitScoreByExaminer' : 'scoreByExaminer'
                this.setScore(url, d, bool)
            },
            setInit(){
                let da = isScoreFinsh(this.list, scoresInit())
                this.scoreResultData = da.scoresData
                this.isFinishScore = da.bool
            },
            sClose(){
                this.$emit('sClose')
            },
            openSelect(active){
                const DOC = document.getElementsByClassName('v-modal')[0]
                if(!DOC){
                    this.activeIndex = active
                    this.sheetVisible = true
                    this.activeSel = ''
                    active.forEach((t, i) => {
                    if((active.length - 1) === i) this.activeSel += t
                    else this.activeSel += t + 'act'
                    })
                }
            },
            isScFinsh(){
                this.scoreResultData = 0
                this.isFinishScore = 0
                let da = isScoreFinsh(this.scList, scoresInit())
                this.scoreResultData = da.scoresData
                this.isFinishScore = da.bool
            },
            //设置得分
            setItemData(name){
                const [i, j, k, h] = this.activeIndex
                let t = this.list[i]
                if(this.activeIndex.length == 2){
                    let it = t.content_children[j] 
                    it.examiner_answer_score = name
                }
                if(this.activeIndex.length > 2){
                    let item = t.children[j]
                    if(this.activeIndex.length == 3){
                        let its = item.content_children[k]
                        its.examiner_answer_score = name
                    }
                    if(this.activeIndex.length == 4){
                        let itx = item.children[k]
                        let its = itx.content_children[h]
                        its.examiner_answer_score = name
                    }
                }
                this.list.splice(i, 1, t)
                this.isScFinsh()
                this.$forceUpdate()
            },
            actionsData(num){
                let arr = [{name: `选择分数` }]
                let item = (i) => {
                    return {
                        name: i,
                        method: (it) => {
                            let name = typeof it.name == 'string' ? +it.name.split(' ')[1] : it.name
                            this.setItemData(name)
                        }
                    }
                }
                for(let i = num ; i > -1; i --){
                    let text = i == num ? '满分 ' + i : i
                    if(i != (num)) arr.push(item(i + 0.5))
                    arr.push(item(text))
                }
                return arr
            }
        },
    }
</script>
<style lang="less" scoped>
    .sc-grey-btn{
        background-color: #f7f7f7;
        color: #c5c8ce;
    }
    .s-view{
        .dis-sc-item{
            .sc-grey-btn;
            cursor: not-allowed;
        }
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
        .s-main{
            flex: 1;
            width: 100%;
            padding: 0.1rem;
            box-sizing: border-box;
            overflow: hidden;
            overflow-y: auto;
            .sel-seore {
                height: 3rem !important;
                display: flex;
                flex-direction: column;
                /deep/ .mint-actionsheet-list {
                    flex: 1;
                    overflow: hidden;
                    overflow-y: auto;
                }
            }
            .s-flex{
                display: flex;
                width: 100%;
            }
            .s-info{
                width: 100%;
                display: flex;
            }
            .s1{
                width: 22%;
            }
            .s2{
                width: 62%;
            }
            .s3{
                width: 16%;
            }
            .s5{
                width: calc(21% + 1px)
            }
            .sc-row{
                display: flex;
                flex-direction: column;
                width: 100%
            }
            .sc-text-center{
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .sc-title {
                padding: 0.035rem 0.02rem;
                min-height: .27rem;
                line-height: .20rem;
                text-align: center;
                font-family: PingFangSC-Medium;
                font-size: .14rem;
                color: #212121;
                box-sizing: border-box;
                position: relative;
                &:after{
                    content:" ";
                    position:absolute;
                    top: 0;
                    left: 0;
                    width: 200%;
                    height: 200%;
                    transform: scale(0.5);
                    transform-origin: left top;
                    box-sizing: border-box;
                    border: 0.01rem solid #ddd;
                }
                width: 100%;
                box-sizing: border-box;
                background: #F0F0F7;
            }
            .sc-item {
                padding: 0.035rem 0.02rem;
                min-height: .27rem;
                line-height: .20rem;
                text-align: center;
                font-family: PingFangSC-Regular;
                position: relative;
                &:after{
                    content:" ";
                    position:absolute;
                    top: 0;
                    left: 0;
                    width: 200%;
                    height: 200%;
                    transform: scale(0.5);
                    transform-origin: left top;
                    box-sizing: border-box;
                    border: 0.01rem solid #ddd;
                }
                font-family: PingFangSC-Regular;
                font-size: .14rem;
                color: #212121;
                box-sizing: border-box;
            }
            .sc-item2{
                .sc-item;
                text-align: left;
            }
        }
        .s-foot{
            height: 0.5rem;
            display: flex;
            border-top: 1px solid #f0f0f7;
            .item{
                flex: 1;
                font-family: PingFangSC-Regular;
                font-size: .16rem;
                text-align: center;
                line-height: 0.5rem;
            }
            .save{
                color:#2187FF;
                border-left: 1px solid #f0f0f7;
            }
        }
    }
</style>