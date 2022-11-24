<template>
  <div class="sport-container" style="width:100%;height:100%">
    <video id="video" class="input_video" ></video>
    <canvas id="drawCanvas" class="output" style="position: absolute;" width="0" height="0"></canvas>  
  </div>
    <!-- <div class="count-content">
      <p id="tips1" class="count-tip">范围提示： {{ tipPic }}</p>
      <p id="tips2" class="count-tip">动作提示： {{ sportTip }}</p>
      <p id="num" class="count-tip">计数： {{ score }}</p>
    </div> -->

    <!-- <div class="btns">
      <CustomButton size="mini" type="openCamera" @click="openMedia" />
      <CustomButton size="mini" type="closeCamera" @click="closeMedia" />
      <CustomButton size="mini" type="start" @click="startDetect" />
      <CustomButton size="mini" type="stop" @click="stopDetect" />
      <CustomButton size="mini" type="changeCamera"  @click="changeCamera" />
      <button @click="openMedia">开启摄像头</button>
      <button @click="closeMedia">关闭摄像头</button>
      <button @click="startDetect">开始检测</button>
      <button @click="stopDetect">停止检测</button>
      <button @click="changeCamera">切换摄像头</button>
    </div> -->
    <audio id="audio_num" style="display: none;"></audio>
    <!-- <div id="controlsElement5" style="visibility: hidden; display: none" class="control5"></div> -->
  
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Pose } from "@mediapipe/pose";
import CustomButton from '../../../../../components/customButton/customButton.vue'

