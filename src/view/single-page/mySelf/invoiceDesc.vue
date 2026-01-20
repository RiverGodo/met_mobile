<template>
  <div>
   <userHeaders :message="headermsg"></userHeaders>
    <div class="block"></div>
    <div class="invoice_main">
      <div class="invoice_main_header">
        <p v-show="order.prop == 1" class="title">发票类型：纸质发票</p>
        <p v-show="order.prop == 0" class="title">发票类型：电子发票</p>
        <p v-show="order.prop == 1" class="desc">尊敬的用户您好，发票预计30天内开具，开具纸质发票需自行承担运费，运费采用快递到付形式（收费标准：全国统一运费10元）</p>
      </div>
      <div class="invoice_header">
        <p class="invoice_title">发票详情</p>
        <div class="invoice_form fotm1">
          <p>发票类型</p>
          <div class="invoice_form_main radio">
            <p v-show="order.type == 0">个人</p>
            <p v-show="order.type == 1">公司</p>
          </div>
        </div>
        <div class="invoice_form form2">
          <p>发票抬头</p>
          <div class="invoice_form_main">
            <p v-show="order.type == 0">个人</p>
            <p v-show="order.type == 1">{{order.title}}</p>
          </div>
        </div>
        <div v-show="order.type == 1" class="invoice_form form5">
          <p>税&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;号</p>
          <div class="invoice_form_main">
            <p>{{order.taxpayer_number}}</p>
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
        <div v-show="order.prop == 0"  class="invoice_form form4">
          <p>电子邮件</p>
          <div class="invoice_form_main">
            <p>{{order.email}}</p>
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form6">
          <p>收件人</p>
          <div style="margin-left:0.61rem" class="invoice_form_main">
            <p>{{order.consignee}}</p>
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form7">
          <p>联系电话</p>
          <div class="invoice_form_main">
            <p>{{order.phone}}</p>
          </div>
        </div>
        <div v-show="order.prop == 1" class="invoice_form form8">
          <p>所在地区</p>
          <div class="invoice_form_main">
            <p>{{order.address_code}}</p>
          </div>
        </div>
        <div v-show="order.prop == 1"  class="invoice_form form9">
          <p>详细地址</p>
          <div class="invoice_form_main">
            <p>{{order.address_detail}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import userHeaders from "../../../components/mainHeader.vue";
import { getInvoice } from "../../../api/mySelf.js";
import Cookies from 'js-cookie';
export default {
  data() {
    return {
      headermsg: "发票详情",
      order:"",
      price:""
    };
  },
  methods:{
      getData(){
         getInvoice(this.$route.query.id).then(res => {
             if(res.res_code == 1){
                 this.order = res.data[0]
             }
             console.log(this.order);
         }) 
      }
  },
  mounted(){
      this.price = Cookies.get("price")
      this.getData()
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
.invoice_main {
    .invoice_title {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #474c63;
    letter-spacing: 0;
    padding-top: 0.18rem;
    padding-bottom: 0.15rem;
    border-bottom: 1px solid #e8e8e8;
  }
  .invoice_main_header {
    padding-left: 0.16rem;
    padding-right: 0.16rem;
    border-bottom: 8px solid #f0f0f7;
    .title {
      font-family: PingFangSC-Regular;
      font-size: 0.16rem;
      color: #474c63;
      letter-spacing: 0;
      margin-top: 0.15rem;
      margin-bottom: 0.1rem;
    }
    .desc {
      font-family: PingFangSC-Regular;
      font-size: 0.12rem;
      color: #848d98;
      letter-spacing: 0;
      text-align: justify;
      line-height: 0.18rem;
      margin-bottom: 0.15rem;
    }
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
      width: 70%;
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
      width: 100%;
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
</style>
