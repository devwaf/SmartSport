<template>
    <!--  -->
    <div class="sport-container" style="width:100%;height:100%">
    <canvas id="drawCanvas" class="output" style="position: absolute;" width="0" height="0"></canvas>  
    <video id="video" class="input_video" ></video>

  </div>
  <audio id="audio_num" style="display: none;"></audio>
    <!-- <p class="btns">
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
    </p> -->

</template>

<script setup>
import { onMounted, ref } from "vue";
import { Pose, POSE_LANDMARKS  } from "@mediapipe/pose";
import CustomButton from '../../../../../components/customButton/customButton.vue'

let left_legLength, right_legLength, leftFinishedTimes, rightFinishedTimes;
let left_prev_knee, right_prev_knee, left_up, right_up, left_finished, right_finished
let narrow, left_warn_times, right_warn_times, detectAnswer;
const warn_fps = 30;

let video1, text, canvas, ctx;
let flag_videoisOpen, flag_detectisStart, mediaStreamTrack, mediaOpts;
let flag_count, audio, point, playList;
let videoWidth, videoHeight;
let tipPic = ref(""), score = ref(0), sportTip = ref("");


let pose;

function init() {
  left_legLength = 0;
  right_legLength = 0;
  leftFinishedTimes = 0;
  rightFinishedTimes = 0;
  left_prev_knee = 0;
  right_prev_knee = 0;
  left_up = false;
  right_up = false;
  left_finished = false;
  right_finished = false;
  narrow = 0.75;
  left_warn_times = warn_fps;
  right_warn_times = warn_fps;
  video1 = document.querySelector("video");
  text = document.getElementById("text");
  canvas = document.getElementById("drawCanvas");

  //获得 2d 上下文对象，这个对象就是用于描绘和写字的对象
  ctx = canvas.getContext("2d");
  // flag_videoisOpen用于记录摄像头是否开启的状态
  flag_videoisOpen = false;
  // flag_detectisStart用于记录姿态检测是否开始的状态
  flag_detectisStart = false;
  point = 0,
  playList = [];
  audio = document.getElementById('audio_num');
  // audio.addEventListener("ended", ()=>{
  //   playAudio();
  // })

  video1.addEventListener("canplay",function(){
			canvas.width = videoWidth;
			canvas.height = videoHeight;
			video1.width = videoWidth;
			video1.height = videoHeight;
		});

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
    video: { facingMode: "environment"}, // 或者 "user"
  };

  initPose();
  pose.onResults(printResults);
}
onMounted(() => {
  init();
});
const _emit = defineEmits(["tipChange"])

