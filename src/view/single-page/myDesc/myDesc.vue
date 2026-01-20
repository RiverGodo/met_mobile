<template>
    <div>
        <Headers :message="headermsg"></Headers>
        <div class="user_main">
            <div class="user_main_top">
                <div class="user_main_avatar">
                    <img :src="this.user_info.headUrl" alt="">
                </div>
                <p class="user_main_name">{{this.user_info.realname}}</p>
                <div v-if="this.user_info.integrated" class="user_main_end">
                    <img src="../../../assets/images/isok.png" alt="">
                    <p class="user_main_type">&nbsp;已认证</p>
                </div>
                <p v-else class="user_main_type">未认证</p>
            </div>
            <div v-if="this.user_info.hasProduct" class="user_main_bottom">
                <select id="selected" placeholder="选择开始学习！">
                    <option  v-for="(item, index) in projectdata" :key="index" :value="item.id">{{item.title}}</option>
                </select>
                <button @click="goStudy" class="star_study">开始学习</button>
            </div>
            <div v-else class="user_main_bottom">
                <img src="../../../assets/images/noclass.png" alt="">
                <p>您未购买任何课程</p>
            </div>
        </div>
    </div>
</template>
<script>
import { mapActions, mapState } from 'vuex'
import  Headers  from '../../../components/user-header'
export default {
    data() {
        return{
            projectdata:""
        }
    },
    mounted(){
        this.getMyselfProject()
    },
    methods:{
        ...mapActions([ 'getProductListForMyself' ]),
        getMyselfProject(){
            this.getProductListForMyself().then(res => {
                if (res) {
                    this.projectdata = res
                }else{
                }
            })
        },
        goStudy(){
            var selected = document.getElementById("selected")
            this.$router.push({
                path:"home",
                query: {
                    id: selected.options[selected.selectedIndex].value
                }
            })
        }
    },
    components:{
        Headers
    },
    computed:{
        ...mapState({ user_info: state => state.user }),
        title(){
            return sessionStorage.getItem('$organizationTitle')
        },
        headermsg(){
            return this.title +  "  | 九划医学教育平台"
        }
    }
}
</script>
<style lang="less" scoped>
    div{
        overflow: hidden;
    }
    .user_main_top{
        background: url('../../../assets/images/userback.png') no-repeat center;
        height: 2.26rem;
        margin-top: 0.49rem;
        background-size: 100%;
        .user_main_avatar{
            width: 1.05rem;
            height: 1.05rem;
            margin: 0 auto;
            padding-top: 0.35rem;
            img{
                width: 100%;
                height: 100%;
                border-radius: 50%;
            }
        }
        p{
            text-align: center;
            color: #ffffff;
            letter-spacing: 0;
        }
        .user_main_name{
            font-family: PingFangSC-Medium;
            font-size: 0.2rem;
            margin-top: 0.14rem;
            margin-bottom: 0.05rem;
        }
        .user_main_type{
            font-family: PingFangSC-Regular;
            font-size: 0.14rem;
        }
        .user_main_end{
            display: flex;
            justify-content: center;
            align-items: center;
            img{
                width: 0.18rem;
                height: 0.18rem;
            }
        }
    }
    .user_main_bottom{
        img{
            width: 1.58rem;
            height: 1.41rem;
            margin: 0 auto;
            display: block;
            margin-top: 0.7rem;
        }
        p{
            opacity: 0.5;
            font-family: PingFangSC-Regular;
            font-size: 0.14rem;
            color: #474C63;
            letter-spacing: 0.88px;
            text-align: center;
        }
        select{
            border: 1px solid #ffffff;
            border-bottom: 1px solid #eeeeee;
            width: 77.6%;
            height: 0.45rem;
            font-family: PingFangSC-Regular;
            font-size: 0.16rem;
            color: #474C63;
            letter-spacing: 1px;
            text-align: left;
            background: #ffffff;
            margin: 0 auto;
            display: flex;
            margin-top: 0.65rem;
            margin-bottom: 0.8rem;
            background: url("../../../assets/images/select.png") no-repeat;
            background-position-x: 98%;
            background-position-y: 0.2rem;
            background-size: 0.15rem 0.08rem;
        }
        .star_study{
            background: #4DADFC;
            border-radius: 24.5px;
            border-radius: 24.5px;
            font-family: PingFangSC-Regular;
            font-size: 0.17rem;
            color: #FFFFFF;
            letter-spacing: 1px;
            text-align: center;
            width: 77.6%;
            height: 0.45rem;
            display: block;
            margin: 0 auto;
        }
    }
</style>
