<template>
  <!--  -->
  <div class="video-canvas" style="position: relative">
    <canvas
      id="drawCanvas"
      width="720"
      height="1280"
      style="position: absolute; z-index: 1"
    ></canvas>
    <video
      id="video"
      class="bg"
      width="720"
      height="1280"
      style="z-index: -1"
    ></video>
  </div>
  <p class="btns">
    <CustomButton size="mini" type="openCamera" @click="openMedia" />
    <CustomButton size="mini" type="closeCamera" @click="closeMedia" />
    <CustomButton size="mini" type="start" @click="startDetect" />
    <CustomButton size="mini" type="stop" @click="stopDetect" />
    <CustomButton size="mini" type="changeCamera"  @click="changeCamera" />
    <!-- <el-button @click="openMedia">打开</el-button>
    <el-button @click="closeMedia">关闭</el-button>
    <el-button @click="startDetect">开始检测</el-button>
    <el-button @click="stopDetect">停止检测</el-button>
    <el-button @click="changeCamera">切换摄像头</el-button> -->
  </p>
</template>


<script setup>
import { Pose } from "@mediapipe/pose";
import CustomButton from '../../../../../components/customButton/customButton.vue'

var video1 = document.querySelector("video");
var text = document.getElementById("text");
var canvas = document.getElementById("drawCanvas");
//获得 2d 上下文对象，这个对象就是用于描绘和写字的对象
var ctx = canvas.getContext("2d");
var mediaStreamTrack;
// flag_videoisOpen用于记录摄像头是否开启的状态
var flag_videoisOpen = false;
// flag_detectisStart用于记录姿态检测是否开始的状态
var flag_detectisStart = false;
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
var mediaOpts = {
  audio: false,
  video: true,
  video: { facingMode: "environment", width: 720, height: 1280 }, // 或者 "user"
};

const pose = new Pose({
  locateFile: (file) => {
    return `http://127.0.0.1:8080/pose/${file}`;
  },
});
// MediaPipe Pose的相关配置

var setting = {
  selfieMode: false,
  // modelComplexity: 0,
  // upperBodyOnly: true,
  // smoothLandmarks: true,
  // enableSegmentation: false,
  // smoothSegmentation: true,
  // minDetectionConfidence: 0.8,
  // minTrackingConfidence: 0.5
  modelComplexity: 2,
  smoothLandmarks: true,
  enableSegmentation: true,
  smoothSegmentation: true,
  minDetectionConfidence: 0.8,
  minTrackingConfidence: 0.7,
};
pose.setOptions(setting);
pose.onResults(printResults);

var flag = "";
var left_count = 0;
var right_count = 0;
// 回调
function successFunc(stream) {
  mediaStreamTrack = stream;
  // video1 = document.querySelector('video');
  if ("srcObject" in video1) {
    video1.srcObject = stream;
  } else {
    video1.src = (window.URL && window.URL.createObjectURL(stream)) || stream;
  }
  video1.play();
  console.log("摄像头已开启");
  flag_videoisOpen = true;
}
function errorFunc(err) {
  alert(err.name);
}

// 正式启动摄像头
function openMedia() {
  if (!flag_videoisOpen)
    navigator.mediaDevices
      .getUserMedia(mediaOpts)
      .then(successFunc)
      .catch(errorFunc);
}

//关闭摄像头，同时停止检测关键点
function closeMedia() {
  if (flag_videoisOpen) {
    mediaStreamTrack.getVideoTracks().forEach(function (track) {
      track.stop();
    });
    console.log("摄像头已关闭");
    flag_videoisOpen = false;
  } else {
    alert("摄像头没有开启");
  }
}

