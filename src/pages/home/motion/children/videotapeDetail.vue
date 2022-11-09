<template>
  <!-- 录像界面 -->
  <div class="pagecontainer">
    <!-- <PageHead title="开始训练" />
    <el-button @click="stopMediaStream">save</el-button> -->
    <div class="headerStyle">
        <div id="backSvg" @click="backPage" >
            <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
        </div>
        <div class="title">开始训练</div>
        <div class="placeholders" id="placeholders" @click="stopMediaStream">保存</div>
    </div>
    <div class="sport_inner_content">
      <Fuwocheng v-if="sportTypeName=='俯卧撑'" />
      <Jzc v-else-if="sportTypeName=='毽子操'" />
      <JzcPartOne v-else-if="sportTypeName=='键子操1'" />
      <JzcPartTwo v-else-if="sportTypeName=='键子操2'" />
      <JzcPartThree v-else-if="sportTypeName=='键子操3'" />
      <Kaihetiao v-else-if="sportTypeName =='开合跳'" />
      <LegUp v-else-if="sportTypeName =='高抬腿'" />
      <Brupee v-else-if="sportTypeName =='波比跳'" />
    </div>


    <van-overlay :show="show" >
      
      <div class="wrapper">
        <!-- <div class="block" /> -->
        <!-- <van-loading class="block" type="spinner" /> -->
        <van-loading color="#8B64F1" type="spinner" size="24px" vertical>视频保存中...</van-loading>
      </div>
    </van-overlay>
  </div>
</template>

