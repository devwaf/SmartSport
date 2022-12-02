<template>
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
  <div>
    <p>为保证检测准确，请放缓开合跳的频率</p>
    <p>最好先摆出大字再抬起或放下手臂</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Pose , POSE_LANDMARKS  } from "@mediapipe/pose";
import CustomButton from '../../../../../components/customButton/customButton.vue'

let video1, text, canvas, ctx, mediaStreamTrack;
let flag_videoisOpen, flag_detectisStart;
let flag_1, audio, point, playList, mediaOpts;
let videoWidth, videoHeight;
let tipPic = ref(""), score = ref(0), sportTip = ref("");


let pose;

function init() {
  video1 = document.querySelector("video");
  //text = document.getElementById("text");
  canvas = document.getElementById("drawCanvas");
  //获得 2d 上下文对象，这个对象就是用于描绘和写字的对象
  ctx = canvas.getContext("2d");

  // flag_videoisOpen用于记录摄像头是否开启的状态
  flag_videoisOpen = false;
  // flag_detectisStart用于记录姿态检测是否开始的状态
  flag_detectisStart = false;

  score = 0,
  flag_1 = 0;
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
    //video: true,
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
  alert(err.name);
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
      mediaOpts.video = {
        facingMode: "environment",
      };
      // pose.setOptions.selfieMode = false;
      break;
    case "user":
      mediaOpts.video = {
        facingMode: "environment",
      };
      video1.setAttribute('style', 'transform: rotateY(0deg);');
      // pose.setOptions.selfieMode = false;
      break;
    case "environment":
      mediaOpts.video = { facingMode: "user"};
      video1.setAttribute('style', 'transform:rotateY(180deg);');
      // pose.setOptions.selfieMode = true;
      break;
  }
  tipCall('当前摄像头已被切换为'+mediaOpts.video.facingMode) 
  tipCall('自拍模式'+ pose.setOptions.selfieMode)
  openMedia(tipCall);
}

// results就是检测出的人体关键点
function printResults(results) {
  // 重置宽或高可以清空画布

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
  var i,flag_detect = 0;
  if (results.poseLandmarks == undefined) {
    flag_detect = 1;
    ctx.font = "20px Arial"; //设置字号和字体
    ctx.fillStyle = "#FF0000"; //设置字体颜色
    ctx.fillText("无法检测，请将全身置入相机画面！", 400, 20);
    tipPic = "无法检测，请将全身置入相机画面";
  } else {
    for (i = 0; i < 33; i++) {
      if (
        results.poseLandmarks[i].x >= 1 ||
        results.poseLandmarks[i].y >= 1
      ) {
        flag_detect = 1;
        ctx.font = "20px Arial"; //设置字号和字体
        ctx.fillStyle = "#FF0000"; //设置字体颜色
        ctx.fillText("无法检测，请将全身置入相机画面！", 400, 20);
        tipPic = "无法检测，请将全身置入相机画面";
        break;
      }
    }
  }

  if (flag_detect == 0) {
    // document.getElementById("tips1").innerHTML = "人物在画面范围内";
    // tips_pic = "人物在画面范围内";
    //可以开始进行俯卧撑的判断
    //取点，鼻子（nose）、左右肩中点、左右跨中点、左右脚踝、左右手腕
    var Point_nose = {
      x: results.poseLandmarks[POSE_LANDMARKS.NOSE].x * videoWidth,
      y: results.poseLandmarks[POSE_LANDMARKS.NOSE].y * videoHeight,
    };
    var Point_left_shoulder = {
      x:
        results.poseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER].x *
        videoWidth,
      y:
        results.poseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER].y *
        videoHeight,
    };
    var Point_right_shoulder = {
      x:
        results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].x *
        videoWidth,
      y:
        results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].y *
        videoHeight,
    };
    // mid_shoulder 肩膀中点代替脖子
    var Point_mid_shoulder = {
      x: Math.abs((Point_left_shoulder.x + Point_right_shoulder.x) / 2),
      y: Math.abs((Point_left_shoulder.y + Point_right_shoulder.y) / 2),
    };
    var Point_left_hip = {
      x: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].x * videoWidth,
      y: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].y * videoHeight,
    };
    var Point_right_hip = {
      x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].x * videoWidth,
      y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].y * videoHeight,
    };
    var Point_mid_hip = {
      x: Math.abs((Point_left_hip.x + Point_right_hip.x) / 2),
      y: Math.abs((Point_left_hip.y + Point_right_hip.y) / 2),
    };
    var Point_left_ankle = {
      x: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].x * videoWidth,
      y: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].y * videoHeight,
    };
    var Point_right_ankle = {
      x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].x * videoWidth,
      y:
        results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].y * videoHeight,
    };
    var Point_left_wrist = {
      x: results.poseLandmarks[POSE_LANDMARKS.LEFT_WRIST].x * videoWidth,
      y: results.poseLandmarks[POSE_LANDMARKS.LEFT_WRIST].y * videoHeight,
    };
    var Point_right_wrist = {
      x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].x * videoWidth,
      y:
        results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].y * videoHeight,
    };
    //拿到点后开始判断角度
    var angle_head_neck = getAngle(Point_nose, Point_mid_shoulder, {
      x: 1,
      y: Point_mid_shoulder.y,
    });
    var angle_left_shoulder_hip = getAngle(
      Point_left_shoulder,
      Point_left_hip,
      {
        x: 1,
        y: Point_left_hip.y,
      }
    );
    var angle_right_shoulder_hip = getAngle(
      Point_right_shoulder,
      Point_right_hip,
      {
        x: 1,
        y: Point_right_hip.y,
      }
    );
    var angle_left_hip_ankle = getAngle(Point_left_hip, Point_left_ankle, {
      x: 1,
      y: Point_left_ankle.y,
    });
    var angle_right_hip_ankle = getAngle(Point_right_hip, Point_right_ankle, {
      x: 1,
      y: Point_right_ankle.y,
    });

    if (
      flag_1 == 0 &&
      Math.abs(angle_head_neck - 90) < 10 &&
      Math.abs(angle_left_shoulder_hip - 90) < 20 &&
      Math.abs(angle_right_shoulder_hip - 90) < 20 &&
      Math.abs(angle_left_hip_ankle - 90) < 15 &&
      Math.abs(angle_right_hip_ankle - 90) < 15
    ) {
      // tips = "站立状态";
      flag_1 = 1;
    } else {
      // tips = "非站立状态";
    }
    // 判断为站立状态后，开始检测第二个状态（大字型）
    if (flag_1 == 1) {
      var angle_neck_wrist = getAngle(
        Point_left_wrist,
        Point_mid_shoulder,
        Point_right_wrist
      );
      if (angle_neck_wrist > 160) {
        flag_1 = 2;
        // tips = "第二阶段";
      }
    }
    if (flag_1 == 2) {
      var angle_neck_wrist = getAngle(
        Point_left_wrist,
        Point_mid_shoulder,
        Point_right_wrist
      );
      var angle_hip_ankle = getAngle(
        Point_left_ankle,
        Point_mid_hip,
        Point_right_ankle
      );
      // console.log(angle_neck_wrist);
      if (
        angle_neck_wrist < 15 &&
        angle_hip_ankle > 25 &&
        Point_left_wrist.y < Point_nose.y &&
        Point_right_wrist.y < Point_nose.y
      ) {
        score += 1;
        if (score % 5 == 0) {
          playByNumber(score);
        } // 此处修改每计数几次语音播报一次
        flag_1 = 0;
      }
    }
  } else {
    ctx.font = "20px Arial"; //设置字号和字体
    ctx.fillStyle = "#558EF0"; //设置字体颜色
    ctx.fillText("人物在画面范围外", 20, 160);
  }
  ctx.font = "24px Arial"; //设置字号和字体
  ctx.fillStyle = "#FFFFFF"; //设置字体颜色
  ctx.fillText("计数:" + score, 20, 40);
  _emit("tipChange",{
    tipPic,
    sportTip,
    score
  }) 
}

