<template>
    <!-- <div class="btns">
        <button @click="openMedia">开启摄像头</button>
        <button @click="closeMedia">关闭摄像头</button>
        <button @click="startDetect">开始检测</button>
        <button @click="stopDetect">停止检测</button>
        <button @click="changeCamera">切换摄像头</button>
        <CustomButton size="mini" type="openCamera" @click="openMedia" />
        <CustomButton size="mini" type="closeCamera" @click="closeMedia" />
        <CustomButton size="mini" type="start" @click="startDetect" />
        <CustomButton size="mini" type="stop" @click="stopDetect" />
        <CustomButton size="mini" type="changeCamera"  @click="changeCamera" />
    </div> -->
    <div class="sport-container" style="width:100%;height:100%">
        <!-- <canvas id="drawCanvas" style="position: absolute; z-index: 1"></canvas>
        <video id="video" class="input_video" style="position: absolute;z-index: -1;
        transform: scale(0.5, 0.8);transform-origin: 0.125rem 0.125rem;" ></video>
        <video id="video_sample" style="position: absolute; z-index: -2"
            src="http://101.133.234.110:9020\\Files\\练习视频\\1667990968211.mp4"></video>-->
        <canvas id="drawCanvas" style="position: absolute;z-index: 5;"></canvas>
        <video id="video" class="input_video"  style="position: absolute;z-index: 4;transform: scale(0.5, 0.5); transform-origin: 0.125rem 0.125rem;"></video>
        <video id="video_sample" style="position: absolute; z-index: 3;"
            src="http://101.133.234.110:9020\\Files\\练习视频\\1667990968211.mp4"></video>
        <!--毽子操第一段视频part1.mp4 -->
    </div>
    <audio id="audio_num" style="display: none;"></audio>
</template>


<script setup>
import { onMounted, ref } from "vue";
import { Pose, POSE_LANDMARKS   } from '@mediapipe/pose'
import CustomButton from '../../../../../components/customButton/customButton.vue'

let video1, text, canvas, ctx;
let flag_videoisOpen, flag_detectisStart, mediaStreamTrack, mediaOpts, setting;
let score_l, score_r, flag_status, flag_judge1, flag_direction, flag;
let flag_count, audio, point, playList, flag_SampleVideoisPlay, flag_startAction;
// let tipPic = ref(""), score = ref(0), sportTip = ref("");
let videoWidth, videoHeight;
let tipPic = ref(""), score = ref(0), sportTip = ref("");

//第一段视频 http://101.133.234.110:9020\\Files\\练习视频\\1667990968211.mp4
//第二段视频 http://101.133.234.110:9020\\Files\\练习视频\\1667992201554.mp4
//第三段视频 http://101.133.234.110:9020\\Files\\练习视频\\1667992291747.mp4
const videoNameList = ["7355608", "1667990968211", "1667992201554", "1667992291747"];

const numGoal = [10, 10, 10];  //定义每个阶段左右两边各完成几个

