<template>
  <!-- 运动详情 -->
  <div class="videoupload">
    <PageHead title="俯卧撑训练" />
    <div class="data-content">
        <div class="vidoewhow">
            <video style="width:100%;height:208px" src="movie.ogg" controls=""></video>
        </div>
        <div class="trainingcontent">
            <div class="content" v-for="(item,index) in trainingcontent" :key="index">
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

<script>
import { useRouter } from "vue-router";
import { reactive, toRefs, ref } from "vue";
import PageHead from "../../../../components/pageHead/pageHead.vue";
import router from '../../../../route';
export default {
  components: { PageHead },
  setup() {
    let router = useRouter();
    let state = reactive({
      trainingcontent:[
        {contenttitle:'训练目标',
        contentmain:'训练目标训练目标训练目标训练目标训练目标训练目标训练目标训练目标训练目标'},
        {contenttitle:'训练内容',
        contentmain:'训练内容训练内容训练内容训练内容训练内容训练内容训练内容训练内容训练内容训练内容训练内容训练内容'},
        {contenttitle:'训练规则',
        contentmain:'训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则训练规则'}
      ]
    });
      //跳转
    const tovideoDetail = () =>{
      // router.push({ name: "VideoDetail"});
      
      router.push({ name: "UpVideo" });
    }
    return { ...state,tovideoDetail};
  },
  methods:{
    VideotapeDetail(){
      router.push({name:'VideotapeDetail'})
      // location.href = '/public/static/fuwocheng.html'
    }
  }
};
</script>
<style lang="scss" scoped>
.videoupload {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  .data-content {
    flex: 1;
    overflow: auto;
    .trainingcontent{
        .content{
            border-bottom: 1px dashed  #ccc;
            margin: 15px 30px;
            .content-title{
                margin: 10px 0;
                font-size: 15px;
                color: #292929;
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
