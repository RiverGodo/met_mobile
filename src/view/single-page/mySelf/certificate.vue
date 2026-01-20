<template>
    <div>
        <userHeaders message="个人信息"></userHeaders>
        <div v-if="formItem" class="c-main">
            <div class="c-view">
                <p class="c-title">上传<span style="font-weight: 700;">{{formItem.profession_name}}</span>职称证书</p>
                <Upload imgtypes="certificate-img" bucket="jhyl-static-file" :certificateUrl="formItem.profession_card"
                    text="上传"  class="c-uplioad"  @uploadcomplete="uploadcompleteButton1" :type="fileType"
                    :maxFileSize="[10]">
                </Upload>
            </div>
            <div v-if="types" class="c-view">
                <p class="c-title">上传<span style="font-weight: 700;">省级住培带教师资合格证</span>证书</p>
                <Upload imgtypes="certificate-img" bucket="jhyl-static-file" :certificateUrl="formItem.seniority_card"
                    text="上传"  class="c-uplioad"  @uploadcomplete="uploadcompleteButton2" :type="fileType"
                    :maxFileSize="[10]">
                </Upload>
            </div>
        </div>
    </div>
</template>

<script>
    import userHeaders from "../../../components/mainHeader.vue";
    import Upload from '../../../components/Upload'
    import { modifyUser } from "../../../api/mySelf.js";
    export default {
        name: '',
        components: { userHeaders, Upload },
        data() {
            return {
                fileType: 'image/png,image/jpg,image/jpeg',
                imgUrl: [],
                formItem: null,
            }
        },
        methods: {
            uploadcompleteButton1(val){
                this.formItem.profession_card = val.url
                modifyUser(this.formItem)
            },
            uploadcompleteButton2(val){
                this.formItem.seniority_card = val.url
                modifyUser(this.formItem)
            }
        },
        computed: {
            types(){
                return this.formItem&&this.formItem.profession_id&&this.formItem.profession_id == 3&&this.formItem.is_have_certification == 1
            }
        },
        mounted(){
            this.formItem = JSON.parse(sessionStorage.getItem('CertificateData'))
        }
    }
</script>

<style lang="less" scoped>
/deep/.header-main {
  background-image: linear-gradient(90deg, #02aaff 0%, #0288fe 100%);
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #ffffff;
    letter-spacing: 0.5px;
    text-align: center;
  }
  img {
    width: 0.1rem;
    height: 0.16rem;
    top: 0.2rem;
  }
}
.c-main{
    margin-top: 0.6rem;
    .c-view{
        display: flex;
        align-items: center;
        padding-right: 0.16rem;
        padding-left: 0.16rem;
        min-height: 1rem;
        border-bottom: 8px solid #f8f9fc;
        .c-uplioad{
            width: 0.68rem;
            max-height: 0.68rem;
            position: absolute;
            right: 0.16rem;
        }
        .c-title{
            font-family: PingFangSC-Regular;
            font-size: 0.15rem;
            color: #474c63;
        }
    }
}
</style>