let pose;
function init() {
    video1 = document.querySelector('video');
    canvas = document.getElementById('drawCanvas');
    //获得 2d 上下文对象，这个对象就是用于描绘和写字的对象
    ctx = canvas.getContext('2d');
    // flag_videoisOpen用于记录摄像头是否开启的状态
    flag_videoisOpen = false;
    // flag_detectisStart用于记录姿态检测是否开始的状态
    flag_detectisStart = false;
    // flag_isSampleVideoPlay用于记录当前视频是否开始播放
    flag_SampleVideoisPlay = false;

    // flag_status用于记录当前检测的是第几种动作
    flag_status = 1;

    flag_startAction = true;
    // flag_judge1用于记录是否检测到第一次不限定方向的动作，检测到则置为false
    flag_judge1 = true;
    // flag_direction用于判断方向，1表示左，-1表示右
    flag_direction = 1;

    flag = "";

    // score 用于记录得分
    score_l = 0;
    score_r = 0;

    audio = document.getElementById('audio_num');
    // audio.addEventListener("ended", () => {
    //     playAudio();
    // })
    video1.addEventListener("canplay",function(){
		canvas.width = videoWidth;
		canvas.height = videoHeight;
		video1.width = videoWidth;
		video1.height = videoHeight;
	});
    point = 0,
    playList = [];

    //console.log(document.documentElement.clientWidth);
    //console.log(document.documentElement.clientHeight);
    let sampleVideo = document.getElementById('video_sample');
    sampleVideo.width = document.documentElement.clientWidth;

    // 一堆兼容代码        
    window.URL = window.URL || window.webkitURL || window.mozURL || window.msURL;
    if (navigator.mediaDevices === undefined) {
        navigator.mediaDevices = {};
    }
    if (navigator.mediaDevices.getUserMedia === undefined) {
        navigator.mediaDevices.getUserMedia = function (constraints) {
            var getUserMedia = navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia;
            if (!getUserMedia) {
                return Promise.reject(new Error('getUserMedia is not implemented in this browser'));
            }
            return new Promise(function (resolve, reject) {
                getUserMedia.call(navigator, constraints, resolve, reject);
            })
        }
    }

    //摄像头调用配置
    mediaOpts = {
        audio: false,
        video: { facingMode: 'environment'}, // 或者 "user"
    }
    // MediaPipe Pose的相关配置 
    //setting = {
    //     selfieMode: false, // 比其他多了一个这个
    //     modelComplexity: 2,
    //     smoothLandmarks: true,
    //     enableSegmentation: true,
    //     smoothSegmentation: true,
    //     minDetectionConfidence: 0.8,
    //     minTrackingConfidence: 0.8
    // }
    setting = {
        selfieMode: false, // 比其他多了一个这个
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: true,
        smoothSegmentation: true,
        minDetectionConfidence: 0.8,
        minTrackingConfidence: 0.5,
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
  pose.setOptions(setting);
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
    // 重置宽或高可以清空画布
    canvas.width = videoWidth;
    canvas.height = videoHeight;
    if (flag_videoisOpen) {
        mediaStreamTrack.getVideoTracks().forEach(function (track) {
            track.stop();
        })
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
            mediaOpts.video = { facingMode: 'environment'};
            // pose.setOptions.selfieMode = false;
            break;
        case 'user':
            mediaOpts.video = { facingMode: 'environment'};
            video1.setAttribute("style", "position: absolute;z-index: 4;transform: scale(0.5,0.5);transform-origin: .125rem .125rem;")
            setting.selfieMode = false;
            break;
        case 'environment':
            mediaOpts.video = { facingMode: 'user'};
            // 对video1的操作：先缩放至原先的0.3倍大小，再沿Y轴旋转180度，最后将横纵坐标平移 translateX(52.5rem) translateY(-93.5rem);
            video1.setAttribute("style", "position: absolute;  z-index: 4; transform: scale(0.5,0.5) rotateY(180deg); transform-origin: 3.35rem 0.125rem")
            setting.selfieMode = true;
            break;
    }
    if(setting.selfieMode){
        tipCall('当前摄像头已被切换为自拍模式')
    }
    else{
        tipCall('当前摄像头已被切换为环境模式')
    }
    //tipCall('自拍模式'+ pose.setOptions.selfieMode)
    openMedia(tipCall);
}

// 这个函数用于播放视频
function playSampleVideo() {
    let sampleVideo = document.getElementById("video_sample");
    sampleVideo.width = videoWidth;
    sampleVideo.height = videoHeight;
    sampleVideo.setAttribute('style', 'object-fill:cover;')
    sampleVideo.play();
}

// 这个函数用于停止播放视频
function stopSampleVideo() {
    let sampleVideo = document.getElementById("video_sample");
    flag_SampleVideoisPlay = false;
    sampleVideo.pause();
}
// 这个函数用于切换视频
function changeVideo(index) {
    stopSampleVideo();
    let sampleVideo = document.getElementById("video_sample");
    sampleVideo.src = "http://101.133.234.110:9020\\Files\\练习视频\\" + videoNameList[index] + ".mp4";
    playSampleVideo();
}


// results就是检测出的人体关键点
function printResults(results) {
    // 点击开始检测，模型加载完毕后准备开始检测
    if (!flag_SampleVideoisPlay && flag_status != 0) {
        playSampleVideo();
    }
    writeText("左计数：" + score_l, [60, 60]);
    writeText("右计数：" + score_r, [60, 80]);
    // 判断人体是否在画面中
    switch (manInFrame(results)) {
        default:
            writeText("画面中没有人");
            tipPic = "画面中没有人";
            break;
        case -1:
            writeText("画面中没有人");
            tipPic = "画面中没有人";
            break;
        case 0:
            writeText("人没有完整出现在画面中");
            tipPic = "人没有完整出现在画面中";
            break;
        case 1:
            tipPic = "画面中人物正常";
            switch (flag_status) {
                case 1:
                    if (detectAction1(results)) {
                        flag_status = 2;
                        score_l = 0;
                        score_r = 0;
                        flag = "";
                        changeVideo(2);
                    }
                    break;
                case 2:
                    if (detectAction2(results)) {
                        flag_status = 3;
                        score_l = 0;
                        score_r = 0;
                        changeVideo(3);
                    }
                    break;
                case 3:
                    if (detectAction3(results)) {
                        flag_status = 0;
                        score_l = 0;
                        score_r = 0;
                        flag = "";
                    }
                    break;
                case 0:
                    writeText("运动完成")
                    tipPic = "运动完成";
                    sportTip = '运动完成';
                    stopSampleVideo();
                    break;
            }
            break;
    }
}

// 判断动作1
function detectAction1(results, minDist = 150, minAngle = 150, num = 10) {
    var point1 = [{ x: results.poseLandmarks[19].x * videoWidth, y: results.poseLandmarks[19].y * videoHeight },
    { x: results.poseLandmarks[28].x * videoWidth, y: results.poseLandmarks[28].y * videoHeight },
    { x: results.poseLandmarks[26].x * videoWidth, y: results.poseLandmarks[26].y * videoHeight },
    { x: results.poseLandmarks[24].x * videoWidth, y: results.poseLandmarks[24].y * videoHeight }];
    var point2 = [{ x: results.poseLandmarks[20].x * videoWidth, y: results.poseLandmarks[20].y * videoHeight },
    { x: results.poseLandmarks[27].x * videoWidth, y: results.poseLandmarks[27].y * videoHeight },
    { x: results.poseLandmarks[25].x * videoWidth, y: results.poseLandmarks[25].y * videoHeight },
    { x: results.poseLandmarks[23].x * videoWidth, y: results.poseLandmarks[23].y * videoHeight }];
    if (flag == 'left') {
        // 上一个完成的是左手摸右脚
        if (getDistance(point2[0], point2[1]) < minDist) {
            if (getAngle(point1[1], point1[2], point1[3]) < minAngle) {
                sportTip = "请注意左腿";
            }
            else {
                sportTip = "第一阶段两边完成" + numGoal[0] +"个";
                score_l++;
                if(playRules(score_l)){
                    playByNumber(score_l);
                }
                flag = 'right';
            }
        }
        else {
        }
    }
    else if (flag == 'right') {
        // 上一个完成的是右手摸左脚
        if (getDistance(point1[0], point1[1]) < minDist) {
            if (getAngle(point2[1], point2[2], point2[3]) < minAngle) {
                sportTip = "请注意右腿";
            }
            else {
                sportTip = "第一阶段两边完成" + numGoal[0] +"个";
                score_r++;
                if(playRules(score_r)){
                    playByNumber(score_r);
                }
                flag = 'left';
            }
        }
        else {
        }
    }
    else {
        //初始状态
        sportTip = "第一阶段两边完成" + numGoal[0] +"个";
        if (getDistance(point2[0], point2[1]) < minDist) {
            score_l++;
            if(playRules(score_l)){
                playByNumber(score_l);
            }
            flag = 'right';
        }
        else if (getDistance(point1[0], point1[1]) < minDist) {
            score_r++;
            if(playRules(score_r)){
                playByNumber(score_r);
            }
            flag = 'left';
        }
        else {
        }
    }
    score = '左:' + score_l + ';\n右:' + score_r;
    _emit("tipChange",{
    tipPic,
    sportTip,
    score
    })      
    return score_l >= num && score_r >= num;
}

// 当人体全部处于画面中时，调用这个函数开始判断动作2
function detectAction2(results, num = 10) {
    sportTip = "第二阶段两边完成" + numGoal[1] +"个";
    // 手部用中指代替
    var Point_right_hand = {
        x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_INDEX].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_INDEX].y * videoHeight
    };
    // 腰部
    var Point_right_hip = {
        x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_HIP].y * videoHeight
    };
    // 膝盖
    var Point_right_knee = {
        x: results.poseLandmarks[26].x * videoWidth,  // POSE_LANDMARKS.RIGHT_KNEE
        y: results.poseLandmarks[26].y * videoHeight
    };
    // 脚踝
    var Point_right_ankle = {
        x: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.RIGHT_ANKLE].y * videoHeight
    };
    var Point_left_hand = {
        x: results.poseLandmarks[POSE_LANDMARKS.LEFT_INDEX].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.LEFT_INDEX].y * videoHeight
    };
    var Point_left_hip = {
        x: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.LEFT_HIP].y * videoHeight
    };
    var Point_left_knee = {
        x: results.poseLandmarks[25].x * videoWidth,  // POSE_LANDMARKS.LEFT_KNEE
        y: results.poseLandmarks[25].y * videoHeight
    };
    var Point_left_ankle = {
        x: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].x * videoWidth,
        y: results.poseLandmarks[POSE_LANDMARKS.LEFT_ANKLE].y * videoHeight
    };
    var PointArray1 = [Point_right_hand, Point_left_knee, Point_left_ankle, Point_right_hip, Point_right_knee, Point_right_ankle];
    var PointArray2 = [Point_left_hand, Point_right_knee, Point_right_ankle, Point_left_hip, Point_left_knee, Point_left_ankle];

    // 不限定第一次的方向，看哪边先完成
    if (flag_judge1) {
        if (judgePart2(PointArray1)) {
            flag_direction = 1;
            flag_judge1 = false;
            score_r += 1;
            if(playRules(score_r)){
                playByNumber(score_r);
            }
        }
        if (judgePart2(PointArray2)) {
            flag_direction = -1;
            flag_judge1 = false;
            score_l += 1;
            if(playRules(score_l)){
                playByNumber(score_l);
            }
        }
    } else {
        switch (flag_direction) {
            case 1:
                if (judgePart2(PointArray2)) {
                    flag_direction *= -1;
                    score_l += 1;
                    if(playRules(score_l)){
                        playByNumber(score_l);
                    }
                }

                break;
            case -1:
                if (judgePart2(PointArray1)) {
                    flag_direction *= -1;
                    score_r += 1;
                    if(playRules(score_r)){
                        playByNumber(score_r);
                    }
                }
                break;
        }
    }
    score = '左:' + score_l + ';\n右:' + score_r;
    _emit("tipChange",{
    tipPic,
    sportTip,
    score
    })      
    return score_l >= num && score_r >= num;
}

