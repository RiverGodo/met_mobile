<template>
    <div contentEditable="false">
        <div :class="certificateImg ? 'certificate-upload' : ''" v-if="isShow">
            <img v-if="certificateImg" :class="'view-' + imgtypes" @click='handleStartUploadFile' :src="certificateImg" alt="" />
            <div v-else :class="'view-' + imgtypes" @click='handleStartUploadFile'>{{text}}</div>
            <input type="file" ref="input" class="upload__input" @change="handleUploadChange" :accept="type">
        </div>
        <div v-else-if="imgtypes">
            <img class="imgs" :src="uploadImg"  v-if="imgtypes == 'btn-img'" @click='handleStartUploadFile'/>
            <button v-else class="imgtypes-btn" @click='handleStartUploadFile' style="width: 80px;">{{text}}</button>
            <input type="file" ref="input" class="upload__input" @change="handleUploadChange" :accept="type">
        </div>
    </div>
</template>
<script>
    import {get_sign} from '../api/all_oss'
    import axios from 'axios'
    import uploadImg from '../assets/images/upload-img.png'
    import { MessageBox } from 'mint-ui';
    const ossHost = '//sfile.9mededu.com';
   export default {
        data() {
            return {
                loadingInstance: null,
                certificateImg: this.certificateUrl,
                resultUrl: '',
                fileName: '',
                fileSize: null,
                maxSizes: '',
                uploadImg
            }
        },
        computed: {
            isShow(){
                const arr = ['certificate-img','header-img']
                return arr.includes(this.imgtypes)
            },
        },
        props: {
            certificateUrl: {},
            imgtypes: [Number, String],
            type: {
                type: String,
                default: '*'
            },
            bucket: {
                type: String,
                default: 'jhyl-static-file'
            },
            dir: {
                type: String,
                default: 'met-mobile'
            },
            text: {
                type: String,
                default: '上传文件'
            },
            host: {
                type: String,
                default: ossHost
            },
            iconType: {
                type: String,
                default: ''
            },
            uploadType: {
                type: Number
            },
            maxFileSize: [Number, Array]
        },
        watch: {
            certificateUrl(_new){
                this.certificateImg = _new
            }
        },
        methods: {
            handleStartUploadFile() {
                this.$refs.input.click();
            },
            handleClose(){
                this.$emit('handle-close')
            },
            maxFileSize2(filename){
                let fileType = filename.split(".")
                let fileType2 = fileType[fileType.length-1]
                if( fileType2 == 'jpg' || fileType2 == 'jpeg' || fileType2 == 'png'){
                    return this.maxFileSize[0]
                }else  return this.maxFileSize[1]
            },
            handleUploadChange(event) {
                var filename = event.target.value.substring(event.target.value.lastIndexOf("\\") + 1, event.target.value.length);
                this.fileName = filename;
                let maxFileSizes = Array.isArray(this.maxFileSize) ? this.maxFileSize2(filename) : this.maxFileSize
                this.maxSizes = maxFileSizes;
                this.fileSize = event.target.files[0].size / (1024 * 1024);
                if (maxFileSizes > 0 && this.fileSize > maxFileSizes) {
                    MessageBox({
                        title: '提示',
                        message: `文件不能超过${maxFileSizes}M`,
                        confirmButtonText: '确定',
                    }).then(action => {});
                    return;
                }else{
                    this.loadingInstance = this.$LoadingY({message: "加载中，请稍后", show: true})
                    this.handleGetassignKey(event.target.files[0]);
                }
            },
            handleUploadFile(formData, url, headers) {
                // TODO 上传到OSS上
                let vm = this;
                axios({
                    method: 'POST',
                    url: url,
                    data: formData,
                }).then(res => {
                    if(this.loadingInstance) this.loadingInstance.close()
                    this.resultUrl = url + '/' + this.resultUrl;
                    if(this.imgtypes == 'certificate-img') this.certificateImg = this.resultUrl
                    this.$emit('uploadcomplete', {name: this.fileName, url: this.resultUrl, maxSizes: this.maxSizes == 2 ? 'img' : this.maxSizes == 300 ? 'video' : ''  });
                    var f = this.$refs.input;
                    if (f.value) {
                        var form = document.createElement('form'), ref = f.nextSibling;
                        form.appendChild(f);
                        form.reset();
                        if (ref && ref.parentNode) ref.parentNode.insertBefore(f, ref);
                    }
                });
            },
            handleGetassignKey(fileItem) {
                var date = new Date();
                date = date.toGMTString();
                get_sign(fileItem.type, date, this.bucket, this.dir, fileItem.name, 'POST').then(res => {
                    console.log(res,'rr');
                    if (res.res_code == 1) {
                        const formData = new FormData();
                        this.resultUrl = res.data.filename;
                        formData.append('key', res.data.filename);
                        formData.append('OSSAccessKeyId', res.data.accessKeyID);
                        formData.append('success_action_status', '200');
                        formData.append('signature', res.data.sign);
                        formData.append('policy', res.data.policyBase64);
                        formData.append('file', fileItem);
                        console.log(formData,'formData');
                        this.handleUploadFile(
                            formData,
                            encodeURI(this.host)
                        );
                    }
                })
            }
        },
    }
</script>
<style lang="less" scope>
    .imgs{
        width: .26rem;
        height: .22rem;
    }
    .imgtypes-btn{
        width: 120px;
        height: 36px;
        background: #fff;
        color: #3DAAFF;
        border: 1px solid #3DAAFF;
    }
    .certificate-upload{
        display: flex;
        align-items: center;
    }
    .view-certificate-img{
        width: 0.68rem;
        max-height: 0.68rem;
        background: #fff;
        color: #3DAAFF;
        border: 1px solid #3DAAFF;
        line-height: 0.68rem;
        text-align: center;
    }
    .view-header-img{
        width: 0.45rem;
        height: 0.45rem;
        border-radius: 50%;
    }
    .upload__input{
        visibility: hidden;
    }
</style>