// 这个函数用于切换前后摄像头，
function changeCamera() {
  closeMedia();
  stopDetect();
  switch (mediaOpts.video.facingMode) {
    default:
      mediaOpts.video = { facingMode: "environment", width: 720, height: 1280 };
      // pose.setOptions.selfieMode = false;
      break;
    case "user":
      mediaOpts.video = { facingMode: "environment", width: 720, height: 1280 };
      video1.setAttribute("style", "z-index: -1;");
      setting.selfieMode = false;
      break;
    case "environment":
      mediaOpts.video = { facingMode: "user", width: 720, height: 1280 };
      video1.setAttribute("style", "transform :rotateY(180Deg); z-index: -1;");
      setting.selfieMode = true;
      break;
  }
  console.log("当前摄像头已被切换为" + mediaOpts.video.facingMode);
  console.log("自拍模式" + pose.setOptions.selfieMode);
  openMedia();
}

// results就是检测出的人体关键点
function printResults(results) {
  // 重置宽或高可以清空画布
  canvas.width = canvas.width;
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
      // drawCircle(point1[0]);
      // drawCircle(point1[1]);
      // drawCircle(point2[0]);
      // drawCircle(point2[1]);
      detectAct3(results, 150, (side = "left"));
      writeText(`左侧完成数量:${left_count}`, [20, 20]);
      writeText(`右侧完成数量:${right_count}`, [20, 50]);
      writeText(`${getDist(point2[0], point2[1])}`, [20, 100], "#00AA00");
      writeText(`${getDist(point1[0], point1[1])}`, [20, 150], "#00AA00");
      for (let index = 0; index < 33; index++) {
        let point = {
          x: results.poseLandmarks[index].x * video1.width,
          y: results.poseLandmarks[index].y * video1.height,
        };
        drawCircle(point);
      }
      break;
  }
}

var point1, point2;
// 第一组 左手 右膝盖
// point1 = [{ x: results.poseLandmarks[LEFT_WRIST].x * canvas.width, y: results.poseLandmarks[LEFT_WRIST].y * canvas.height },
// { x: results.poseLandmarks[RIGHT_KNEE].x * canvas.width, y: results.poseLandmarks[RIGHT_KNEE].y * canvas.height }];
// 第二组 右手 左膝盖
// point2 = [{ x: results.poseLandmarks[RIGHT_WRIST].x * canvas.width, y: results.poseLandmarks[RIGHT_WRIST].y * canvas.height },
// { x: results.poseLandmarks[LEFT_KNEE].x * canvas.width, y: results.poseLandmarks[LEFT_KNEE].y * canvas.height }];

// 这个函数用于画线段
function drawLine(start, end) {
  ctx.beginPath(); //新建一条path
  ctx.moveTo(start.X, start.Y); //把画笔移动到指定的坐标
  ctx.lineTo(end.X, end.Y); //绘制一条从当前位置到指定坐标(200, 50)的直线.
  //闭合路径。会拉一条从当前点到path起始点的直线。如果当前点与起始点重合，则什么都不做
  ctx.closePath();
  ctx.stroke(); //绘制路径。
}

// 这个函数用于画点（圆）
function drawCircle(center) {
  ctx.beginPath();
  // 参数：圆心X，圆心Y，半径，开始弧度，结束弧度，false顺时针
  ctx.arc(center.x, center.y, 5, 0, 2 * Math.PI, false);
  ctx.stroke();
}

