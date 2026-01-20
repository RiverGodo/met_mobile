<template>
    <div>
        <userHeaders ></userHeaders>
        <div class="livesingle_main">
            <div v-for="(item, index) in singlelivedata.catalogs" :key="index" @click="goVhall(item.class_id,item.live_catalog_id,item.state)"  class="live_desc_main">
                <div class="live_desc_top">
                    <img v-if="item.state == 2" src="../../../assets/images/live.png" alt />
                    <img v-if="item.state == 1" src="../../../assets/images/islive.png" alt />
                    <img v-if="item.state == 3" src="../../../assets/images/relive.png" alt />
                    <p>{{item.title}}</p>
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
                    <p class="live_desc_p">{{item.short_description}}</p>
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
       <div class="block"></div>
    </div>
</template>

<script>
import userHeaders from "../../../components/user-header.vue";
import { getMySingleLive, getStudentAddress, liveChangeState } from "../../../api/live";
    export default {
        data() {
            return {
                islive:false,
                singlelivedata:""
            }
        },
        methods:{
            getData(){
               getMySingleLive(this.$route.query.liveid).then(res => {
                   if (res.res_code == 1) {
                       this.singlelivedata = res.data
                       if (res.data.catalogs.length != 0) {
                           this.islive = true
                       }
                   }
               }) 
            },
            gotoStudy(){
                this.$router.push({
                    path:'/classRoom'
                })
            },
            goVhall(id,liveid,state){
                getStudentAddress(id).then(res => {
                if (res.res_code == 1) {
                    window.location.href = res.data.url
                }else{
                    alert(res.data.msg)
                }
                })
                liveChangeState(liveid,state).then(res => {
                    console.log(res);
                })
            },
        },
        watch:{
            $route(to,from){
                this.getData()
            }
        },
        mounted(){
            this.getData()
        },
        components: {
            userHeaders,
        },
    }
</script>

<style lang="less" scoped>
.livesingle_main{
    margin-right: 0.15rem;
    margin-left: 0.15rem;
}
.block {
  height: 0.5rem;
}
.nobuy {
  padding-top: 1.6rem;
  position: fixed;
  top: 0;
  background: #ffffff;
  width: 100%;
  img {
    display: block;
    margin: 0 auto;
    width: 2.81rem;
    height: 1.91rem;
  }
  p {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #6F808A;
    letter-spacing: 0;
    text-align: center;
    line-height: 0.14rem;
    margin-top: 0.5rem;
  }
  button {
    width: 2.5rem;
    height: 0.45rem;
    background: #239eff;
    border-radius: 24.5px;
    border-radius: 24.5px;
    font-family: PingFangSC-Regular;
    font-size: 17px;
    color: #ffffff;
    letter-spacing: 1px;
    text-align: center;
    display: block;
    margin: 0 auto;
    margin-top: 0.4rem;
  }
}
.live_desc_main {
    margin-top: 0.2rem;
    padding-bottom: 0.2rem;
    border-bottom: 1px solid #f0f0f7;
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
      line-height: 0.24rem;
      margin-bottom: 0.15rem;
    }
    .live_desc_teacher{
        display: flex;
        align-items: center;
        .live_desc_instructor{
            display: flex;
            align-items: center;
            margin-right: 0.5rem;
            img{
                width: 0.4rem;
                height: 0.4rem;
                border-radius: 50%;
                margin-right: 0.1rem;
            }
            .name{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #212121;
                letter-spacing: 0;
                line-height: 0.15rem;
            }
            .type{
                font-family: PingFangSC-Regular;
                font-size: 0.13rem;
                color: #6F808A;
                letter-spacing: 0;
                line-height: 0.15rem;
                margin-top: 0.1rem;
            }
        }
        .live_desc_advisor{
            display: flex;
            align-items: center;
            img{
                width: 0.4rem;
                height: 0.4rem;
                border-radius: 50%;
                margin-right: 0.1rem;
            }
            .name{
                font-family: PingFangSC-Regular;
                font-size: 0.15rem;
                color: #212121;
                letter-spacing: 0;
                line-height: 0.15rem;
            }
            .type{
                font-family: PingFangSC-Regular;
                font-size: 0.13rem;
                color: #6F808A;
                letter-spacing: 0;
                line-height: 0.15rem;
                margin-top: 0.1rem;
            }
        }
    }
  }
</style>