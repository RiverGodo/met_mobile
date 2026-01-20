<template>
  <div class="header-main">
   <img @click="goback" src="../assets/images/goback2.png" alt>
    <p>{{message}}</p>
  </div>
</template>
<script>
import { mapActions, mapState } from "vuex";
import { setToken, getToken } from "@/libs/util";
export default {
  data() {
    return {
      token: getToken(),
    };
  },
  props: {
    message: {
      type: String,
      default: ""
    }
  },
  mounted() {
  },
  methods: {
    ...mapActions(["getProductListForMyself","handleLogOut"]),
    goback() {
      if (this.$route.name == "mydesc") {
        this.handleLogOut().then(() => {
          this.$router.push({
            name: "login"
          });
        });
      } else {
        this.$router.back(-1);
      }
    }
  }
};
</script>
<style lang="less" scoped>
.header-main {
  background-image: linear-gradient(90deg, #02AAFF 0%, #0288FE 100%);
  box-shadow: 0 2px 4px 0 rgba(0,0,0,0.05);
  padding-top: 0.16rem;
  display: flex;
  padding-bottom: 0.11rem;
  position: fixed;
  width: 100%;
  top: 0;
  p {
    display: block;
    margin: 0 auto;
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
    top: 0.18rem;
  }
}
</style>
