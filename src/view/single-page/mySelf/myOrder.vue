<template>
  <div>
    <userHeaders :message="headermsg"></userHeaders>
    <div class="block"></div>
    <div v-show="isOrder == true" v-for="(item, index) in orderData" :key="index" class="order_for">
      <div class="order_for_main">
        <div class="order_top">
          <div class="order_top_left">
            <img src="../../../assets/images/hospital1.png" alt>
            <p>{{item.organization_name}}</p>
          </div>
          <p class="time">{{item.create_time}}</p>
        </div>
        <div @click="handleGo(item.product_id)" class="order_middle">
          <img :src="item.img" alt>
          <div class="order_middle_left">
            <p>{{item.title}}</p>
            <div class="order_middle_left_bottom">
              <p>实付：</p>
              <p class="price">¥{{item.pay_amount}}</p>
            </div>
          </div>
        </div>
        <div class="order_buttom">
          <img src="../../../assets/images/orderright.png" alt>
          <p>报名成功</p>
          <div v-if="item.invoice_id == null" @click="openInvoice(item.id,1,item.pay_amount)" class="open">
            <p>申请开票</p>
          </div>
          <div class="isopen" @click="openInvoice(item.id,2,item.pay_amount)" v-else>
            <p>发票详情</p>
          </div>
        </div>
      </div>
    </div>
    <div v-show="isOrder == false" class="no_order">
      <div class="no_order_main">
        <img src="../../../assets/images/noorder.png" alt>
        <p>暂无订单</p>
      </div>
    </div>
  </div>
</template>
<script>
import userHeaders from "../../../components/mainHeader.vue";
import { getOrderList } from "../../../api/mySelf.js";
import Cookies from 'js-cookie';
export default {
  data() {
    return {
      headermsg: "我的订单",
      isOrder: false,
      orderData: ""
    };
  },
  methods: {
    getData() {
      getOrderList().then(res => {
        if (res.data.length == 0) {
          this.isOrder = false;
        } else {
          console.log(res.data,'rrr');
          this.orderData = res.data;
          this.isOrder = true;
        }
      });
    },
    handleGo(id) {
      this.$router.push({
        name: "onlineClassDesc",
        query: {
          id: id
        }
      });
    },
    openInvoice(id, type, price) {
      if (type == 1) {
        this.$router.push({
          name: "openInvoice",
          query: {
            id: id
          }
        });
        Cookies.set("price",price)
      } else {
        this.$router.push({
          name: "invoiceDesc",
          query: {
            id: id
          }
        });
        Cookies.set("price",price)
      }
    }
  },
  components: {
    userHeaders
  },
  mounted() {
    this.getData();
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
.order_for {
  padding-left: 0.16rem;
  padding-right: 0.16rem;
  border-bottom: 8px solid #f7f8fc;
  .order_top {
    display: flex;
    align-items: center;
    margin-top: 0.15rem;
    margin-bottom: 0.15rem;
    .time {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #848d98;
      letter-spacing: 1px;
      line-height: 0.24rem;
      margin-left: auto;
    }
    .order_top_left {
      display: flex;
      align-items: center;
      img {
        width: 0.16rem;
        height: 0.16rem;
        margin-right: 0.07rem;
      }
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.14rem;
        color: #474c63;
        letter-spacing: 1px;
        line-height: 0.24rem;
        margin-right: auto;
      }
    }
  }
  .order_middle {
    display: flex;
    align-items: center;
    padding-bottom: 0.145rem;
    border-bottom: 1px solid #dddddd;
    img {
      width: 1.35rem;
      height: 0.76rem;
      margin-right: 0.1rem;
      border-radius: 5px;
    }
    .order_middle_left {
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.16rem;
        color: #474c63;
        letter-spacing: 0;
        line-height: 0.24rem;
      }
      .order_middle_left_bottom {
        display: flex;
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #848d98;
          letter-spacing: 0;
          line-height: 0.24rem;
        }
        .price {
          font-family: PingFangSC-Medium;
          font-size: 0.14rem;
          color: #f54802;
          letter-spacing: 0;
          line-height: 0.24rem;
        }
      }
    }
  }
  .order_buttom {
    display: flex;
    align-items: center;
    margin-top: 0.15rem;
    margin-bottom: 0.16rem;
    img {
      width: 0.16rem;
      height: 0.16rem;
      margin-right: 0.05rem;
    }
    p {
      font-family: PingFangSC-Regular;
      font-size: 0.14rem;
      color: #474c63;
      letter-spacing: 1px;
      line-height: 0.24rem;
    }
    .open {
      width: 0.82rem;
      height: 0.24rem;
      background: #f0f9ff;
      border-radius: 15px;
      border-radius: 15px;
      margin-left: auto;
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #239eff;
        letter-spacing: 0;
        line-height: 0.24rem;
        text-align: center;
      }
    }
    .isopen {
      width: 0.82rem;
      height: 0.24rem;
      background: #f1f2f6;
      border-radius: 15px;
      border-radius: 15px;
      margin-left: auto;
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #474c63;
        letter-spacing: 0;
        line-height: 0.24rem;
        text-align: center;
      }
    }
  }
}
.no_order_main {
  text-align: center;
  position: absolute;
  top: 40%;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  img {
    width: 1.66rem;
    height: 1.03rem;
  }
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #999999;
    letter-spacing: 0;
    text-align: center;
    margin-top: 0.12rem;
  }
}
</style>