// 这个函数用于检测画面中是否有完整的人体
function manInFrame(results) {
  if (results.poseLandmarks == undefined) {
    return -1; //画面中不存在人
  } else {
    for (i = 0; i < 33; i++) {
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
  position = [60, 60],
  font = "20px Arial",
  textColor = "#FF0000"
) {
  ctx.font = font; //设置字号和字体
  ctx.fillStyle = textColor; //设置字体颜色
  ctx.fillText(text, position[0], position[1]);
}

// 这个函数用于对当前画面进行人体关键点检测
function detectKeypoints() {
  pose.send({ image: video1 });
}

// 这个函数用于启动关键点检测
function startDetect() {
  pose.setOptions(setting);
  if (flag_videoisOpen) {
    // 这个定时器需要在此函数外停止
    window.setInte = setInterval(detectKeypoints, 50);
    console.log("正在加载模型");
    flag_detectisStart = true;
  } else {
    alert("请先开启摄像头");
  }
}

// 这个函数用于停止关键点检测
function stopDetect() {
  if (flag_detectisStart) {
    clearInterval(window.setInte);
    console.log("关键点检测已停止");
  } else {
    alert("关键点检测没有开始");
  }
}

function detectAct3(minDist = 150, minAngle = 150, num = 10) {
  point1 = [
    {
      x: results.poseLandmarks[19].x * canvas.width,
      y: results.poseLandmarks[19].y * canvas.height,
    },
    {
      x: results.poseLandmarks[27].x * canvas.width,
      y: results.poseLandmarks[27].y * canvas.height,
    },
    {
      x: results.poseLandmarks[25].x * canvas.width,
      y: results.poseLandmarks[25].y * canvas.height,
    },
    {
      x: results.poseLandmarks[23].x * canvas.width,
      y: results.poseLandmarks[23].y * canvas.height,
    },
  ];
  point2 = [
    {
      x: results.poseLandmarks[20].x * canvas.width,
      y: results.poseLandmarks[20].y * canvas.height,
    },
    {
      x: results.poseLandmarks[28].x * canvas.width,
      y: results.poseLandmarks[28].y * canvas.height,
    },
    {
      x: results.poseLandmarks[26].x * canvas.width,
      y: results.poseLandmarks[26].y * canvas.height,
    },
    {
      x: results.poseLandmarks[24].x * canvas.width,
      y: results.poseLandmarks[24].y * canvas.height,
    },
  ];
  if (flag == "left") {
    // 上一个完成的是左手摸左脚
    if (getDist(point2[0], point2[1]) < minDist) {
      if (getAngle(point1[1], point1[2], point1[3]) < minAngle) {
        console.log("请注意左腿");
      } else {
        left_count++;
      }
    } else {
    }
    if (left_count >= num) {
      flag = "right";
    }
  } else if (flag == "right") {
    // 上一个完成的是右手摸右脚
    if (getDist(point1[0], point1[1]) < minDist) {
      if (getAngle(point2[1], point2[2], point2[3]) < minAngle) {
        console.log("请注意右腿");
      } else {
        right_count++;
      }
    } else {
    }
    if (left_count >= num) {
      flag = "left";
    }
  } else {
    //初始状态，确定左右
    if (getDist(point2[0], point2[1]) < minDist) {
      if (getAngle(point1[1], point1[2], point1[3]) < minAngle) {
        console.log("请注意左腿");
      } else {
        left_count++;
        flag = "left";
      }
    }
    if (getDist(point1[0], point1[1]) < minDist) {
      if (getAngle(point2[1], point2[2], point2[3]) < minAngle) {
        console.log("请注意右腿");
      } else {
        right_count++;
        flag = "right";
      }
    }
  }
  return left_count >= num && right_count >= num;
}

function getDist(p1, p2) {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}

function getAngle(B, A, C) {
  var AB = Math.sqrt(Math.pow(A.x - B.x, 2) + Math.pow(A.y - B.y, 2));
  var AC = Math.sqrt(Math.pow(A.x - C.x, 2) + Math.pow(A.y - C.y, 2));
  var BC = Math.sqrt(Math.pow(B.x - C.x, 2) + Math.pow(B.y - C.y, 2));
  var cosA =
    (Math.pow(AB, 2) + Math.pow(AC, 2) - Math.pow(BC, 2)) / (2 * AB * AC);
  var angleA = Math.round((Math.acos(cosA) * 180) / Math.PI);
  return angleA;
}
</script>


<style>
.btns{
    padding: 10px;
}
.btns .btn+.btn{
  margin-top: 10px;
}
</style>