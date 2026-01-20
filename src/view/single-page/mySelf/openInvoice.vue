<template>
  <div>
    <userHeaders :message="headermsg"></userHeaders>
    <div class="block"></div>
    <div class="invoice">
      <div class="invoice_header">
        <p class="invoice_title">请选择发票类型</p>
        <div class="invoice_radio">
          <div @click="order.prop = 0" class="invoice_radio_left">
            <img v-show="order.prop == 0" src="../../../assets/images/radio.png" alt>
            <img v-show="order.prop == 1" src="../../../assets/images/radioff.png" alt>
            <p v-show="order.prop == 1">电子发票</p>
            <p v-show="order.prop == 0" class="radio_active">电子发票</p>
          </div>
          <div @click="order.prop = 1" class="invoice_radio_right">
            <img v-show="order.prop == 1" src="../../../assets/images/radio.png" alt>
            <img v-show="order.prop == 0" src="../../../assets/images/radioff.png" alt>
            <p v-show="order.prop == 0">纸质发票</p>
            <p v-show="order.prop == 1" class="radio_active">纸质发票</p>
          </div>
        </div>
        <p class="invoice_header_desc">尊敬的用户您好，发票预计30天内开具，开具纸质发票需自行承担运费，运费采用快递到付形式（收费标准：全国统一运费10元）</p>
      </div>
      <div class="invoice_header">
        <p class="invoice_title">发票详情</p>
        <div class="invoice_form fotm1">
          <p>发票类型</p>
          <div class="invoice_form_main radio">
            <div @click="order.type = 0" class="invoice_form1_radio_left">
              <img v-show="order.type == 0" src="../../../assets/images/radio.png" alt>
              <img v-show="order.type == 1" src="../../../assets/images/radioff.png" alt>
              <p>个人</p>
            </div>
            <div @click="order.type = 1" class="invoice_form1_radio_right">
              <img v-show="order.type == 1" src="../../../assets/images/radio.png" alt>
              <img v-show="order.type == 0" src="../../../assets/images/radioff.png" alt>
              <p>公司</p>
            </div>
          </div>
        </div>
        <div class="invoice_form form2">
          <p>发票抬头</p>
          <div class="invoice_form_main">
            <p v-show="order.type == 0">个人</p>
            <input v-show="order.type == 1" v-model="order.title" type="text" placeholder="请填写发票抬头">
          </div>
        </div>
        <div v-show="order.type == 1" class="invoice_form form5">
          <p>税&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;号</p>
          <div class="invoice_form_main">
            <input type="text" v-model="order.taxpayer_number" placeholder="请填写纳税人识别号">
          </div>
        </div>
        <div class="invoice_form form3">
          <p>发票金额</p>
          <div class="invoice_form_main">
            <p class="price">{{price}}</p>
            <p>&nbsp;元</p>
          </div>
        </div>
      </div>
      <div class="invoice_header">
        <p v-show="order.prop == 0" class="invoice_title">接收方式</p>
        <p v-show="order.prop == 1" class="invoice_title">收件信息</p>
        <div v-show="order.prop == 0" class="invoice_form form4">
          <p>电子邮件</p>
          <div class="invoice_form_main">
            <input v-model="order.email" type="text" placeholder="请填写电子邮件">
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form6">
          <p>收件人</p>
          <div style="margin-left:0.61rem" class="invoice_form_main">
            <input type="text" v-model="order.consignee" placeholder="请填写收件人">
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form7">
          <p>联系电话</p>
          <div class="invoice_form_main">
            <input type="text" v-model="order.phone" placeholder="请填写联系电话">
          </div>
        </div>
        <div v-show="order.prop == 1" id="trigger6"   class="invoice_form form8">
          <p>所在地区</p>
          <div  class="invoice_form_main">
            <p>{{cityname}}</p>
            <img style="margin-left:auto;width:0.06rem;height:0.1rem;position: absolute;right: 0.16rem;" src="../../../assets/images/usergo.png" alt>
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form9">
          <p>详细地址</p>
          <div class="invoice_form_main">
            <input type="text" v-model="order.address_detail" placeholder="填写详细地址">
          </div>
        </div>
      </div>
    </div>
    <button @click="openInvoice()" class="submit">提交</button>
  </div>