/**
 * 这个函数判断数组中的点是否满足毽子舞Part2的要求
 * 要求
 * 1、手与膝盖相碰
 * 2、脚踝高于另一边的膝盖
 * 3、另一边的腰、膝盖、脚踝近似直线
 */
function judgePart2(PointArray, minDist = 120, minAngle = 120) {
    return (getDistance(PointArray[0], PointArray[1]) < minDist && getDistance(PointArray[2], PointArray[4]) < minDist + 50 && getAngle(PointArray[3], PointArray[4], PointArray[5]) > minAngle);
}

// 这个函数用于判断数组中的点是否满足毽子舞Part3的要求
function detectAction3(results, minDist = 150, minAngle = 150, num = 10) {
    var point1 = [{ x: results.poseLandmarks[19].x * videoWidth, y: results.poseLandmarks[19].y * videoHeight },
    { x: results.poseLandmarks[27].x * videoWidth, y: results.poseLandmarks[27].y * videoHeight },
    { x: results.poseLandmarks[25].x * videoWidth, y: results.poseLandmarks[25].y * videoHeight },
    { x: results.poseLandmarks[23].x * videoWidth, y: results.poseLandmarks[23].y * videoHeight }];
    var point2 = [{ x: results.poseLandmarks[20].x * videoWidth, y: results.poseLandmarks[20].y * videoHeight },
    { x: results.poseLandmarks[28].x * videoWidth, y: results.poseLandmarks[28].y * videoHeight },
    { x: results.poseLandmarks[26].x * videoWidth, y: results.poseLandmarks[26].y * videoHeight },
    { x: results.poseLandmarks[24].x * videoWidth, y: results.poseLandmarks[24].y * videoHeight }];
    if (flag == 'left') {
        // 上一个完成的是左手摸左脚
        if (getDistance(point2[0], point2[1]) < minDist) {
            if (getAngle(point1[1], point1[2], point1[3]) < minAngle) {
                sportTip = "请注意左腿";
            }
            else {
                sportTip = "第三阶段两边完成" + numGoal[2] +"个";
                score_l++;
                if(playRules(score_l)){
                    playByNumber(score_l);
                }
            }
        }
        else { }
        if (score_l >= num) {
            flag = 'right';
        }
    }
    else if (flag == 'right') {
        // 上一个完成的是右手摸右脚
        if (getDistance(point1[0], point1[1]) < minDist) {
            if (getAngle(point2[1], point2[2], point2[3]) < minAngle) {
                sportTip = "请注意右腿";
            }
            else {
                sportTip = "第三阶段两边完成" + numGoal[2] +"个";
                score_r++;
                if(playRules(score_r)){
                    playByNumber(score_r);
                }
            }
        }
        else { }
        if (score_r >= num) {
            flag = 'left';
        }
    }
    else {
        //初始状态，确定左右
        if (getDistance(point2[0], point2[1]) < minDist) {
            if (getAngle(point1[1], point1[2], point1[3]) < minAngle) {
                sportTip = "请注意在腿";
            }
            else {
                sportTip = "第三阶段两边完成" + numGoal[2] +"个";
                score_l++;
                if(playRules(score_l)){
                    playByNumber(score_l);
                }
                flag = 'left';
            }
        }
        if (getDistance(point1[0], point1[1]) < minDist) {
            if (getAngle(point2[1], point2[2], point2[3]) < minAngle) {
                sportTip = "请注意右腿";
            }
            else {
                sportTip = "第三阶段两边完成" + numGoal[2] +"个";
                score_r++;
                if(playRules(score_r)){
                    playByNumber(score_r);
                }
                flag = 'right';
            }
        }
    }
    score = '左:' + score_l + ';\n右:' + score_r;
    _emit("tipChange",{
    tipPic,
    sportTip,
    score
    })      
    console.log(score_l >= num && score_r >= num);
    return score_l >= num && score_r >= num;
}

