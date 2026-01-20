<template>
   <div id="success" class="message">
        <img src="../../../assets/images/personsuccess.png" alt="">
        <p>身份验证成功！</p>
    </div>
</template>

<script>
import { saveCertify } from "../../../api/mySelf.js";
export default {
    data() {
        return{
       }
    },
    methods:{
        getData(){
            saveCertify(this.$route.query.id).then(res => {
                console.log(res);
            })
        }
    },
    mounted(){
        this.getData(); 
    }
}
</script>


<style lang="less" scoped>
    .message img{
        width: 2.65rem;
        height: 2.19rem;
        display: block;
        margin: 0 auto;
        margin-top: 1rem;
    }
    .message p{
        font-family: PingFangSC-Regular;
        font-size: 0.2rem;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.16rem;
    }  
</style>