</template>
<script>
import userHeaders from "../../../components/mainHeader.vue";
import Cookies from 'js-cookie';
import MobileSelect from "mobile-select";
import { getCity } from "../../../api/getClass.js";
import { openOrder } from "../../../api/mySelf.js"
export default {
  data() {
    return {
      headermsg: "填写发票信息",
      order: {
        title: "", //发票抬头
        prop: 1, //电子0纸质1
        type: 1, //个人0公司1
        taxpayer_number: "", //纳税人识别号
        consignee: "", //收货人
        phone: "", 
        address_detail: "",
        address_code: [],
        email:"",
        order_id:0
      },
      price:"",
      city:"",
      cityname:"请选择地区"
    };
  },
  methods:{
    //开发票
      openInvoice(){
          openOrder(this.order).then(res => {
              console.log(res);
              if (res.res_code == 1) {
                  alert("开具发票成功！")
                  this.$router.push({
                      name:"my-orders"
                  })
              }else{
                  console.log(res.msg);
              }
          })
      },
      //选择城市
      choiceCity(){
          getCity().then(res => {
          if (res.res_code == 1) {
            this.city = res.data;
            var vm = this;
            var mobileSelect6 = new MobileSelect({
              trigger: "#trigger6",
              title: "请选择地址",
              wheels: [
                {
                  data: res.data
                }
              ],
              keyMap: {
                id: "id",
                value: "name",
                childs: "children"
              },
              triggerDisplayData: false,
              callback: function(id, data) {
                  console.log(id);
                  console.log(data);
                  vm.cityname = ''
                  for (let i = 0; i < data.length; i++) {
                     vm.order.address_code.push(data[i].id)
                     vm.cityname += data[i].name+'/'
                  }
              }
            });
          }
        });
      }
  },
  mounted(){
    this.price = Cookies.get("price")
    this.choiceCity()
    this.order.order_id = this.$route.query.id
  },
  components: {
    userHeaders
  }
};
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
.block {
  height: 0.5rem;
}
.invoice {
  .invoice_title {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #474c63;
    letter-spacing: 0;
    padding-top: 0.18rem;
    padding-bottom: 0.15rem;
  }
  .invoice_header {
    padding-left: 0.16rem;
    padding-right: 0.16rem;
    border-bottom: 8px solid #f0f0f7;
   .invoice_radio {
      display: flex;
      align-items: center;
      margin-top: 0.1rem;
      img {
        margin-right: 0.15rem;
      }
      .invoice_radio_left {
        border: 1px solid #e8e8e8;
        border-radius: 3px;
        border-radius: 3px;
        width: 1.65rem;
        height: 0.72rem;
        margin-right: 0.065rem;
        display: flex;
        align-items: center;
        justify-content: center;
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.16rem;
          color: #848d98;
          letter-spacing: 0;
          text-align: justify;
        }
      }
      .invoice_radio_right {
        border: 1px solid #e8e8e8;
        border-radius: 3px;
        border-radius: 3px;
        width: 1.65rem;
        height: 0.72rem;
        margin-left: 0.065rem;
        display: flex;
        align-items: center;
        justify-content: center;
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.16rem;
          color: #848d98;
          letter-spacing: 0;
          text-align: justify;
        }
      }
      .radio_active {
        color: #239eff !important;
      }
    }
    .invoice_header_desc {
      font-family: PingFangSC-Regular;
      font-size: 0.12rem;
      color: #848d98;
      letter-spacing: 0;
      text-align: justify;
      line-height: 0.18rem;
      margin-top: 0.1rem;
      margin-bottom: 0.2rem;
    }
  }
  .invoice_form {
    display: flex;
    align-items: center;
    padding-top: 0.15rem;
    padding-bottom: 0.15rem;
    border-bottom: 1px solid #e8e8e8;
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474c63;
      letter-spacing: 0;
    }
    .invoice_form_main {
      display: flex;
      align-items: center;
      margin-left: 0.47rem;
      .invoice_form1_radio_left {
        display: flex;
        align-items: center;
      }
      .invoice_form1_radio_right {
        display: flex;
        align-items: center;
        margin-left: 0.3rem;
      }
      .price {
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #f54802;
        letter-spacing: 0;
        text-align: center;
      }
      img {
        margin-right: 0.08rem;
      }
    }
    input {
      width: 2.4rem;
      border: none;
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474c63;
      letter-spacing: 0;
    }
  }
  .form9 {
    border: none;
  }
  .form3 {
    border: none;
  }
  .form4 {
    border: none;
  }
}
.submit{
    width: 3.43rem;
    height: 0.46rem;
    display: block;
    margin: 0 auto;
    margin-top: 0.1rem;
    margin-bottom: 0.1rem;
    background: #239EFF;
    border-radius: 5px;
    border-radius: 5px;
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #FFFFFF;
    letter-spacing: 0;
}
</style>
