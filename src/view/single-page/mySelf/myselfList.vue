<template>
  <div>
    <userHeaders :message="headermsg"></userHeaders>
    <div class="block"></div>
    <div class="self">
      <div class="self_header mains">
        <p>头像</p>
        <div class="main_right">
          <Upload imgtypes="header-img" bucket="jhyl-static-file" :certificateUrl="form.head_img_url"
              text="上传"  class="header_url"  @uploadcomplete="uploadcompleteButton" :type="fileType" :maxFileSize="[2]">
          </Upload>
        </div>
      </div>
      <div class="self_id mains">
        <p>用户ID</p>
        <div class="main_right">
          <p>{{this.form.userid}}</p>
        </div>
      </div>
      <div @click="goChangePass()" class="self_pass mains">
        <p>登录密码</p>
        <div class="main_right">
          <p class="select">***********</p>
          <img src="../../../assets/images/usergo.png" alt>
        </div>
      </div>
      <div id="trigger5" class="self_sex mains">
        <p>性别</p>
        <div class="main_right">
          <p v-if="form.sex == 1" class="select">男</p>
          <p v-if="form.sex == 0" class="select">女</p>
          <p v-if="form.sex == 2" class="select">未知</p>
          <img src="../../../assets/images/usergo.png" alt>
        </div>
      </div>
      <div id="trigger8" class="self_birth mains">
        <p>生日</p>
        <div class="main_right">
          <p v-if="!this.form.year" class="select">请选择</p>
          <p class="select" v-else>{{this.form.year}}/{{this.form.month}}/{{this.form.day}}</p>
          <img src="../../../assets/images/usergo.png" alt>
        </div>
      </div>
      <div id="trigger7" class="self_class mains">
        <p>科室</p>
        <div class="main_right">
          <p class="select">{{form.dclassname}}</p>
          <img src="../../../assets/images/usergo.png" alt>
        </div>
      </div>
      <div @click.stop="openSel(1)" class="self_class mains">
        <p>职称</p>
        <div class="main_right">
          <p class="select">{{form.profession_name}}</p>
          <img src="../../../assets/images/usergo.png" alt>
          <mt-actionsheet
            :actions="select1"
            v-model="sheetVisible1">
          </mt-actionsheet>
        </div>
      </div>
      <div v-if="form.profession_id&&form.profession_id < 4" @click.stop="openSel(4)" class="self_class mains">
        <p>{{hasCertificationState ? '是否具有省级住培带教师资合格证' : '是否具有临床实践能力执考经历'}}</p>
        <div class="main_right">
          <p class="select">{{form.is_have_certification_name}}</p>
          <img src="../../../assets/images/usergo.png" alt>
          <mt-actionsheet
            :actions="select4"
            v-model="sheetVisible4">
          </mt-actionsheet>
        </div>
      </div>
      <div @click.stop="openSel(3)" v-if="form.profession_id == 4" id="trigger6" class="self_order mains">
        <p>年级</p>
        <div class="main_right">
          <p class="select">{{form.grade_name}}</p>
          <img src="../../../assets/images/usergo.png" alt>
          <mt-actionsheet
          @visible-change="closeAction"
            :actions="select3"
            v-model="sheetVisible3">
          </mt-actionsheet>
        </div>
      </div>
      <div v-else @click.stop="openSel(2)" class="self_class mains">
        <p>任职年限</p>
        <div class="main_right">
          <p class="select">{{form.seniority_name}}</p>
          <img src="../../../assets/images/usergo.png" alt>
          <mt-actionsheet
            :actions="select2"
            v-model="sheetVisible2">
          </mt-actionsheet>
        </div>
      </div>
       <div @click.stop="gotUpload" v-if="form.profession_id&&form.profession_id < 4" class="self_class mains">
        <p>上传资料证书</p>
        <div class="main_right">
          <p class="select">去{{form.profession_card ? '修改' : '上传'}}</p>
          <img src="../../../assets/images/usergo.png" alt>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import userHeaders from "../../../components/mainHeader.vue";
