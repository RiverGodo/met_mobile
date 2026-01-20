<template>
  <div>
    <img class="live_header_img" :src="livedata.img_url" alt />
    <div class="live_desc">
      <p class="live_desc_title_p">课程大纲</p>
      <div v-for="(item, index) in livedata.catalogs" :key="index" @click="goVhall(item.class_id,item.live_catalog_id,item.state)"  class="live_desc_main">
        <div class="live_desc_top">
          <i v-if="item.state == 1" class="live-flag">
            <span class="live-icon"></span>
          </i>
         <img v-if="item.state == 2" src="../../../assets/images/live.png" alt />
          <img v-if="item.state == 3" src="../../../assets/images/relive.png" alt />
          <p v-if="item.state == 1" style="margin-left:0.26rem;">{{item.title}}</p>
          <p v-else>{{item.title}}</p>
        </div>
        <div style="margin-left:0.26rem">
          <div class="live_desc_middle">
            <p class="time">{{item.start_time}}</p>
            <span class="time">|</span>
            <p class="time">{{item.duration}}分钟</p>
            <div v-if="item.state == 1" class="live_desc_type_islive">
              <p>直播中</p>
            </div>
            <div v-else-if="item.student_catalog_state == 1" class="live_desc_type">
              <img src="../../../assets/images/greenok.png" alt />
              <p>已看直播</p>
            </div>
            <div v-else-if="item.student_catalog_state == 2" class="live_desc_type">
              <img src="../../../assets/images/greenok.png" alt />
              <p>已看回放</p>
            </div>
          </div>
          <div class="live_desc_desc">
            <p class="live_desc_p">{{item.short_description}}</p>
            <img src="../../../assets/images/goto.png" alt="">
          </div>
          <div class="live_desc_teacher">
            <div class="live_desc_instructor">
              <img :src="item.teacher_img_url" alt />
              <div class="live_instructor">
                <p class="name">{{item.teacher_name}}</p>
                <p class="type">课程讲师</p>
              </div>
            </div>
            <div v-if="item.realname" class="live_desc_advisor">
              <img :src="item.instructor_img_url" alt />
              <div class="live_advisor">
                <p class="name">{{item.realname}}</p>
                <p class="type">课程导师</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getLiveDetail } from "../../../api/getClass";
import { getStudentAddress, liveChangeState } from "../../../api/live"
export default {
  data() {
    return {
      livedata: ""
    };
  },
  methods: {
    getData() {
      getLiveDetail(this.$route.query.id).then(res => {
        this.livedata = res.data.live_detail;
      });
    },
    goVhall(id,liveid,state){
      //获取学生直播地址
        getStudentAddress(id).then(res => {
          if (res.res_code == 1) {
            this.$config.sendLogTypes(+this.$route.query.product_id, 0, 2)
            window.location.href = res.data.url
          }else{
            alert(res.data.msg)
          }
        })
        //修改直播状态
        liveChangeState(liveid,state).then(res => {
          console.log(res);
        })
    },
  },
  mounted() {
    this.getData();
  }
};
</script>
<style lang="less" scoped>
.live_header_img {
  width: 100%;
  height: 2.11rem;
}
.live_desc {
  margin-right: 0.15rem;
  margin-left: 0.15rem;
  .live_desc_title_p {
    font-family: PingFangSC-Regular;
    font-size: 0.18rem;
    color: #141111;
    letter-spacing: 0;
    margin-top: 0.2rem;
  }
  .live_desc_main {
    margin-top: 0.2rem;
    padding-bottom: 0.2rem;
    border-bottom: 1px solid #f0f0f7;
    position: relative;
    .live_desc_top {
      display: flex;
      align-items: center;
      img {
        width: 0.18rem;
        height: 0.18rem;
        margin-right: 0.08rem;
      }
      p {
        font-family: PingFangSC-Medium;
        font-size: 0.18rem;
        color: #212121;
        letter-spacing: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .live_desc_middle {
      display: flex;
      align-items: center;
      margin-top: 0.1rem;
      margin-bottom: 0.15rem;
      span{
          margin-right: 0.05rem;
          margin-left: 0.05rem;
      }
      .live_desc_type {
        display: flex;
        align-items: center;
        background: rgba(46, 191, 7, 0.1);
        border-radius: 10px;
        padding-left: 0.06rem;
        padding-right: 0.1rem;
        margin-left: 0.2rem;
        img{
            width: 0.129rem;
            height: 0.124rem;
            margin-right: 0.03rem;
        }
        p {
          font-family: PingFangSC-Regular;
          font-size: 0.12rem;
          color: #2ebf07;
          letter-spacing: 0;
        }
      }
      .live_desc_type_islive{
        display: flex;
        align-items: center;
        background: rgba(245, 72, 2, 0.1);
        border-radius: 10px;
        padding-left: 0.1rem;
        padding-right: 0.1rem;
        margin-left: 0.2rem;
        p{
            font-family: PingFangSC-Regular;
            font-size: 0.12rem;
            color: #F54802;
            letter-spacing: 0;
        }
      }
      .time {
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #212121;
        letter-spacing: 0;
        text-align: right;
      }
    }
    .live_desc_p {
      font-family: PingFangSC-Regular;
      font-size: 0.15rem;
      color: #6f808a;
      letter-spacing: 0;
      text-align: justify;
    }
    .live_desc_teacher{
        display: flex;
        align-items: center;
        .live_desc_instructor{
            display: flex;
            align-items: center;
            margin-right: 0.15rem;
            img{
                width: 0.3rem;
                height: 0.3rem;
                border-radius: 50%;
                margin-right: 0.1rem;
            }
            .name{
                font-family: PingFangSC-Regular;
                font-size: 0.13rem;
                color: #212121;
                letter-spacing: 0;
            }
            .type{
                font-family: PingFangSC-Regular;
                font-size: 0.11rem;
                color: #6F808A;
                letter-spacing: 0;
            }
        }
        .live_desc_advisor{
            display: flex;
            align-items: center;
            img{
                width: 0.3rem;
                height: 0.3rem;
                border-radius: 50%;
                margin-right: 0.1rem;
            }
            .name{
                font-family: PingFangSC-Regular;
                font-size: 0.13rem;
                color: #212121;
                letter-spacing: 0;
            }
            .type{
                font-family: PingFangSC-Regular;
                font-size: 0.11rem;
                color: #6F808A;
                letter-spacing: 0;
            }
        }
    }
  }
}
.live_desc_desc{
  display: flex;
  align-items: center;
        margin-bottom: 0.15rem;
  img{
    width: 0.066rem;
    height: 0.123rem;
    margin-left: auto;
  }
}
.live-flag{
    position: absolute;
    left: 0;
    width: 0.18rem;
    font-size: 0.12rem;
    height: 0.18rem;
    line-height: 0.18rem;
    padding-left: 0px;
    color: #fff;
    -webkit-border-radius: 10px;
    border-radius: 50%;
    background: #f54802;
    overflow: hidden;
    text-align: center;
    .live-icon{
    padding: 0 7px;
    background: url('../../../assets/images/icon_live1.png');
    margin-left: -4px;
    -webkit-animation: isLiving .6s steps(6) infinite;
    animation: isLiving .6s steps(6) infinite;
}
@keyframes isLiving {
  0% {
    background-position: 0 0;
  }
  100% {
    background-position: -108px 0;
  }
}
}
</style>