<script>
import { nextTick, reactive, ref } from "vue";
import PageHead from "../../../../components/pageHead/pageHead.vue";
import {Dialog} from 'vant'
import Fuwocheng from "./sportMotion/fuwocheng.vue";
import Jzc from "./sportMotion/jzc.vue";
import JzcPartOne from "./sportMotion/jzc-part-one.vue";
import JzcPartTwo from "./sportMotion/jzc-part-two.vue";
import JzcPartThree from "./sportMotion/jzc-part-three.vue";
import Kaihetiao from "./sportMotion/kaihetiao.vue";
import LegUp from "./sportMotion/LegUp.vue";
import Brupee from "./sportMotion/Brupee.vue";
let chunksUrl = []
let sportTypeName = ''
let sportTypeId = ''
let childView = null
// import {useStore} from 'vuex'
// const store = useStore()
export default {
  components: { PageHead, Fuwocheng, Jzc, JzcPartOne, JzcPartTwo, JzcPartThree, Kaihetiao, LegUp, Brupee },
  setup() {
    let show = ref(false)
    return {
      mediaRecorder:null,
      isBack:false,
      videoUrl:"",
      show
    };
  },
  data(){
    return {
      sportTypeName:"",
      sportTypeId:""
    }
  },
  mounted(){
    this.sportTypeName = this.$route.params.sportTypeName
    this.sportTypeId = this.$route.params.sportTypeId
    console.log(this.sportTypeId)
    console.log(this.sportTypeName)
    // document.getElementById('placeholders').addEventListener('click',
    //   // this.uploadVideo
    //   function(){
    //     setTimeout(() => {
    //       const a = document.createElement("a")
    //       a.href = this.videoUrl
    //       a.download = "test.mp4"
    //       a.click()
    //       console.log(a)
    //     }, 1000);
    //   }
    // )
  },
  methods:{
    uploadVideo(){
      console.log(121212,this.videoUrl);
      // let fileVal = new FormData();
      // fileVal.append('file',this.videoUrl);
      // fileVal.append('sportType',1)
      // this.$store.dispatch({
      //   type:'SportHistory/fileUpload',
      //   data:fileVal
      // }).then((res)=>{
      //   console.log(res.result,"都是数据库");
      // })
      let fileVal = new FormData();
      let strVal = new Date().valueOf()+'.webm'
      let file = new File(chunksUrl,strVal,{type: "video/webm"})
      console.log(file);
      fileVal.append('file',file);
      fileVal.append('sportType',sportTypeId)
      fileVal.append('module','练习视频')
      this.$store.dispatch({
        type:'SportHistory/fileUpload',
        data:fileVal
      }).then((res)=>{
        console.log(res.result,"都是数据库");
        this.$store.dispatch({
          type:'SportHistory/createHistory',
          data:{
            sportTypeName:this.sportTypeName,
            effectiveNum:0,
            fileStr:res.result.path,
            videoName:strVal,
          }
        }).then((res1)=>{
          this.show = false
          console.log(res1,"就是打开");
          history.back();
        })
      })
    },
    crteatWebView(){
      if(window.plus){
        // const w = plus.webview.create('/static/fuwocheng.html',"motion_view",{
        //   width:"100%",
        //   height:"100%"
        // });
        // w.show()

        plus.android.requestPermissions(
          ["android.permission.CAMERA"],
          function (e) {
            if (e.deniedAlways.length > 0) {
              //权限被永久拒绝
              // 弹出提示框解释为何需要定位权限，引导用户打开设置页面开启
              //alert('永久');
              document.addEventListener("plusready", onPlusReady, false);
              // 扩展API加载完毕，现在可以正常调用扩展API
            }
            if (e.deniedPresent.length > 0) {
              //权限被临时拒绝
              // 弹出提示框解释为何需要定位权限，可再次调用plus.android.requestPermissions申请权限
              //alert('临时 ');
            }
            if (e.granted.length > 0) {
              //权限被允许
              //调用依赖获取定位权限的代码
              //alert('允许!!! ');
              let urlVal = ''
              if(sportTypeName=='开合跳'){
                urlVal = 'static/kaihetiao.html'
              }else{
                urlVal = 'static/fuwocheng.html'
              }
              // if(sportTypeName == '俯卧撑'){
              //   urlVal = 'static/fuwocheng.html'
              // }else if(sportTypeName == '高抬腿'){
              //   urlVal = 'static/LegUp.html'
              // }else if(sportTypeName == '开合跳'){
              //   urlVal = 'static/kaihetiao.html'
              // }else{

              // }
              console.log("请在h5 环境下运行");
              const frame = document.createElement("iframe")
              frame.width = "100%"
              frame.height = '100%'
              frame.src = urlVal
              document.querySelector(".pagecontainer").appendChild(frame)
              childView = frame

              // const w = plus.webview.create(
              //   "static/fuwocheng.html",
              //   "motion_view",
              //   {
              //     width: "100%",
              //     height: "100%",
              //     top:"45px"
              //   }
              // );
              // w.show();
              // this.childView = w
            }
          },
          function (e) {
            alert("Request Permissions error:" + JSON.stringify(e));
          }
        );
      }else{
        let urlVal = ''
        if(sportTypeName=='开合跳'){
          urlVal = 'static/kaihetiao.html'
        }else{
          urlVal = 'static/fuwocheng.html'
        }
        // if(sportTypeName == '俯卧撑'){
        //   urlVal = 'static/fuwocheng.html'
        // }else if(sportTypeName == '高抬腿'){
        //   urlVal = 'static/LegUp.html'
        // }else if(sportTypeName == '开合跳'){
        //   urlVal = 'static/kaihetiao.html'
        // }else{

        // }
        console.log("请在h5 环境下运行");
        const frame = document.createElement("iframe")
        frame.width = "100%"
        frame.height = '100%'
        frame.src = urlVal
        document.querySelector(".pagecontainer").appendChild(frame)
        childView = frame
        // setTimeout(()=>{
        //       const Video = this.childView.contentDocument.querySelector("video")
        //   this.startMediaStream(Video.srcObject)
        // },2000)
      }
    },
    stopMediaStream(){
      Dialog.confirm({
        title:'是否确定保存该录像视频？'
      }).then(() =>{
        this.show = true
        this.mediaRecorder.stop()
        setTimeout(() => {
          this.uploadVideo()
        }, 0);
      })
    },
    startMediaStream(stream){
      let _this=this
      let chunks = []
      let mediaRecorder = new MediaRecorder(stream,{mimeType:"video/webm;codecs=vp8,opus"})
      this.mediaRecorder = mediaRecorder
      mediaRecorder.ondataavailable = (evt)=>{
          console.log(evt,"ondataavailable");
          chunks.push(evt.data)
      }
      mediaRecorder.onstop = function(e) {
          console.log("data available after MediaRecorder.stop() called.");
          
          var audio = document.createElement('video');
          audio.controls = true;
          var blob = new Blob(chunks);
          _this.videoUrl = window.URL.createObjectURL(blob);
          console.log(_this.videoUrl,"asd是多少",blob);
          chunksUrl = chunks;
          // url = this.videoUrl
          // audio.src = this.videoUrl;
          // const a = document.createElement("a")
          // a.href = this.videoUrl
          // a.download = "test.mp4"
          // a.click()
          // console.log(a)
          // return
          


          console.log("录像停止");
          mediaRecorder.start()
      }
      mediaRecorder.start();
    },
    //返回上一页面
    backPage() {
      history.back();
    }
  }
};
</script>
<style lang="scss" scoped>
.pagecontainer{
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  .headerStyle{
    height: 44px;
    min-height: 44px;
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
  .sport_inner_content{
    flex: 1;
  }
  .wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .block {
    width: 120px;
    height: 120px;
    background-color: #fff;
  }
}
</style>