import { mapActions, mapState } from "vuex";
import MobileSelect from "mobile-select";
import { gradeGetList, departmentGetList, modifyUser } from "../../../api/mySelf.js";
import { years, months } from "../../../libs/help.js";
import Upload from '../../../components/Upload'
import { Toast } from 'mint-ui';
import Cookies from 'js-cookie';
export default {
  components: { userHeaders, Upload }, 
  data() {
    return {
      fileType: 'image/png,image/jpg,image/jpeg',
      hasCertificationState: false,
      select3: [],
      sheetVisible3: false,
      select4: [],
      sheetVisible4: false,
      sheetVisible1: false,
      sheetVisible2: false,
      headermsg: "个人信息",
      select1: [],
      select2: [],
      form: {
        is_have_certification: '',
        is_have_certification_name: '点击设置',
        seniority_id: '',
        seniority_name: '点击设置',
        profession_name: '点击设置',
        profession_id: '',
        head_img_url: "",
        userid: "",
        password: "",
        sex: 0,
        department_id: "",
        grade_id: "",
        grade_name: '点击设置',
        year: "",
        month: "",
        day: "",
        dclass: "",
        dclassname: "请选择"
      },
      year: "",
      month: "",
      days: []
    };
  },
  methods: {
    ...mapActions(["getUserInfo"]),
    closeAction(){
      this.sheetVisible3 = false
    },
    //上传头像
    uploadcompleteButton(val){
        this.form.imgUrl = val.url
        this.form.head_img_url = val.url
        modifyUser(this.form)
    },
    gotUpload(){
      sessionStorage.setItem('CertificateData', JSON.stringify(this.form))
      this.$router.push({name: 'certificate'})
    },
    //选择
    openSel(i){
      const DOC = document.getElementsByClassName('v-modal')[0]
      if(!DOC){
        this['sheetVisible' + i] = true
        const LIST = document.getElementsByClassName('mint-actionsheet-list')
        if(LIST.length>0){
          for(let l = 0 ; l < LIST.length; l ++){
            let DOC = LIST[l]&&LIST[l].children[0]
            if(DOC) DOC.style.fontWeight = '700'
          }
        }
      }
    },
    getData() {
      let vm = this;
      this.getUserInfo().then(res => {
        var date = new Date(res.birthday);
        (this.form.head_img_url = res.head_img_url),
        (this.form.userid = res.username),
        (this.form.sex = res.sex),
        (this.form.department_id = res.department_id),
        (this.form.grade_id = res.grade_id),
        (this.form.year = date.getFullYear()),
        (this.form.month = date.getMonth() + 1),
        (this.form.day = date.getDate());
        this.form.profession_id = res.profession_id
        this.form.seniority_id = res.seniority_id
        this.hasCertificationState = res.profession_id === 3
        this.form.is_have_certification = res.is_have_certification
        this.form.is_have_certification_name = res.is_have_certification === 1 ? '是' : res.is_have_certification === 0 ? '否' : '点击设置'
        this.form.profession_card = res.profession_card
        this.form.seniority_card = res.seniority_card
        Cookies.set("phone",this.form.userid)
        departmentGetList().then(res => {
          this.form.dclass = res.data;
          this.getClassName();
          var mobileSelect7 = new MobileSelect({
            trigger: "#trigger7",
            title: "请选择科室",
            wheels: [
              {
                data: res.data
              }
            ],
            keyMap: {
              id: "id",
              value: "name"
            },
            triggerDisplayData: false,
            callback: function(id, data) {
              console.log( id, 'IDS',data,'data')
              vm.form.dclassname = data[0].name;
              vm.form.department_id = data[0].id;
              modifyUser(vm.form);
            }
          });
        });
        this.getSel()
      });
    },
    //请求封装
    setSel(url, filed, filed2){
      PostData(url).then(res => {
          res.data.map(t => {
            t.name = t.hasOwnProperty('name') ? t.name :  t.title
            t.method = (t) => {
              this.form[filed + '_id'] = t.id
              this.form[filed + '_name'] = t.name
              if(filed == 'profession') { 
                this.hasCertificationState = t.id === 3
                this.form.is_have_certification = ''
                this.form.is_have_certification_name = '点击设置'
                modifyUser(this.form);
                this.setCertification()
              }
              modifyUser(this.form);
            }
          })
          const names = {profession: '选择职称', seniority: '选择任职年限', grade: '选择年级'}
          this[filed2] = [{name: names[filed]},...res.data];
          this.getSelName(filed, filed2)
      })
    },
    getSelName(filed, list){
      if(this.form[filed + '_id']){
         for (let i = 0; i < this[list].length; i++) {
            if (this.form[filed + '_id'] == this[list][i].id) {
                this.form[filed + '_name']= this[list][i].name
                break;
            }
        }
      }
    },
    setCertification(){
      let arr = [ {id: 1, name: '是'}, {id: 0, name: '否'} ]
      arr.map(it => {
        it.method = (t) => {
          this.form.is_have_certification = t.id
          this.form.is_have_certification_name = t.name
          modifyUser(this.form);
        }
      })
      let names = this.hasCertificationState ? '是否具有省级住培带教师资合格证' : '是否具有临床实践能力执考经历'
      this.select4 = [{name: names}, ...arr]
    },
    getSel(){
      this.setSel('components/getUserProfession', 'profession', 'select1')
      this.setSel('components/getUserSeniority', 'seniority', 'select2')
      this.setSel('user/grade_get_list', 'grade', 'select3')
      this.setCertification()
    },
    handleUploadComplete(v, param) {
      const isLt2M = param.size < 2048;
      if (!isLt2M) {
        this.$message.error("上传头像图片大小不能超过 2MB!");
      } else {
        this.form.imgUrl = param.url;
        setCookies("head_img_url", param.url);
      }
    },
    //更改性别
    changesex() {
      var vm = this;
      var mobileSelect5 = new MobileSelect({
        trigger: "#trigger5",
        title: "请选择性别",
        wheels: [{ data: ["女", "男"] }],
        callback: function(indexArr, data) {
          vm.form.sex = indexArr[0];
          modifyUser(vm.form);
        },
        triggerDisplayData: false
      });
    },
    dateGetlist() {
      var vm = this;
      var mobileSelect8 = new MobileSelect({
        trigger: "#trigger8",
        title: "请选择生日",
        keyMap: {
          id: "value",
          value: "label",
          childs: "childs"
        },
        wheels: [{ data: vm.year }],
        callback: function(indexArr, data) {
          let fn = () => {
            vm.form.year = data[0].value;
            vm.form.month = data[1].value;
            vm.form.day = data[2].value;
            modifyUser(vm.form);
          }
          const curY = new Date().getFullYear()
          if(data[0].value == curY){
            const curM = new Date().getMonth() + 1
            const curD = new Date().getDate()
            if(data[1].value == curM&&data[2].value <= curD) fn()
            else if(data[1].value < curM) fn()
            else Toast('不可选')
          }else fn()
        },
        transitionEnd: function(indexArr, data) {
          vm.handleChangeMonth();
        },
        triggerDisplayData: false
      });
   },
    innerYear() {
      for (let i = 0; i < this.year.length; i++) {
        this.year[i]["childs"] = this.month;
      }
    },
    //修改日期
    handleChangeMonth() {
      var days,
        list = [];
     if (this.form.month == 2) {
        days = this.form.year % 4 == 0 ? 29 : 28;
        //月份为2时，判断年份是否为闰年，若为闰年，2月有29天，否则为28天
      } else if (
        this.form.month == 1 ||
        this.form.month == 3 ||
        this.form.month == 5 ||
        this.form.month == 7 ||
        this.form.month == 8 ||
        this.form.month == 10 ||
        this.form.month == 12
      ) {
        //月份为：1,3,5,7,8,10,12 时，为大月.则天数为31；
        days = 31;
      } else {
        //其他月份，天数为：30.
        days = 30;
      }
     for (var i = 1; i <= days; i++) {
        list.push({
          value: i,
          label: i + "日"
        });
      }
      for (let i = 0; i < this.year.length; i++) {
        for (let p = 0; p < this.year[i].childs.length; p++) {
          this.year[i].childs[p]["childs"] = list;
        }
      }
    },
    getClassName() {
      if (this.form.department_id) {
        for (let i = 0; i < this.form.dclass.length; i++) {
            if (this.form.department_id == this.form.dclass[i].id) {
                this.form.dclassname = this.form.dclass[i].name
                break;
            }
        }
      }
    },
    goChangePass(){
      this.$router.push({
        path:"/changePass"
      })
    },
  },
  mounted() {
    this.getData();
    this.changesex();
    this.year = years;
    this.month = months;
    this.innerYear();
    this.handleChangeMonth();
    this.dateGetlist();
  }
};
</script>
<style lang="less" scoped>
/deep/ .mint-actionsheet-listitem{
  font-size: 0.16rem !important;
}
/deep/ .selectContainer{
  touch-action: none !important;
}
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
.block {
  height: 0.6rem;
}
.mains {
  display: flex;
  align-items: center;
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #474c63;
    letter-spacing: 0;
  }
  img {
    width: 0.06rem;
    height: 0.1rem;
  }
}
.self_header {
  padding-right: 0.16rem;
  padding-left: 0.16rem;
  height: 0.61rem;
  border-bottom: 8px solid #f8f9fc;
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #474c63;
    letter-spacing: 0;
  }
  .header_url {
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
  }
  img {
    width: 0.06rem;
    height: 0.1rem;
    margin-top: 0.08rem;
    margin-bottom: 0.08rem;
  }
  .main_right {
    display: flex;
    align-items: center;
    margin-left: auto;
  }
}
.main_right {
  display: flex;
  align-items: center;
  margin-left: auto;
}
.self_id {
  margin-right: 0.16rem;
  margin-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 1px solid #eeeeee;
}
.self_pass {
  padding-right: 0.16rem;
  padding-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 8px solid #f8f9fc;
}
.self_sex {
  margin-right: 0.16rem;
  margin-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 1px solid #eeeeee;
}
.self_birth {
  padding-right: 0.16rem;
  padding-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 8px solid #f8f9fc;
}
.self_order {
  margin-right: 0.16rem;
  margin-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 1px solid #eeeeee;
}
.self_class {
  padding-right: 0.16rem;
  padding-left: 0.16rem;
  height: 0.51rem;
  border-bottom: 8px solid #f8f9fc;
}
.select {
  font-family: PingFangSC-Regular;
  font-size: 0.15rem !important;
  color: #848d98 !important;
  letter-spacing: 0;
  text-align: right;
  margin-right: 0.15rem;
}
</style>
