<template>
  <div class="sport-container">
    <video id="video5" class="input_video"></video>
    <canvas id="output" class="output"></canvas>
    <div class="count-content">
      <p class="count-tip">范围提示： {{ tipPic }}</p>
      <p class="count-tip">动作提示： {{ sportTip }}</p>
      <p class="count-tip">计数： {{ score }}</p>
    </div>
    <div
      id="controlsElement5"
      style="visibility: hidden; display: none"
      class="control5"
    ></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { Pose } from "@mediapipe/pose";
import {
  ControlPanel,
  StaticText,
  Toggle,
  Slider,
  FPS
} from "@mediapipe/control_utils";
import { Camera } from "@mediapipe/camera_utils";

let tipPic = ref(""),
  score = ref(0),
  sportTip = ref("");

let video5, out5, canvasCtx5, fpsControl, controlsElement5;
function init() {
  video5 = document.getElementById("video5");
  out5 = document.getElementById("output");
  canvasCtx5 = out5.getContext("2d");
  controlsElement5 = document.getElementById("controlsElement5");
  fpsControl = new FPS();

  const pose = new Pose({
    locateFile: (file) => {
      return `https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.2/${file}`;
    },
  });
  pose.onResults(onResultsPose);

  const camera = new Camera(video5, {
    onFrame: async () => {
      await pose.send({
        image: video5,
      });
    },
    width: 480,
    height: 480,
  });
  camera.start();

  new ControlPanel(controlsElement5, {
    selfieMode: false,
    upperBodyOnly: false,
    smoothLandmarks: true,
    minDetectionConfidence: 0.8,
    minTrackingConfidence: 0.8,
  })
    .add([
      new StaticText({
        title: "MediaPipe Pose",
      }),
      fpsControl,
      new Toggle({
        title: "Selfie Mode",
        field: "selfieMode",
      }),
      new Toggle({
        title: "Upper-body Only",
        field: "upperBodyOnly",
      }),
      new Toggle({
        title: "Smooth Landmarks",
        field: "smoothLandmarks",
      }),
      new Slider({
        title: "Min Detection Confidence",
        field: "minDetectionConfidence",
        range: [0, 1],
        step: 0.01,
      }),
      new Slider({
        title: "Min Tracking Confidence",
        field: "minTrackingConfidence",
        range: [0, 1],
        step: 0.01,
      }),
    ])
    .on((options) => {
      video5.classList.toggle("selfie", options.selfieMode);
      pose.setOptions(options);
    });
}
onMounted(() => {
  init();
});

function drawLine(canvasObj, x1, y1, x2, y2, strokeStyle, lineWidth) {
  canvasObj.beginPath(); //开始画线
  canvasObj.moveTo(x1, y1); //画线起点
  canvasObj.lineTo(x2, y2); //画线终点
  canvasObj.strokeStyle = strokeStyle; //画线颜色:'#FFFFFF'
  canvasObj.lineWidth = lineWidth; //画线粗细，数字
  canvasObj.stroke(); //画线
  canvasObj.closePath(); //结束画线
}

function onResultsPose(results) {
  document.body.classList.add("loaded");
  fpsControl.tick();
  canvasCtx5.save();
  canvasCtx5.clearRect(0, 0, out5.width, out5.height);
  canvasCtx5.drawImage(results.image, 0, 0, out5.width, out5.height);
  var i,
    flag_detect = 0;
  // console.log(results.poseLandmarks);
  if (results.poseLandmarks == undefined) {
    flag_detect = 1;
  } else {
    for (i = 0; i < 33; i++) {
      if (results.poseLandmarks[i].x >= 1 || results.poseLandmarks[i].y >= 1) {
        flag_detect = 1;
        break;
      }
    }
  }

  if (flag_detect == 0) {
    // document.getElementById("tips1").innerHTML = "人物在画面范围内";
    tips_pic = "人物在画面范围内";
    //可以开始进行俯卧撑的判断
    //分情况使用不同的点 头在画面左边使用左边身体的点 头在画面右边使用右边身体的点
    if (
      results.poseLandmarks[POSE_LANDMARKS.NOSE].x <=
      results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER]
    ) {
      Point_shoulder = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_SHOULDER].y * 480,
      };
      Point_hip = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_HIP].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_HIP].y * 480,
      };
      Point_ankle = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_ANKLE].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_ANKLE].y * 480,
      };
      Point_elbow = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_ELBOW].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_ELBOW].y * 480,
      };
      Point_wrist = {
        X: results.poseLandmarks[POSE_LANDMARKS.LFET_WRIST].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.LFET_WRIST].y * 480,
      };
    } else {
      Point_shoulder = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].y * 480,
      };
      Point_hip = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].y * 480,
      };
      Point_ankle = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].y * 480,
      };
      Point_elbow = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ELBOW].y * 480,
      };
      Point_wrist = {
        X: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].x * 480,
        Y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].y * 480,
      };
    }
    //拿到点后开始判断角度
    angle1 = getAngle(Point_shoulder, Point_hip, Point_ankle);
    if (angle1 < 160) {
      drawLine(
        canvasCtx5,
        Point_shoulder.X,
        Point_shoulder.Y,
        Point_hip.X,
        Point_hip.Y,
        "#BF3F3F",
        5
      );
      drawLine(
        canvasCtx5,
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
        tips = "请勿塌腰";
      } else {
        tips = "请绷直身体";
      }
    } else {
      tips = "暂无";
      //开始判断是否完成一次俯卧撑
      //angle2是肩膀、脚踝、肩膀X脚踝Y三点所成的角度
      angle2 = getAngle(Point_shoulder, Point_ankle, {
        X: Point_shoulder.X,
        Y: Point_ankle.Y,
      });
      angle3 = getAngle(Point_shoulder, Point_elbow, Point_wrist);
      //判断是否完成一次俯卧撑的条件
      //1、angle2<10度
      //2、肩膀、肘部和手腕所成的角度尽量小
      if (flag_1 == 1) {
        //可以计数状态
        if (angle2 < 10 && angle3 < 120) {
          score += 1;
          flag_1 = 0;
        }
      }
      if (flag_1 == 0) {
        //不可计数状态
        if (angle2 > 15 && angle3 > 150) {
          flag_1 = 1;
        }
      }
    }
  } else {
    tips_pic = "人物在画面范围外";
  }
  document.getElementById("tips1").innerHTML = "范围提示：" + tips_pic;
  document.getElementById("tips2").innerHTML = "动作提示：" + tips;
  document.getElementById("num").innerHTML = "计数：" + score;
}

function zColor(data) {
  const z = clamp(data.from.z + 0.5, 0, 1);
  return `rgba(0, ${255 * z}, ${255 * (1 - z)}, 1)`;
}
//获取三点所成直线角度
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
</script>

<style lang="scss" scoped>
.sport-container {
  width: 100%;
  height: 100%;
  .input_video {
    width: 100%;
  }
  .input_video {
    width: 100%;
  }
}
</style>
