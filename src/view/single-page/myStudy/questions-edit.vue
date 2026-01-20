<template>
    <div class="questions-edit-main">
        <heads @clear="clear" @confirm="confirm" backTit="取消" isBackType :title="typeTitle" operation="提交" />
        <div class="questions-edit">
            <input v-if="type == 2" v-model="title" class="inputs" placeholder="请一句话说说明你的问题" />
            <div v-if="type == 2" class="lines"></div>
            <div v-if="type == 2 || type == 3" :style="htmlsSty" contenteditable class="textareas-desc">
                <div ref="changeHtmls" v-html="htmls"></div>
            </div>
            <textarea v-model="desc" class="textareas" rows="6" :placeholder="placeholders"></textarea>
            <Upload v-if="type == 2 || type == 3" text="上传" imgtypes="btn-img" bucket="jhyl-static-file" 
                class="uplioad"  @uploadcomplete="uploadcompleteButton" :type="fileType"
                :maxFileSize="[2]">
            </Upload>
       </div>
    </div>
</template>
<script>
    import heads from '../../../components/heads.vue'
    import Upload from '../../../components/Upload'
   export default {
        components: { heads, Upload },
        data() {
            return {
                fileType: 'image/png,image/jpg,image/jpeg',
                imgUrl: [],
                title: '',
                desc: '',
                htmls: '',
                noteId: 0,
            }
        },
        computed:{
            type(){
                return this.$route.query.type
            },
            isEdit(){
                return this.$route.query.edit
            },
            typeTitle(){
                return this.type == 4 ? '回复' : this.type == 3 ? '笔记' : this.type == 2 ? '提问' : ''
            },
            placeholders(){
                return this.type == 4 ? '请输入你的回复内容' : this.type == 3 ? '详细描述你的笔记' : this.type == 2 ? '详细描述你的提问' : ''
            },
            htmlsSty(){
                return `height: ${this.htmls  ? 'auto' : 0}; margin-top: ${this.type == 2 ? '0.2rem' : 0}`
            },
            addUrl(){
                return this.type == 4 ? 'product/addAnswerByStudent' : this.type == 3 ? 'product/addNote' : this.type == 2 ? 'product/addQuestion' : ''
            },
            textsSty(){
                return `font-family: PingFangSC-Regular;font-size: 14px; color: #212121; line-height: 28px;`
            }
        },
        mounted(){
            if(this.type == 3&&this.isEdit){
                let d = JSON.parse(sessionStorage.getItem('STUDYNOTES'))
                this.htmls = d.note
                this.noteId = d.id
                this.desc = ' '
            }
        },
        methods: {
            uploadcompleteButton(val){
                this.htmls = this.htmls + `<p style='${this.textsSty}'>${this.desc}</p>` + `<img style='width:100%;marginTop: 10px;marginBottom: 10px' class='img_url' src='${val.url}'/>`
                this.desc = ' '
            },
            clear(){
                this.title = ''
                this.desc = ''
            },
            add(d){
                PostData(this.addUrl, d).then((r) => {
                    alert(r.msg)
                })
            },
            parseDom(node) {
                let tmpNode = document.createElement( "div" );  
                tmpNode.appendChild( node.cloneNode( true ) );  
                let str = tmpNode.innerHTML;  
                tmpNode = node = null; 
                return str;  
            },
            //修改笔记
            nodeEdits(){
                let d = {
                    note_id: this.noteId, 
                    note: this.parseDom(this.$refs.changeHtmls) + `<p style='${this.textsSty}'>${this.desc}</p>`
                }
                PostData('product/modifyNote', d).then((r) => {
                    if(r.res_code == 1){
                        alert(r.msg)
                    }
                })
            },
            //提交笔记
            confirm(){
                let d = {
                    curriculum_id: +this.$route.query.id,
                    product_id: +this.$route.query.product_id,
                }
                if(this.type == 2){
                    if(this.title){
                        if(this.htmls || this.desc){
                            d.title = this.title
                            d.detail = this.parseDom(this.$refs.changeHtmls) + `<p style='${this.textsSty}'>${this.desc}</p>`
                            this.add(d)
                        }else alert(this.placeholders)
                    }else alert("请一句话说说明你的问题!")
                }
                if(this.type == 3){
                    if(this.isEdit) this.nodeEdits()
                    else{
                        if(this.htmls || this.desc){
                            d.note = this.parseDom(this.$refs.changeHtmls) + `<p style='${this.textsSty}'>${this.desc}</p>`
                            this.add(d)
                        }else alert(this.placeholders)
                    }
                }
                if(this.type == 4){ // 回复
                    if(this.desc){
                        let da = {
                            question_id: +this.$route.query.question_id, 
                            answer: this.desc
                        }
                        this.add(da)
                    }else alert(this.placeholders)
                }
            }
        }
    }
</script>
<style lang="less" scoped>
    .questions-edit-main{
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
    }
    .questions-edit{
        flex: 1;
        display: flex;
        flex-direction: column;
        margin-top: 0.6rem;
        padding: .2rem;
        .img_url{
            width: 100%;
            margin-bottom: .1rem;
        }
        .inputs{
            font-family: PingFangSC-Regular;
            font-size: .14rem;
            color: #212121;
            width: 100%;
        }
        .lines{
            margin-top: 20px;
            border-bottom: .01rem solid #f0f0f0;
        }
        .textareas-desc{
        }
        .textareas{
            flex: 1;
            font-family: PingFangSC-Regular;
            font-size: .14rem;
            color: #212121;
            width: 100%;
            line-height: 0.28rem;
        }
        .uplioad{
            margin-top: .2rem;
        }
    }
</style>