// 这个函数用于描绘全部关键点，验证关键点检测是否正确
function drawKeypoints(results) {
    for (let index = 0; index < results.poseLandmarks.length; index++) {
        drawCircle({ x: results.poseLandmarks[index].x * videoWidth, y: results.poseLandmarks[index].y * videoHeight }, 5);
    }
}
// 这个函数用于求两点之间的距离
function getDistance(point1, point2) {
    return (Math.sqrt(Math.pow(point1.x - point2.x, 2) + Math.pow(point1.y - point2.y, 2)))

}

// 获取三点所成直线角度
function getAngle(B, A, C) {
    var AB = Math.sqrt(Math.pow(A.x - B.x, 2) + Math.pow(A.y - B.y, 2));
    var AC = Math.sqrt(Math.pow(A.x - C.x, 2) + Math.pow(A.y - C.y, 2));
    var BC = Math.sqrt(Math.pow(B.x - C.x, 2) + Math.pow(B.y - C.y, 2));
    var cosA = (
        Math.pow(AB, 2) + Math.pow(AC, 2) - Math.pow(BC, 2)
    ) / (
            2 * AB * AC
        );
    var angleA = Math.round(Math.acos(cosA) * 180 / Math.PI);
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

// 这个函数用于画线段
function drawLine(start, end) {
    ctx.beginPath(); //新建一条path
    ctx.moveTo(start.x, start.y); //把画笔移动到指定的坐标
    ctx.lineTo(end.x, end.y);  //绘制一条从当前位置到指定坐标(200, 50)的直线.
    //闭合路径。会拉一条从当前点到path起始点的直线。如果当前点与起始点重合，则什么都不做
    ctx.closePath();
    ctx.stroke(); //绘制路径。
}

// 这个函数用于画点（圆）
function drawCircle(center, r = 20) {
    ctx.beginPath();
    // 参数：圆心X，圆心Y，半径，开始弧度，结束弧度，false顺时针
    ctx.arc(center.x, center.y, r, 0, 2 * Math.PI, false);
    ctx.stroke();
}

// 这个函数用于检测画面中是否有完整的人体
function manInFrame(results) {
    if (results.poseLandmarks == undefined) {
        return -1; //画面中不存在人
    }
    else {
        for (let i = 0; i < 33; i++) {
            if (results.poseLandmarks[i].x >= 1 || results.poseLandmarks[i].y >= 1) {
                return 0;  //画面中的人没有完全出现在画面中
            }
        }
        return 1; //画面有完整的人
    }
}

// 这个函数用于写字
function writeText(text, position = [20, 20], font = '20px Arial', fillStyle = '#FF0000') {
    // var fillStyles = ["#3f48cc", "#ff7f27", "#0ed145", "#4f61a0", "#fff200"];
    ctx.font = font;      	//设置字号和字体
    ctx.fillStyle = fillStyle;  	//设置字体颜色
    ctx.fillText(text, position[0], position[1]);
}

// 这个函数用于对当前画面进行人体关键点检测
function detectKeypoints() {
    // 重置宽或高可以清空画布
    pose.send({ image: video1 });
    canvas.width = videoWidth;
    //canvas.height = videoHeight;
    
}

// 这个函数先在屏幕上打印倒计时的提示3,2,1
function countDown() {
    var Text = ["准备", "3", "2", "1", "开始！"];
    for (let index = 0; index < Text.length; index++) {
        const element = Text[index];
        writeText(element, [360, 100], '40px Arial')
        setTimeout(fn, 5000);
    }
    flag_startAction = true;
}
function fn() {}
// 这个函数用于启动关键点检测
function startDetect(tipCall) {
    // pose.setOptions(setting);
    if (flag_videoisOpen) {
        // 这个定时器需要在此函数外停止
        window.setInte = setInterval(detectKeypoints, 200);  //这里原本定的是200，但是设置50000ms一次才能检测否则浏览器就会报OUT OF MEMORY，现在肯定是不符合需求的
        console.log("正在加载模型");
        flag_detectisStart = true;
        tipCall('模型加载完成')
        if (flag_startAction) {
            pose.onResults(printResults);
        }
    } else {
        tipCall('请先开启摄像头')
    }
}

// 这个函数用于停止关键点检测
function stopDetect(tipCall) {
    // 重置宽或高可以清空画布
    // canvas.width = canvas.width;
    if (flag_detectisStart) {
        clearInterval(window.setInte);
        tipCall('关键点检测已停止')
    } else {
        tipCall('关键点检测没有开始')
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


<style>
.input_video{
    object-fit: cover;
}
.btns{
  padding: 10px;
 }
 .btns .btn+.btn{
  margin-top: 10px;
 }
</style>