async function initPose(){
  pose = new Pose({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`; //这个模型还是放到服务器上比较好
    },
  });
  // MediaPipe Pose的相关配置
  pose.setOptions({
    modelComplexity: 1,
    smoothLandmarks: true,
    enableSegmentation: true,
    smoothSegmentation: true,
    minDetectionConfidence: 0.8,
    minTrackingConfidence: 0.5,
  });
  await pose.initialize();
}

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
  video1.play();
  flag_videoisOpen = true;
  tipCall("摄像头已开启")
}

function errorFunc(err) {
  alert('调用摄像头出错啦!',err.name);
}

// 正式启动摄像头
function openMedia(tipCall) {
  let sport_container = document.getElementsByClassName('sport_inner_content')[0];
  mediaOpts.video.width = sport_container.offsetWidth;
  mediaOpts.video.height = sport_container.offsetHeight;
  videoWidth = mediaOpts.video.width;
  videoHeight = mediaOpts.video.height;   //由于手机的尺寸限定，先设置为宽高一致
  canvas.width = videoWidth;
  canvas.height = videoHeight;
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
    tipCall('摄像头已关闭')
    flag_videoisOpen = false;
  } else {
    tipCall('摄像头没有开启')
  }
}

// 这个函数用于切换前后摄像头，
function changeCamera(tipCall) {
  closeMedia(tipCall);
  stopDetect(tipCall);
  switch (mediaOpts.video.facingMode) {
    default:
      mediaOpts.video = { facingMode: "environment"};
      // pose.setOptions.selfieMode = false;
      break;
    case "user":
      mediaOpts.video = { facingMode: "environment"};
      video1.setAttribute('style', 'transform: rotateY(0deg);');
      // pose.setOptions.selfieMode = false;
      break;
    case "environment":
      mediaOpts.video = { facingMode: "user"};
      video1.setAttribute('style', 'transform:rotateY(180deg);');
      // pose.setOptions.selfieMode = true;
      break;
  }
  tipCall("当前摄像头已被切换为" + mediaOpts.video.facingMode);
  tipCall("自拍模式" + pose.setOptions.selfieMode);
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
  if (manInFrame(results) != 1) {
    ctx.font = "20px Arial"; //设置字号和字体
    ctx.fillStyle = "#FF0000"; //设置字体颜色
    ctx.fillText("无法检测，请将全身置入相机画面！", 40, 20);
    tipPic = "无法检测，请将全身置入相机画面";
  } else {
    tipPic = "人物在画面范围内";
    detectAnswer = detectLegup(
      left_prev_knee,
      results.poseLandmarks[25].y * videoHeight,
      results.poseLandmarks[23].y * videoHeight,
      left_legLength,
      left_up,
      0.3,
      10
    );
    left_prev_knee = detectAnswer.nowKnee_y;
    left_up = detectAnswer.isUp;
    if (detectAnswer.finished == true) {
      left_finished = true;
      left_warn_times = warn_fps;
      sportTip='';
    } else if (
      left_up == true &&
      detectAnswer.finished == null &&
      detectAnswer.countLen
    ) {
      //某一条腿重新抬起时，更新腿长
      left_legLength =
        results.poseLandmarks[28].y * videoHeight -
        results.poseLandmarks[24].y * videoHeight;
    } else if (
      left_up == false &&
      !left_finished &&
      detectAnswer.finished == false &&
      left_warn_times >= warn_fps
    ) {
      //抬腿高度不够，画线提醒，转到画线状态
      left_warn_times = 0;
    } else {
    }

    if (
      left_finished &&
      results.poseLandmarks[27].y * videoHeight -
      results.poseLandmarks[23].y * videoHeight >
      narrow * left_legLength
    ) {
      //完成1次且腿放下來
      leftFinishedTimes += 1;
      if (playRules(leftFinishedTimes)) {
        playByNumber(leftFinishedTimes);
      }
      left_finished = false;
    }
    if (left_warn_times < warn_fps) {
      ctx.font = "20px Arial"; //设置字号和字体
      ctx.fillStyle = "#AAEE4B"; //设置字体颜色
      ctx.fillText("请抬高左腿", 20, 120);
      sportTip = "请抬高左腿";
      drawLine(
        ctx,
        0,
        results.poseLandmarks[25].y * videoHeight,
        videoWidth,
        results.poseLandmarks[25].y * videoHeight,
        ctx.fillStyle,
        5
      );
      left_warn_times += 1;
    }

    detectAnswer = detectLegup(
      right_prev_knee,
      results.poseLandmarks[26].y * videoHeight,
      results.poseLandmarks[24].y * videoHeight,
      right_legLength,
      right_up,
      0.3,
      10
    );
    right_prev_knee = detectAnswer.nowKnee_y;
    right_up = detectAnswer.isUp;
    if (detectAnswer.finished == true) {
      right_finished = true;
      right_warn_times = warn_fps;
      sportTip='';
    } else if (
      right_up == true &&
      detectAnswer.finished == null &&
      detectAnswer.countLen
    ) {
      //某一条腿重新抬起时，更新腿长
      right_legLength =
        results.poseLandmarks[27].y * videoHeight -
        results.poseLandmarks[23].y * videoHeight;
    } else if (
      right_up == false &&
      !right_finished &&
      detectAnswer.finished == false &&
      right_warn_times >= warn_fps
    ) {
      //抬腿高度不够，画线提醒
      right_warn_times = 0;
    } else {
    }
    if (
      right_finished &&
      results.poseLandmarks[28].y * videoHeight -
      results.poseLandmarks[24].y * videoHeight >
      narrow * right_legLength
    ) {
      //完成1次且腿放下來
      rightFinishedTimes += 1;
      if (playRules(rightFinishedTimes)) {
        playByNumber(rightFinishedTimes);
      }
      right_finished = false;
    }
    if (right_warn_times < warn_fps) {
      ctx.font = "20px Arial"; //设置字号和字体
      ctx.fillStyle = "#558EF0"; //设置字体颜色
      ctx.fillText("请抬高右腿", 20, 160);
      sportTip = "请抬高右腿";
      drawLine(
        ctx,
        0,
        results.poseLandmarks[26].y * videoHeight,
        videoWidth,
        results.poseLandmarks[26].y * videoHeight,
        ctx.fillStyle,
        5
      );
      right_warn_times += 1;
    }
    ctx.font = "24px Arial"; //设置字号和字体
    ctx.fillStyle = "#FFFFFF"; //设置字体颜色
    ctx.fillText("左腿完成的次数:" + leftFinishedTimes, 20, 40); //添加文字
    ctx.fillText("右腿完成的次数:" + rightFinishedTimes, 20, 80); //添加文字
  }
  score = '左:' + leftFinishedTimes + ';\n右:' + rightFinishedTimes;
  _emit("tipChange",{
    tipPic,
    sportTip,
    score
  }) 
}

// 这个函数用于画线段
function drawLine1(start, end) {
  ctx.beginPath(); //新建一条path
  ctx.moveTo(start.X, start.Y); //把画笔移动到指定的坐标
  ctx.lineTo(end.X, end.Y); //绘制一条从当前位置到指定坐标(200, 50)的直线.
  //闭合路径。会拉一条从当前点到path起始点的直线。如果当前点与起始点重合，则什么都不做
  ctx.closePath();
  ctx.stroke(); //绘制路径。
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
      if (results.poseLandmarks[i].x >= 1 || results.poseLandmarks[i].y >= 1) {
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
  pose.send({ image: video1 });
  canvas.width = videoWidth;
  //canvas.height = videoHeight;
}

// 这个函数用于启动关键点检测
function startDetect(tipCall) {
  if (flag_videoisOpen) {
    // 这个定时器需要在此函数外停止
    window.setInte = setInterval(detectKeypoints, 100);
    console.log("正在加载模型");
    flag_detectisStart = true;
    tipCall('模型加载完成')
  } else {
    tipCall('请先开启摄像头')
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

function updateLegLen(legLength, ankle_y, hip_y) {
  var newLen = ankle_y - hip_y;
  return newLen > legLength ? newLen : legLength;
}

function detectLegup(
  prevKnee_y,
  nowKnee_y,
  hip_y,
  legLength,
  isUp,
  narrow = 0.3,
  tolerancePix = 10
) {
  if (nowKnee_y > prevKnee_y && isUp) {
    //膝盖到达顶点位置，开始下降
    if (prevKnee_y - hip_y <= narrow * legLength) {
      // 膝盖与大腿根部距离<预设值则计数,抬腿高度足够
      //console.log('膝盖与大腿根部距离<预设值则计数,抬腿高度足够');
      return {
        nowKnee_y: nowKnee_y,
        isUp: false,
        finished: true,
        tolerate: true,
      };
    } else if (Math.abs(nowKnee_y - prevKnee_y) <= tolerancePix) {
      //移动范围<最小容忍值
      //console.log('移动范围<最小容忍值  开始下降');
      return { nowKnee_y: prevKnee_y, isUp: isUp, tolerate: false };
    } else {
      //抬腿高度不够
      //console.log('抬腿高度不够');
      return {
        nowKnee_y: nowKnee_y,
        isUp: false,
        finished: false,
        tolerate: true,
      };
    }
  } else if (Math.abs(nowKnee_y - prevKnee_y) <= tolerancePix) {
    //移动范围<最小容忍值
    return { nowKnee_y: prevKnee_y, isUp: isUp, tolerate: false };
  } else if (nowKnee_y <= prevKnee_y && isUp) {
    //目前的状态是上升且现在仍在上升
    //console.log('目前的状态是上升且现在仍在上升');
    return {
      nowKnee_y: nowKnee_y,
      isUp: true,
      finished: false,
      tolerate: true,
    };
  } else if (nowKnee_y < prevKnee_y && !isUp) {
    // 重新开始新一次抬腿
    //console.log('重新开始新一次抬腿');
    return {
      countLen: true,
      nowKnee_y: nowKnee_y,
      isUp: true,
      finished: null,
      tolerate: true,
    };
  } else {
    //下降且仍在下降
    //console.log('下降且仍在下降');
    return {
      prevKnee_y: null,
      nowKnee_y: nowKnee_y,
      isUp: false,
      finished: null,
      tolerate: true,
    };
  }
}

function playRules(value) {
  //小于100次则每5次播放一次，大于100次则每10次播放一次
  if (value < 100) {
    return value % 5 == 0;
  } else {
    return value % 10 == 0;
  }
}

function playByNumber(num){
  audio.src = `../www/static/audioFile/${num}.mp3`;
  console.log(audio.src);
  audio.play();
}

// function playByInput(value) {
//   // 根据计数播放音频
//   let arr = [];
//   while (value) {
//     console.log(value);
//     if (value >= 10000) {
//       arr.push(Math.floor(value / 10000), "万");
//       value = value % 10000;
//       if (value < 1000 && value > 0) arr.push(0);
//     } else if (value >= 1000) {
//       arr.push(Math.floor(value / 1000), "千");
//       value = value % 1000;
//       if (value < 100 && value > 0) arr.push(0);
//     } else if (value >= 100) {
//       arr.push(Math.floor(value / 100), "百");
//       value = value % 100;
//       if (value < 10 && value > 0) arr.push(0);
//     } else if (value >= 10) {
//       arr.push(Math.floor(value / 10), 10);
//       value = value % 10;
//     } else if (value > 0) {
//       arr.push(value);
//       break;
//     }
//     if (value === 0) break;
//   }
//   if (arr.length == 2) {
//     if (arr[arr.length - 2] == 1) arr.splice(arr.length - 2, 1);
//   }
//   playList = arr;
//   point = 0;
//   console.log(playList);
//   playAudio();
// }

// function playAudio() {
//   while (1) {
//     if (point === playList.length) break;
//     // 这里的问题是，当playList长度大于1时，只能播放第1个音频，会被interrupted by a new load request.可能是切音频太快导致
//     audio.src = `./public/static/audioFile/${playList[point]}.mp3`;
//     console.log(audio.src);
//     audio.play();
//     point++;
//   }
// }
defineExpose({
  openMedia,
  closeMedia,
  startDetect,
  stopDetect,
  changeCamera
})
</script>

<style lang="scss" scoped>
  .input_video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
 .btns{
  padding: 10px;
 }
 .btns .btn+.btn{
  margin-top: 10px;
 }
</style>