let video1, text, canvas, ctx;
let flag_videoisOpen, flag_detectisStart, mediaStreamTrack, mediaOpts;
let flag_count, audio, point, playList;
let tipPic = ref(""), score = ref(0), sportTip = ref("");
let videoWidth, videoHeight;
// console.log(window.Pose)
const pose = new Pose({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`; //这个模型还是放到服务器上比较好
    },
  });
function init() {
  video1 = document.querySelector("video"); 
  //video1 = document.getElementById("video5");
  text = document.getElementById("text");
  canvas = document.getElementById("drawCanvas");
  //获得 2d 上下文对象，这个对象就是用于描绘和写字的对象
  ctx = canvas.getContext("2d");
  
  // flag_videoisOpen用于记录摄像头是否开启的状态
  flag_videoisOpen = false;
  // flag_detectisStart用于记录姿态检测是否开始的状态
  flag_detectisStart = false;

  score = 0,
  flag_count = false;
  audio = document.getElementById('audio_num');
  audio.addEventListener("ended", ()=>{
    playAudio();
  })
  video1.addEventListener("canplay",function(){
			canvas.width = videoWidth;
			canvas.height = videoHeight;
			video1.width = videoWidth;
			video1.height = videoHeight;
		});
  point = 0,
  playList = [];

  // 一堆兼容代码
  window.URL = window.URL || window.webkitURL || window.mozURL || window.msURL;
  if (navigator.mediaDevices === undefined) {
    navigator.mediaDevices = {};
  }
  if (navigator.mediaDevices.getUserMedia === undefined) {
    navigator.mediaDevices.getUserMedia = function (constraints) {
      var getUserMedia =
        navigator.webkitGetUserMedia ||
        navigator.mozGetUserMedia ||
        navigator.msGetUserMedia;
      if (!getUserMedia) {
        return Promise.reject(
          new Error("getUserMedia is not implemented in this browser")
        );
      }
      return new Promise(function (resolve, reject) {
        getUserMedia.call(navigator, constraints, resolve, reject);
      });
    };
  }
  //摄像头调用配置
  mediaOpts = {
    audio: false,
    // video: true,
    video: { facingMode: "environment"}, // 或者 "user"
  };
  // MediaPipe Pose的相关配置
  pose.setOptions({
    modelComplexity: 1,
    smoothLandmarks: true,
    enableSegmentation: true,
    smoothSegmentation: true,
    minDetectionConfidence: 0.8,
    minTrackingConfidence: 0.5,
  });
  pose.onResults(printResults);
}
onMounted(() => {
  init();
});

const _emit = defineEmits(["tipChange"])
// _emit("tipChange",{
//   tipPic,
//   sportTip,
//   score
// })
// 回调
function successFunc(stream,tipCall) {
  mediaStreamTrack = stream;
  // video1 = document.querySelector('video');
  if ("srcObject" in video1) {
    video1.srcObject = stream;
  } else {
    video1.src =
      (window.URL && window.URL.createObjectURL(stream)) || stream;
  }
  // video1.addEventListener('canplay', function(){

  // })    
  video1.play();
  console.log('video1=', video1);
  flag_videoisOpen = true;
  tipCall("摄像头已开启")
}

function errorFunc(err) {
  alert('调用摄像头出错啦!', err.name);
}

// 正式启动摄像头
function openMedia(tipCall) {
  let sport_container = document.getElementsByClassName('sport_inner_content')[0];
  mediaOpts.video.width = sport_container.offsetWidth;
  mediaOpts.video.height = sport_container.offsetHeight;
  videoWidth = mediaOpts.video.width;
  videoHeight = mediaOpts.video.height;   //由于手机的尺寸限定，先设置为宽高一致
  // video1.width = videoWidth;
  // video1.height = videoHeight;
  canvas.width = videoWidth;
  canvas.height = videoHeight;
  console.log(mediaOpts)
  if (!flag_videoisOpen)
    navigator.mediaDevices
      .getUserMedia(mediaOpts)
      .then((stream)=>successFunc(stream,tipCall))
      .catch(()=>tipCall('!调用摄像头出错啦'));
}

//关闭摄像头，同时停止检测关键点
function closeMedia(tipCall) {
  if (flag_videoisOpen) {
    mediaStreamTrack.getVideoTracks().forEach(function (track) {
      track.stop();
    });
    tipCall("摄像头已关闭")
    flag_videoisOpen = false;
  } else {
    tipCall("摄像头没有开启")
  }
}

// 这个函数用于切换前后摄像头，
function changeCamera(tipCall) {
  closeMedia(tipCall);
  stopDetect(tipCall);
  switch (mediaOpts.video.facingMode) {
    default:
      mediaOpts.video = {
        facingMode: "environment",
      };
      // pose.setOptions.selfieMode = false;
      break;
    case "user":
      mediaOpts.video = {
        facingMode: "environment",
      };
      // pose.setOptions.selfieMode = false;
      break;
    case "environment":
      mediaOpts.video = { facingMode: "user"};
      // pose.setOptions.selfieMode = true;
      break;
  }
  tipCall("当前摄像头已被切换为" + mediaOpts.video.facingMode)
  tipCall("自拍模式" + pose.setOptions.selfieMode)
  openMedia(tipCall);
}

// results就是检测出的人体关键点
function printResults(results) {
  // 重置宽或高可以清空画布

  // console.log(results.poseLandmarks);
  // 判断人体是否在画面中
  switch (manInFrame(results)) {
    default:
      writeText("画面中没有人");
      break;
    case -1:
      writeText("画面中没有人");
      break;
    case 0:
      writeText("人没有完整出现在画面中");
      break;
    case 1:
      detectAction(results);
      break;
  }
}

function detectAction(results) {
  if(manInFrame(results) == 1){
    // document.getElementById("tips1").innerHTML = "人物在画面范围内";
    tipPic = "人物在画面范围内";
    //可以开始进行俯卧撑的判断
    //分情况使用不同的点 头在画面左边使用左边身体的点 头在画面右边使用右边身体的点
    if (
      results.poseLandmarks[POSE_LANDMARKS.NOSE].x <=
      results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER]
    ) {
      var Point_shoulder = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER].y * videoHeight,
      };
      var Point_hip = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_HIP].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_HIP].y * videoHeight,
      };
      var Point_ankle = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_ANKLE].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_ANKLE].y * videoHeight,
      };
      var Point_elbow = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_ELBOW].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_ELBOW].y * videoHeight,
      };
      var Point_wrist = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_WRIST].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_WRIST].y * videoHeight,
      };
    } else {
      var Point_shoulder = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].y * videoHeight,
      };
      var Point_hip = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].y * videoHeight,
      };
      var Point_ankle = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].y * videoHeight,
      };
      var Point_elbow = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW].y * videoHeight,
      };
      var Point_wrist = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].x * videoWidth,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].y * videoHeight,
      };
    }
    //拿到点后开始判断角度
    var angle1 = getAngle(Point_shoulder, Point_hip, Point_ankle);
    //console.log('angle3=',angle3)
    if (angle1 < 160) {
      drawLine(
        ctx,
        Point_shoulder.X,
        Point_shoulder.Y,
        Point_hip.X,
        Point_hip.Y,
        "#BF3F3F",
        5
      );
      drawLine(
        ctx,
        Point_ankle.X,
        Point_ankle.Y,
        Point_hip.X,
        Point_hip.Y,
        "#BF3F3F",
        5
      );
      if (
        Math.abs(Point_shoulder.Y - Point_hip.Y) >
        Math.abs(Point_ankle.Y - Point_hip.Y)
      ) {
        sportTip = "请勿塌腰";
      } else {
        sportTip = "请绷直身体";
      }
    } else {
      sportTip = "暂无";
      //开始判断是否完成一次俯卧撑
      //angle2是肩膀、脚踝、肩膀X脚踝Y三点所成的角度
      var angle2 = getAngle(Point_shoulder, Point_ankle, {
        X: Point_shoulder.X,
        Y: Point_ankle.Y,
      });
      var angle3 = getAngle(Point_shoulder, Point_elbow, Point_wrist);
      //判断是否完成一次俯卧撑的条件
      //1、angle2<10度
      //2、肩膀、肘部和手腕所成的角度尽量小
      if (flag_count) {
        //可以计数状态
        if (angle2 < 10 && angle3 < 120) {
          score += 1;
          if(playRules(score)){
            playByInput(score);
          }
          flag_count = false;
        }
        
      }
      if (!flag_count) {
        //不可计数状态
        if (angle2 > 15 && angle3 > 150) {
          flag_count = true;
        }
      }
    }
  } else {
    tipPic = "人物在画面范围外";
  }
  document.getElementById("tips1").innerHTML = "范围提示：" + tipPic;
  document.getElementById("tips2").innerHTML = "动作提示：" + sportTip;
  document.getElementById("num").innerHTML = "计数：" + score;
}


function drawLine(canvasObj, x1, y1, x2, y2, strokeStyle, lineWidth) {
  canvasObj.beginPath(); //开始画线
  canvasObj.moveTo(x1, y1); //画线起点
  canvasObj.lineTo(x2, y2); //画线终点
  canvasObj.strokeStyle = strokeStyle; //画线颜色: '#FFFFFF'
  canvasObj.lineWidth = lineWidth; //画线粗细,数字
  canvasObj.stroke(); //画线
  canvasObj.closePath(); //结束画线
}

// 这个函数用于画点（圆）
function drawCircle(center) {
  ctx.beginPath();
  // 参数：圆心X，圆心Y，半径，开始弧度，结束弧度，false顺时针
  ctx.arc(
    center.x * video1.width,
    center.y * video1.height,
    5,
    0,
    2 * Math.PI,
    false
  );
  ctx.stroke();
}

// 这个函数用于检测画面中是否有完整的人体
function manInFrame(results) {
  if (results.poseLandmarks == undefined) {
    return -1; //画面中不存在人
  } else {
    for (let i = 0; i < 33; i++) {
      if (
        results.poseLandmarks[i].x >= 1 ||
        results.poseLandmarks[i].y >= 1
      ) {
        return 0; //画面中的人没有完全出现在画面中
      }
    }
    return 1; //画面有完整的人
  }
}

// 这个函数用于写字
function writeText(
  text,
  position = [20, 20],
  font = "20px Arial",
  textColor = "#FF0000"
) {
  ctx.font = font; //设置字号和字体
  ctx.fillStyle = textColor; //设置字体颜色
  ctx.fillText(text, position[0], position[1]);
}

// 这个函数用于对当前画面进行人体关键点检测
function detectKeypoints() {
  // 重置宽或高可以清空画布
  canvas.width = videoWidth;
  canvas.height = videoHeight;
  pose.send({ image: video1 });
}

// 这个函数用于启动关键点检测
function startDetect(tipCall) {
  if (flag_videoisOpen) {
    // 这个定时器需要在此函数外停止
    window.setInte = setInterval(detectKeypoints, 200);
    console.log("正在加载模型");
    flag_detectisStart = true;
    tipCall('模型加载完成')
  } else {
    tipCall("请先开启摄像头")
  }
}

// 这个函数用于停止关键点检测
function stopDetect(tipCall) {
  if (flag_detectisStart) {
    clearInterval(window.setInte);
    tipCall('关键点检测已停止')
  } else {
    tipCall('关键点检测没有开始')
  }
}

function clearFinishedTimes() {
  leftFinishedTimes = 0;
  rightFinishedTimes = 0;
}


// 获取三点所成直线角度
function getAngle(B, A, C) {
  var AB = Math.sqrt(Math.pow(A.X - B.X, 2) + Math.pow(A.Y - B.Y, 2));
  var AC = Math.sqrt(Math.pow(A.X - C.X, 2) + Math.pow(A.Y - C.Y, 2));
  var BC = Math.sqrt(Math.pow(B.X - C.X, 2) + Math.pow(B.Y - C.Y, 2));
  var cosA =
    (Math.pow(AB, 2) + Math.pow(AC, 2) - Math.pow(BC, 2)) / (2 * AB * AC);
  var angleA = Math.round((Math.acos(cosA) * 180) / Math.PI);
  return angleA;
  // 得到angleA角度：45°

  /*
              AB      = 开根( (A.X-B.X)² + (A.Y-B.Y)² ）
              AC      =       A.X-C.X      A.Y-C.Y
              BC      =       B.X-C.X      B.Y-C.Y
              cosA   = (AB²+AC²-BC²) / (2*AB*AC)
              angleA  = Math.acos(cosA)*180/Math.PI
          */
}

function playRules(value) {
  //小于100次则每5次播放一次，大于100次则每10次播放一次
  if (value < 100) {
    return value % 5 == 0;
  } else {
    return value % 10 == 0;
  }
}

function playByInput(value) {
  // 根据计数播放音频
  let arr = [];
  while (value) {
    console.log(value);
    if (value >= 10000) {
      arr.push(Math.floor(value / 10000), "万");
      value = value % 10000;
      if (value < 1000 && value > 0) arr.push(0);
    } else if (value >= 1000) {
      arr.push(Math.floor(value / 1000), "千");
      value = value % 1000;
      if (value < 100 && value > 0) arr.push(0);
    } else if (value >= 100) {
      arr.push(Math.floor(value / 100), "百");
      value = value % 100;
      if (value < 10 && value > 0) arr.push(0);
    } else if (value >= 10) {
      arr.push(Math.floor(value / 10), 10);
      value = value % 10;
    } else if (value > 0) {
      arr.push(value);
      break;
    }
    if (value === 0) break;
  }
  if (arr.length == 2) {
    if (arr[arr.length - 2] == 1) arr.splice(arr.length - 2, 1);
  }
  playList = arr;
  point = 0;
  console.log(playList);
  playAudio();
}

function playAudio() {
  while (1) {
    if (point === playList.length) break;
    // 这里的问题是，当playList长度大于1时，只能播放第1个音频，会被interrupted by a new load request.可能是切音频太快导致
    audio.src = `./public/static/audioFile/${playList[point]}.mp3`;
    console.log(audio.src);
    audio.play();
    point++;
  }
}
defineExpose({
  openMedia,
  closeMedia,
  startDetect,
  stopDetect,
  changeCamera
})
</script>

<style lang="scss" scoped>
// .sport-container {
//   width: 100%;
//   height: 100%;
  
  // .input_video {
  //   width: 100%;
  // }
  // .btns{
  //   // padding: 10px;
  //   .btn+.btn{
  //     margin-top: 10px;
  //   }
  // }
// }
// .output{
//   width: 100%;
//   height: 100%;
// }
// .input_video {
//     width: 100%;
//     height: 100%;
// }
</style>
