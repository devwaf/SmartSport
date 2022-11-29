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
    <div class="sport-title">
      <p v-if="sportTypeName =='开合跳'"> 为保证检测准确,请放缓开合跳 的频率最好先摆出大字再抬起或放下手臂 </p>
      <p v-else>
        <span>范围提示：{{tipMap.tipPic}}</span>
        <span>动作提示：{{tipMap.sportTip}}</span>
        <span>计数：{{tipMap.score}}</span>
      </p>
    </div>
    <div class="sport_inner_content" :style="{marginBottom:isFull ? '0' : '-27px' }">
      <iframe id="sport-iframe" class="sport-iframe" ></iframe>
      <!-- <Fuwocheng v-if="sportTypeName=='俯卧撑'" ref="sportRef" @tip-change="onTipChange" />
      <Jzc v-else-if="sportTypeName=='毽子操'" ref="sportRef" @tip-change="onTipChange" />
      <JzcPartOne v-else-if="sportTypeName=='键子操1'" ref="sportRef" @tip-change="onTipChange" />
      <JzcPartTwo v-else-if="sportTypeName=='键子操2'" ref="sportRef" @tip-change="onTipChange" />
      <JzcPartThree v-else-if="sportTypeName=='键子操3'" ref="sportRef" @tip-change="onTipChange" />
      <Kaihetiao v-else-if="sportTypeName =='开合跳'" ref="sportRef" @tip-change="onTipChange" />
      <LegUp v-else-if="sportTypeName =='高抬腿'" ref="sportRef" @tip-change="onTipChange" />
      <Brupee v-else-if="sportTypeName =='波比跳'" ref="sportRef" @tip-change="onTipChange" /> -->
    </div>
    <div class="drive-content" :class="isFull ? 'full-drive' : 'not-full-drive' ">
      <CustomButton size="mini" type="openCamera" @click="openMedia" />
      <CustomButton size="mini" type="closeCamera" @click="closeMedia" />
      <CustomButton size="mini" type="start" @click="startDetect" />
      <CustomButton size="mini" type="stop" @click="stopDetect" />
      <CustomButton size="mini" type="changeCamera"  @click="changeCamera" />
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
import {Dialog,Notify} from 'vant'
import Fuwocheng from "./sportMotion/fuwocheng.vue";
import Jzc from "./sportMotion/jzc.vue";
import JzcPartOne from "./sportMotion/jzc-part-one.vue";
import JzcPartTwo from "./sportMotion/jzc-part-two.vue";
import JzcPartThree from "./sportMotion/jzc-part-three.vue";
import Kaihetiao from "./sportMotion/kaihetiao.vue";
import LegUp from "./sportMotion/LegUp.vue";
import Brupee from "./sportMotion/Brupee.vue";
import CustomButton from '../../../../components/customButton/customButton.vue'
let chunksUrl = []
let sportTypeName = ''
let sportTypeId = ''
let childView = null
// import {useStore} from 'vuex'
// const store = useStore()
export default {
  components: { PageHead, Fuwocheng, Jzc, JzcPartOne, JzcPartTwo, JzcPartThree, Kaihetiao, LegUp, Brupee,CustomButton },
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
      sportTypeId:"",
      sportRef:null,
      tipMap:{
        tipPic:"0",
        sportTip:"0",
        score:"0"
      },
      isFull:false,
      iframe:null
    }
  },
  mounted(){
    this.sportTypeName = this.$route.params.sportTypeName
    this.sportTypeId = this.$route.params.sportTypeId
    console.log(this.sportTypeId)
    console.log(this.sportTypeName)
    this.loadIframeHtml()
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
    onTipChange(map){
      this.tipMap = Object.assign(this.tipMap,map)
    },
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
    loadIframeHtml(){
      let sportMap ={
        "俯卧撑":"/static/fuwocheng.html",
        "毽子操":"/static/fuwocheng.html",
        "开合跳":"/static/kaihetiao.html",
        "高抬腿":"/static/LegUp.html",
        "波比跳":"/static/Brupee.html",
      }
      //  [
      //   {
      //     id:"俯卧撑",
      //     src:"/static/fuwocheng.html"
      //   },
      //   {
      //     id:"毽子操",
      //     src:"/static/fuwocheng.html"
      //   },
      //   {
      //     id:"开合跳",
      //     src:"/static/kaihetiao.html"
      //   },
      //   {
      //     id:"高抬腿",
      //     src:"/static/LegUp.html"
      //   },
      //   {
      //     id:"波比跳",
      //     src:"/static/Brupee.html"
      //   }
      // ]
      let src = sportMap[this.sportTypeName]
      let iframe = document.getElementById("sport-iframe")
      iframe.src= src
      iframe.contentWindow.addEventListener("message",()=>{
        
      })
      this.iframe = iframe.contentWindow
      // iframe
    },
    //返回上一页面
    backPage() {
      history.back();
    },
    tipMessage(message){
      if(message){
        Notify({type:"primary",message,position:"top"})
      }
    },
    // 开启摄像头
    openMedia(){
      // this.$refs["sportRef"].openMedia(this.tipMessage)
      this.iframe.postMessage("openMedia","*")
      console.log("xxx")
    },
    // 关闭摄像头
    closeMedia(){
      // this.$refs["sportRef"].closeMedia(this.tipMessage)
      this.iframe.postMessage("closeMedia","*")
    },
    // 开始检测
    startDetect(){
      // this.$refs["sportRef"].startDetect(this.tipMessage)
      this.iframe.postMessage("startDetect","*")
    },
    // 结束检测
    stopDetect(){
      // this.$refs["sportRef"].stopDetect(this.tipMessage)
      this.iframe.postMessage("stopDetect","*")
    },
    // 反转摄像头
    changeCamera(){
      // this.$refs["sportRef"].changeCamera(this.tipMessage)
      this.iframe.postMessage("changeCamera","*")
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
  background-color: #707070;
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
  .sport-title{
    width: 100%;
    padding: 10px;
    background-color: rgba(15, 8, 32,0.5);
    
    p{
      display: flex;
      margin: 0;
      color: #F5F2FC;
      font-size: 15px;
      text-align: center;
      span{
        flex:1;
        text-align: center;
        color: #F5F2FC;
        font-size: 15px;
      }
    }
  }
  .sport_inner_content{
    flex: 1;
    margin-bottom: -27px;
    overflow: hidden;
    .sport-iframe{
      width: 100%;
      height: 100%;
    }
  }
  .drive-content{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    &.not-full-drive{
      flex: 1.1;
      padding: 27px 16px;
      border-radius: 31px 31px 0 0;
      background-color: #fff;
    }
    &.full-drive{
      // height: 60px;
      flex-direction: row;
      padding: 23px 7px;
      .btn{
        justify-content: center;
        flex-direction: column;
        padding: 0;
        font-size: 13px;
        color: #DCDCDC;
        background-color: transparent;
        &.openCamera--btn{
          :deep(.svg-icon){
            color: #87fce3;
            background-color: #36C2A4;
          }
        }
        &.closeCamera--btn{
          :deep(.svg-icon){
            color: #DB7FC1;
            background-color: #FFD5F3;
          }
        }
        &.start--btn{
          :deep(.svg-icon){
            color: #53B1D6;
            background-color: #BEEDFF;
          }
        }
        &.stop--btn{
          :deep(.svg-icon){
            color: #9B7EE5;
            background-color: #DFD2FF;
          }
        }
        &.changeCamera--btn{
          :deep(.svg-icon){
            color: #F0A081;
            background-color: #FFE9E1;
          }
        }

        :deep(.svg-icon){
          width: 48px;
          height: 48px;
          padding: 10px;
          margin-bottom: 10px;
          margin-right: 0;
          border-radius: 50%;
          
        }
      }
    }
    .btn{
      font-size: 16px;
      padding: 12.5px 20px;
    }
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
