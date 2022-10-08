<template>
  <div>
    <p>
      <el-button @click="openMedia">打开</el-button>
      <el-button @click="closeMedia">关闭</el-button>
      <el-button @click="startDetect">开始检测</el-button>
      <el-button @click="stopDetect">停止检测</el-button>
      <el-button @click="changeCamera">切换摄像头</el-button>
      <audio id="global" src=""></audio>
    </p>
    <!--  -->
    <div class="video-canvas" style="position: relative">
      <canvas
        id="drawCanvas"
        width="720"
        height="1280"
        style="position: absolute"
      ></canvas>
      <video id="video" class="bg" width="720" height="1280"></video>
    </div>
  </div>
</template>

<script>
import { Pose } from "@mediapipe/pose";
export default {
  setup() {
    const options = { mimeType: "video/webm;codecs=vp8,opus" };
    var recordedChunks = [];
    const mediaRecorder = new MediaRecorder(stream, options);
    var allow_count = false;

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
      if (manInFrame(results) != 1) {
        ctx.font = "20px Arial"; //设置字号和字体
        ctx.fillStyle = "#FF0000"; //设置字体颜色
        ctx.fillText("无法检测，请将全身置入相机画面！", 400, 20);
      } else {
        var side = [
          results.poseLandmarks[11].x * canvas.width,
          results.poseLandmarks[12].y * canvas.height, //左肩
          results.poseLandmarks[23].x * canvas.width,
          results.poseLandmarks[23].y * canvas.height, //腰左侧
          results.poseLandmarks[25].x * canvas.width,
          results.poseLandmarks[25].y * canvas.height, //左膝盖
          results.poseLandmarks[27].x * canvas.width,
          results.poseLandmarks[27].y * canvas.height, //左脚踝
          results.poseLandmarks[31].x * canvas.width,
          results.poseLandmarks[31].y * canvas.height, //左脚趾
          results.poseLandmarks[15].x * canvas.width,
          results.poseLandmarks[15].y * canvas.height,
        ]; //左手腕

        var body_angle = getAngle(
          side[2],
          side[3],
          side[0],
          side[1],
          side[4],
          side[5]
        );
        var leg_angle = getAngle(
          side[4],
          side[5],
          side[2],
          side[3],
          side[6],
          side[7]
        );
        var floor_angle = getAngle(
          side[6],
          side[7],
          side[0],
          side[1],
          canvas.width,
          side[7]
        );

        if (floor_angle > 90) {
          floor_angle = 180 - floor_angle;
        }
        now_hip = side[3];
        now_knee = side[5];
        if (-err_pix < now_knee - prev_knee && now_knee - prev_knee < err_pix) {
          now_knee = prev_knee;
        }
        if (-err_pix < now_hip - prev_hip && now_hip - prev_hip < err_pix) {
          now_knee = prev_knee;
        }
        if (
          !stand &&
          90 - min_angle < floor_angle &&
          floor_angle < 90 + min_angle &&
          body_angle > 180 - min_angle
        ) {
          //从没有站起来到站起来，完成1次，次数＋1
          //站立时的地面夹角一般70°<θ<80°
          hands_down = false;
          stand = true;
          count += 1;
          if (playRules(count)) {
            playByInput(count);
          }
          debug_txt = "站起来";
          write_times = 0;
          warn_times = -1;
        } else if (
          hands_down ||
          (-err_pix < side[9] - side[11] && side[9] - side[11] < err_pix)
        ) {
          // 当手腕和脚尖在同一水平线时
          hands_down = true;
          if (stand && floor_angle < min_angle) {
            // 腿与地面夹角<20°，腿伸直的时候，从站起来到趴下，此时认为趴下了
            stand = false;
            debug_txt = "趴下了";
            write_times = 0;
            warn_times = -1;
          } else if (stand) {
            debug_txt = "没有完全趴下";
            warn_times = 0;
          }
        }
        prev_hip = now_hip;
        prev_knee = now_knee;

        ctx.font = "24px Arial"; //设置字号和字体
        ctx.fillStyle = "#FFFFFF"; //设置字体颜色
        ctx.fillText("动作完成的次数:" + count, 20, 40); //添加文字
        if (write_times < warn_fps && write_times > -1) {
          ctx.font = "20px Arial"; //设置字号和字体
          ctx.fillStyle = "#00FFFF"; //设置字体颜色
          write_times += 1;
          ctx.fillText(debug_txt, 60, 30);
          drawLine(ctx, side[0], side[1], side[2], side[3], ctx.fillStyle, 5);
          drawLine(ctx, side[2], side[3], side[4], side[5], ctx.fillStyle, 5);
          drawLine(ctx, side[4], side[5], side[6], side[7], ctx.fillStyle, 5);
        } else if (warn_times < warn_fps && warn_times > -1) {
          ctx.font = "20px Arial"; //设置字号和字体
          ctx.fillStyle = "#FF0000"; //设置字体颜色
          warn_times += 1;
          ctx.fillText(debug_txt, 60, 30);
          drawLine(ctx, side[0], side[1], side[2], side[3], ctx.fillStyle, 5);
          drawLine(ctx, side[2], side[3], side[4], side[5], ctx.fillStyle, 5);
          drawLine(ctx, side[4], side[5], side[6], side[7], ctx.fillStyle, 5);
        } else {
          write_times = -1;
        }
      }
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

    function getDist(x1, y1, x2, y2) {
      return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
    }

    function getAngle(x0, y0, x1, y1, x2, y2) {
      // 计算以x0,y0为顶点的角度
      var adj_side1 = getDist(x0, y0, x1, y1);
      var adj_side2 = getDist(x0, y0, x2, y2);
      var oppo_side = getDist(x1, y1, x2, y2);
      var angleCos =
        (Math.pow(adj_side1, 2) +
          Math.pow(adj_side2, 2) -
          Math.pow(oppo_side, 2)) /
        (2 * adj_side1 * adj_side2);
      return (Math.acos(angleCos) * 180) / Math.PI;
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
        window.setInte = setInterval(detectKeypoints, 200);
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
      changeCamera
    }

  },
};
</script>

<style></style>
