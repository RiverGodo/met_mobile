<template>
    <div>
        <div v-show="livedata.length != 0" v-for="(item, index) in livedata" :key="index" class="video-main">
          <div v-if="item.live_status != 3" style="display:flex;width:100%;">
            <img  class="video-avatar" :src="item.img_url" alt>
            <div class="video-detial">
              <p v-if="item.catalog_num != 0" @click="goStudy(item.live_id, item.product_id)" class="title">{{item.title}}</p>
              <p v-else @click="noClass()" class="title">{{item.title}}</p>
              <div v-if="item.catalog_num != 0" class="progress">
                <div :style="{'width': item.catalog_finish_num/item.catalog_num*100 + '%'}"></div>
              </div>
              <div v-else class="progress">
                <div :style="{'width': 0*100 + '%'}"></div>
              </div>
              <div class="video-detial-end">
                <p v-if="item.catalog_num == 0"></p>
                <p v-else-if="item.catalog_finish_num == 0" class="detial detial-lock">{{item.catalog_num}}课时</p>
                <p v-else-if="item.catalog_finish_num != item.catalog_num" class="detial detial-lock">已学{{item.catalog_finish_num}}/{{item.catalog_num}}课时</p>
               <div style="display:flex" v-else>
                  <img src="../../../assets/images/isdown.png" alt>
                  <p class="detial">已学完</p>
                </div>
              </div>
            </div>
          </div>
          <div v-else style="display:flex;width:100%;">
            <img class="video-avatar" @click="goStudy(item.live_id, item.product_id)" :src="item.img_url" alt>
            <div class="video-detial">
              <p @click="goStudy(item.live_id, item.product_id)" class="title title-lock">{{item.title}}</p>
              <div class="progress"></div>
              <div class="video-detial-end">
                <div class="video-detial-lock">
                 <p>未开播</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <empty-msg v-show="livedata.length == 0" :emptyname="'暂无在线直播课'" ></empty-msg>
    </div>
</template>
<script>
import { getMyLive } from "../../../api/getClass";
import { mapActions, mapState } from "vuex";
import EmptyTemplate from "../../../components/empity.vue";
import Cookies from 'js-cookie';
    export default {
        data() {
            return {
                livedata:""
            }
        },
        methods:{
            getData(){
                getMyLive(this.$route.query.id).then(res => {
                    this.livedata = res.data
                })
            },
            noClass(){
                alert("暂无课程章节")
            },
            goStudy(ids, product_id) {
               const {integrated, is_open_auth} = this.user_info
               const integratedSate = is_open_auth === 0 ? 1 : integrated
                if (integratedSate) {
                    this.$router.push({
                        path:"/liveStudyDesc",
                        query:{
                            id:ids,
                            product_id
                        }
                    })
                }else{
                    alert("请完成个人认证！")
                        this.$router.push({
                        path: "/checkMyself"
                    });
                }
            },
        },
        mounted(){
            this.getData()
        },
        computed:{
            ...mapState({ user_info: state => state.user }),
        },
        components: {
          "empty-msg": EmptyTemplate
        }
    }
</script>
<style lang="less" scoped>
      .video-main {
    display: flex;
    margin-bottom: 0.31rem;
    position: relative;
    margin-right: 0.15rem;
    margin-left: 0.15rem;
    margin-top: 0.2rem;
    .video-avatar {
      background: #e7e7e7;
      border-radius: 4px;
      width: 1.28rem;
      height: 0.72rem;
      max-width: 1.28rem;
      max-height: 0.72rem;
      min-width: 1.28rem;
      min-height: 0.72rem;
      margin-right: 0.15rem;
    }
    .video-detial {
      width: 100%;
      .title {
        margin-bottom: 0.2rem;
        font-family: PingFangSC-Medium;
        font-size: 0.16rem;
        color: #333333;
        letter-spacing: 0;
        line-height: 0.24rem;
      }
      .title-lock {
        font-family: PingFangSC-Medium;
        font-size: 0.14rem;
        color: #b4b4b4;
        letter-spacing: 0;
        line-height: 0.24rem;
      }
      .schedule {
        width: 100%;
        height: 0.18rem;
        background: #74c818;
      }
      .detial {
        font-family: PingFangSC-Medium;
        font-size: 0.12rem;
        color: #239bf9;
        letter-spacing: 0;
      }
      .detial-lock {
        font-family: PingFangSC-Medium;
        font-size: 0.12rem;
        color: #b4b4b4;
        letter-spacing: 0;
      }
      .video-detial-end {
        display: flex;
        img {
          width: 0.16rem;
          height: 0.16rem;
          margin-right: 0.08rem;
        }
      }
      .video-detial-lock {
        display: flex;
        img {
          width: 0.16rem;
          height: 0.16rem;
          margin-right: 0.08rem;
        }
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.12rem;
            color: #b4b4b4;
            letter-spacing: 0;
            line-height: 0.14rem;
        }
      }
      .isstydu-text {
        display: flex;
        margin-left: auto;
        border-radius: 9.5px;
        border-radius: 9.5px;
        p {
          background: #e2f3ff;
          border-radius: 11px;
          border-radius: 11px;
          font-family: PingFangSC-Regular;
          font-size: 0.14rem;
          color: #239bf9;
          letter-spacing: 1px;
          width: 0.52rem;
          height: 0.16rem;
          font-size: 0.1rem;
          letter-spacing: 0.71px;
          text-align: center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
      .isstu-lock {
        p {
          color: #b4b4b4;
          background: #f0f0f7;
        }
      }
      .progress {
        height: 0.06rem;
        background: #f6f6f6;
        border-width: 1px;
        border-color: #ffffff;
        border-style: solid;
        border-radius: 5px;
        margin-bottom: 0.09rem;
        div {
          height: 0.06rem;
          background-color: #3daaff;
          border-radius: 5px;
        }
      }
    }
    .lazyplay-main {
      position: absolute;
      left: 0;
      width: 1.69rem;
      height: 0.95rem;
      background: rgba(51, 51, 51, 0.5);
      border-radius: 4px;
      border-radius: 4px;
      .lazyplay {
        width: 0.29rem;
        height: 0.29rem;
        position: absolute;
        top: 34%;
        left: 42%;
        border-radius: 4px;
        border-radius: 4px;
      }
    }
  }
</style>