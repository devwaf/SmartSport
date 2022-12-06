<template>
  <!-- 运动详情 -->
  <div class="videoupload">
    <!-- <PageHead title="俯卧撑训练" /> -->
    <div class="headerStyle">
        <div @click="backPage" >
            <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
        </div>
        <div class="title">{{state.sportTypeName}}训练</div>
        <div class="placeholders" @click="toMotoinEdit">编辑</div>
    </div>
    <div class="data-content">
        <div class="video-show">
          <CustomVideo :src="state.videoStr" />
            <!-- <video :src="state.videoStr" controls=""></video> -->
        </div>
        <div class="trainingcontentSty">
            <div class="content" v-for="(item,index) in state.trainingcontent" :key="index">
                <div class="content-title">{{item.contenttitle}}</div>
                <div class="content-main">{{item.contentmain}}</div>
            </div>
        </div>
    </div>
    <div class="foot-btn-groud">
      <van-button class="off_btn" @click="tovideoDetail">上传视频</van-button>
      <van-button class="ok_btn" @click="VideotapeDetail">开始练习</van-button>
    </div>
  </div>
</template>

<script setup>
import { onMounted ,reactive } from "@vue/runtime-core";
import { useRoute,useRouter } from 'vue-router'
import {useStore} from 'vuex'
import CustomVideo from "@/components/customVideo/CustomVideo.vue";
const route = useRoute()
const router = useRouter()
const store = useStore()
let state = reactive({
  trainingcontent:[
    {
      contenttitle:'训练目标',
      contentmain:'训练目标训练目标训练目标训练目标'
    },
    {
      contenttitle:'训练内容',
      contentmain:'训练内容训练内容训练内容训练内容'
    },
    {
      contenttitle:'训练规则',
      contentmain:'训练规则训练规则训练规则训练规则'
    }
  ],
  sportTypeName:'',
  videoStr:'',
  sportId:'',
});
function tovideoDetail () {      
  router.push({ name: "UpVideo",params:{sportTypeId:state.sportId} });
}
function VideotapeDetail(){
  router.push({name:'VideotapeDetail',params:{sportTypeName:state.sportTypeName,sportTypeId:state.sportId}})
}
//得到详情
function getSportDetail(sportId){
  store.dispatch({
    type:'SportHistory/getSportDetail',
    data:{
      id:sportId
    }
  }).then((res) => {
    // console.log(res,"几点显示",res.result,"11111");
    state.trainingcontent = res.result.trainingIntroduces;
    state.sportTypeName = res.result.sportTypeName;
    state.videoStr = res.result.videoStr;
    state.sportId = res.result.id;
  }).catch((err) => {});
}
//跳转到编辑页面
function toMotoinEdit(){
  router.push({name:"MotoinEdit",params:{infoVal:JSON.stringify(state.trainingcontent),videoVal:state.videoStr,sportId:state.sportId}})
}
//返回上一页面
function backPage() {
  // history.back();
   router.push({name:"Motion"}) //因为会刷新页面，所有指定跳转页面
}
onMounted(() => {
  getSportDetail(localStorage.getItem('sportId'))
})
</script>
<style lang="scss" scoped>
.videoupload {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .headerStyle{
    height: 44px;
    background:#8B64F1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding:0 18px;
    .title{
        color: #ffffff;
        font-size: 18px;
    }
    .placeholders{
      color: #ffffff;
      width: 40px;
    }
  }
  .data-content {
    flex: 1;
    overflow: auto;
    .video-show{
      video{
        width: 100%;
        height: 275px;
      }
    }
    .trainingcontentSty{
        .content{
            border-bottom: 1px dashed  #ccc;
            margin: 15px 30px;
            .content-title{
                margin: 10px 0;
                font-size: 15px;
                color: #686868;
                font-weight: bold;
            }
            .content-main{
                margin: 15px 0 12px;
                font-size: 15px;
                color: #686868;
            }
        }
        .content:nth-last-child(1){
            border-bottom: none;
        }
    }
  }
  .foot-btn-groud {
    .van-button {
      width: 50%;
      border-radius: 0;
      height: 50px;
    }
    .off_btn {
      color: #686868;
      background-color: rgba(255, 255, 255, 0.39);
    }
    .ok_btn {
      color: #fff;
      background-color: #8b64f1;
      border-color: #8b64f1;
    }
  }
}
</style>