// 这个函数用于画线段
function drawLine(start, end) {
  ctx.beginPath(); //新建一条path
  ctx.moveTo(start.X, start.Y); //把画笔移动到指定的坐标
  ctx.lineTo(end.X, end.Y); //绘制一条从当前位置到指定坐标(200, 50)的直线.
  //闭合路径。会拉一条从当前点到path起始点的直线。如果当前点与起始点重合，则什么都不做
  ctx.closePath();
  ctx.stroke(); //绘制路径。
}

function drawLine1(canvasObj, x1, y1, x2, y2, strokeStyle, lineWidth) {
  canvasObj.beginPath(); //开始画线
  canvasObj.moveTo(x1, y1); //画线起点
  canvasObj.lineTo(x2, y2); //画线终点
  canvasObj.strokeStyle = strokeStyle; //画线颜色: '#FFFFFF'
  canvasObj.lineWidth = lineWidth; //画线粗细,数字
  canvasObj.stroke(); //画线
  canvasObj.closePath(); //结束画线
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
  pose.send({ image: video1 });
  canvas.width = videoWidth;
  //canvas.height = videoHeight;

}

// 这个函数用于启动关键点检测
function startDetect(tipCall) {
  if (flag_videoisOpen) {
    // 这个定时器需要在此函数外停止
    window.setInte = setInterval(detectKeypoints, 20);  //此处原本是40ms检测一次但是浏览器不支持会报错heap8，但是现在检测不准确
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

// 获取三点所成直线角度
function getAngle(B, A, C) {
  var AB = Math.sqrt(Math.pow(A.x - B.x, 2) + Math.pow(A.y - B.y, 2));
  var AC = Math.sqrt(Math.pow(A.x - C.x, 2) + Math.pow(A.y - C.y, 2));
  var BC = Math.sqrt(Math.pow(B.x - C.x, 2) + Math.pow(B.y - C.y, 2));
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
//     audio = document.getElementById("audio_num");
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

<style>
 .input_video{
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