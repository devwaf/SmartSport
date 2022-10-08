<template>
  <div>
    <div class="video-canvas" style="position: relative">
      <canvas
        id="drawCanvas"
        width="720"
        height="1280"
        style="position: absolute"
      ></canvas>
      <video id="video" class="bg" width="720" height="1280"></video>
    </div>
    <p>
      <el-button @click="openMedia">打开</el-button>
      <el-button @click="closeMedia">关闭</el-button>
      <el-button @click="startDetect">开始检测</el-button>
      <el-button @click="stopDetect">停止检测</el-button>
      <el-button @click="changeCamera">切换摄像头</el-button>
      <audio id="global" src=""></audio>
    </p>
  </div>
</template>

<script>
import { Pose } from "@mediapipe/pose";
export default {
  setup() {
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

    var score = 0,
      flag_1 = 0;
    let audio,
      point = 0,
      playList = [];

    // 一堆兼容代码
    window.URL =
      window.URL || window.webkitURL || window.mozURL || window.msURL;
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
        return `http://127.0.0.1:8080/@mediapipe/pose/${file}`;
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
    pose.onResults(printResults);

    // 回调
    function successFunc(stream) {
      mediaStreamTrack = stream;
      // video1 = document.querySelector('video');
      if ("srcObject" in video1) {
        video1.srcObject = stream;
      } else {
        video1.src =
          (window.URL && window.URL.createObjectURL(stream)) || stream;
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
          mediaOpts.video = {
            facingMode: "environment",
            width: 720,
            height: 1280,
          };
          // pose.setOptions.selfieMode = false;
          break;
        case "user":
          mediaOpts.video = {
            facingMode: "environment",
            width: 720,
            height: 1280,
          };
          // pose.setOptions.selfieMode = false;
          break;
        case "environment":
          mediaOpts.video = { facingMode: "user", width: 720, height: 1280 };
          // pose.setOptions.selfieMode = true;
          break;
      }
      console.log("当前摄像头已被切换为" + mediaOpts.video.facingMode);
      console.log("自拍模式" + pose.setOptions.selfieMode);
      openMedia();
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
      var i,
        flag_detect = 0;
      if (results.poseLandmarks == undefined) {
        flag_detect = 1;
        ctx.font = "20px Arial"; //设置字号和字体
        ctx.fillStyle = "#FF0000"; //设置字体颜色
        ctx.fillText("无法检测，请将全身置入相机画面！", 400, 20);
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
            break;
          }
        }
      }

      if (flag_detect == 0) {
        // document.getElementById("tips1").innerHTML = "人物在画面范围内";
        tips_pic = "人物在画面范围内";
        //可以开始进行俯卧撑的判断
        //取点，鼻子（nose）、左右肩中点、左右跨中点、左右脚踝、左右手腕
        Point_nose = {
          x: results.poseLandmarks[POSE_LANDMARKS.NOSE].x * video1.width,
          y: results.poseLandmarks[POSE_LANDMARKS.NOSE].y * video1.height,
        };
        Point_left_shoulder = {
          x:
            results.poseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER].x *
            video1.width,
          y:
            results.poseLandmarks[POSE_LANDMARKS.LEFT_SHOULDER].y *
            video1.height,
        };
        Point_right_shoulder = {
          x:
            results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].x *
            video1.width,
          y:
            results.poseLandmarks[POSE_LANDMARKS.RIGHT_SHOULDER].y *
            video1.height,
        };
        // mid_shoulder 肩膀中点代替脖子
        Point_mid_shoulder = {
          x: Math.abs((Point_left_shoulder.x + Point_right_shoulder.x) / 2),
          y: Math.abs((Point_left_shoulder.y + Point_right_shoulder.y) / 2),
        };
        Point_left_hip = {
          x: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].x * video1.width,
          y: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].y * video1.height,
        };
        Point_right_hip = {
          x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].x * video1.width,
          y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].y * video1.height,
        };
        Point_mid_hip = {
          x: Math.abs((Point_left_hip.x + Point_right_hip.x) / 2),
          y: Math.abs((Point_left_hip.y + Point_right_hip.y) / 2),
        };
        Point_left_ankle = {
          x: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].x * video1.width,
          y: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].y * video1.height,
        };
        Point_right_ankle = {
          x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].x * video1.width,
          y:
            results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].y * video1.height,
        };
        Point_left_wrist = {
          x: results.poseLandmarks[POSE_LANDMARKS.LEFT_WRIST].x * video1.width,
          y: results.poseLandmarks[POSE_LANDMARKS.LEFT_WRIST].y * video1.height,
        };
        Point_right_wrist = {
          x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].x * video1.width,
          y:
            results.poseLandmarks[POSE_LANDMARKS.RIGHT_WRIST].y * video1.height,
        };
        //拿到点后开始判断角度
        angle_head_neck = getAngle(Point_nose, Point_mid_shoulder, {
          x: 1,
          y: Point_mid_shoulder.y,
        });
        angle_left_shoulder_hip = getAngle(
          Point_left_shoulder,
          Point_left_hip,
          {
            x: 1,
            y: Point_left_hip.y,
          }
        );
        angle_right_shoulder_hip = getAngle(
          Point_right_shoulder,
          Point_right_hip,
          {
            x: 1,
            y: Point_right_hip.y,
          }
        );
        angle_left_hip_ankle = getAngle(Point_left_hip, Point_left_ankle, {
          x: 1,
          y: Point_left_ankle.y,
        });
        angle_right_hip_ankle = getAngle(Point_right_hip, Point_right_ankle, {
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
          angle_neck_wrist = getAngle(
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
          angle_neck_wrist = getAngle(
            Point_left_wrist,
            Point_mid_shoulder,
            Point_right_wrist
          );
          angle_hip_ankle = getAngle(
            Point_left_ankle,
            Point_mid_hip,
            Point_right_ankle
          );
          console.log(angle_neck_wrist);
          if (
            angle_neck_wrist < 15 &&
            angle_hip_ankle > 25 &&
            Point_left_wrist.y < Point_nose.y &&
            Point_right_wrist.y < Point_nose.y
          ) {
            score += 1;
            if (score % 5 == 0) {
              playByInput(score);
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
        for (i = 0; i < 33; i++) {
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
      canvas.width = canvas.width;
      pose.send({ image: video1 });
    }

    // 这个函数用于启动关键点检测
    function startDetect() {
      if (flag_videoisOpen) {
        // 这个定时器需要在此函数外停止
        window.setInte = setInterval(detectKeypoints, 40);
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
        audio = document.getElementById("global");
        audio.src = `./${playList[point]}.mp3`;
        console.log(audio.src);
        audio.play();
        point++;
      }
    }
    return {
      openMedia,
      closeMedia,
      startDetect,
      stopDetect,
      changeCamera,
    };
  },
};
</script>

<style></style>
