<template>
    <div class="video-container"  :ref="el=>videoContainerRef=el">
        <div :class="[isFull?'container-rotate':'not-full',isPlay?'':'not-play']" :style="{width:width+'px',height:height+'px'}">
            <div class="video-content pos" v-show="isLoad">
                <div class="video-mark pos" id="video-mark"></div>
                <video class="pos" :ref="el=>videoRef=el" :src="src" @loadeddata="onLoadeddata" @progress="onProcess" @ended="onPlayEnd" @error="onError">
                    <!-- <source :src="src"> -->
                </video>
            </div>
            <div class="tools pos" v-if="!isError">
                <div class="play-pause">
                    <van-icon :name="isPlay?'stop-circle-o':'play-circle-o'" @click="onPlay" />
                </div>
                <div class="tools-process">
                    <VideoSlider :isFull="isFull" v-model="videoProcess" @changeBefore="onSliderChangeBefore" @change="onSliderChange" />
                    <!-- <van-slider :disabled="true" v-model="videoProcess" @change="onSliderChange" :min="0" :max="100" button-size="16px" /> -->
                </div>
                <div class="full">
                    <van-icon :name="isFull?'shrink':'expand-o'" @click="onFull" />
                </div>
            </div>
            <div class="err-content" v-if="isError"> 
                <van-icon name="clear" />
                <p> {{isError}} </p>
            </div>
            <div class="arrow-back" v-show="isFull" :style="{bottom:rect.width - 50 + 'px'}">
                <van-icon name="revoke" @click="onFull" />
            </div>
            <div class="play-video" v-if="!isError&&!isPlay" :style="{bottom: (isFull ? rect.width : height) / 2 + 'px'}">
                <van-icon name="play-circle" @click="onPlay" />
            </div>
        </div>
    </div>
</template>


<script setup>
import {onBeforeUnmount, onMounted, onUnmounted, ref} from "vue"
import VideoSlider from './VideoSlider.vue'

const _props = defineProps({
    src:{
        type:String,
        default:""
    },
    width:{
        type:Number,
    },
    height:{
        type:Number
    },
})
let videoContainerRef = ref(),videoRef=ref()
const isFull = ref(false),isPlay=ref(false),width = ref(0),height=ref(0),videoProcess=ref(0)

const isError = ref(""),isLoad=ref(false)
const onError =(evt)=>{
    if(videoRef.value){
        if(videoRef.value.error.message==""){
            console.log(videoRef.value.duration)
             if(isNaN(videoRef.value.duration)) isError.value = "MEDIA_ELEMENT_ERROR: this video ont found"
        }else if(videoRef.value.error.message !="MEDIA_ELEMENT_ERROR: Empty src attribute"){
            isError.value = videoRef.value.error.message
        }else{
            if(isNaN(videoRef.value.duration)) isError.value = "MEDIA_ELEMENT_ERROR: this video ont found"
        }
    }
}

const onFull = ()=>{
    if(!isFull.value){
        isFull.value = fullScreen(videoContainerRef.value)
        width.value = rect.value.height
        height.value = rect.value.height
        videoRef.value.height = rect.value.width
    }else{
        isFull.value = exitFullscreen(videoContainerRef.value)
        // width.value = rect.value.width
        // height.value = 300
        setVideoLayout()
    }
}
const onPlayEnd = ()=>{
    isPlay.value = false 
    if(timer)clearInterval(timer)
}
let timer = null
const onPlay = ()=>{
    if(!isPlay.value){
        videoRef.value.play()
        isPlay.value = true
        timer = setInterval(onProcess,60)
        return
    }
    videoRef.value.pause()
    isPlay.value = false
    if(timer)clearInterval(timer)
}
const onSliderChangeBefore= ()=>{
    if(isPlay.value){
        if(timer)clearInterval(timer)
        videoRef.value.pause()
        
    }
}
const onSliderChange = (process)=>{
    let pos = videoRef.value.duration * (process / 100)
    videoRef.value.currentTime = pos
    if(isPlay.value) videoRef.value.play()
}
const onLoadeddata=(evt)=>{
    videoRef.value.currentTime = 0.01
    isError.value = ""
    isLoad.value = true
}

const onProcess = ()=>{
    if(videoRef.value == null){
        if(timer) clearInterval(timer)
        return
    }
    var percent = videoRef.value.currentTime / videoRef.value.duration;
    videoProcess.value = Number((percent * 100).toFixed(2))
}

let rect = ref({width:0,height:0})
const getWidowRect = ()=>{
    rect.value.height = window.innerHeight
    rect.value.width = window.innerWidth

    setVideoLayout()
}

const setVideoLayout = ()=>{
    if(_props.width==undefined){
        width.value = rect.value.width
       
    }else{
        width.value = _props.width
    }
    if(_props.height==undefined){
        height.value = 300
    }else{
        height.value = _props.height
    }
}

onMounted(()=>{
    getWidowRect()
})
function fullScreen(ele) {
    if (ele.requestFullscreen) {
        ele.requestFullscreen();
        return true
    } else if (ele.mozRequestFullScreen) {
        ele.mozRequestFullScreen();
        return true
    } else if (ele.webkitRequestFullscreen) {
        ele.webkitRequestFullscreen();
        return true
    } else if (ele.msRequestFullscreen) {
        ele.msRequestFullscreen();
        return true
    }
    return false
}
function exitFullscreen() {
    if(document.exitFullScreen) {
        document.exitFullScreen();
        return false
    } else if(document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
        return false
    } else if(document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
        return false
    } else if(element.msExitFullscreen) {
        element.msExitFullscreen();
        return false
    }
    return true
}
</script>


<style lang="scss" scoped>
.video-container{
    position: relative;
    width: 100%;
    background-color: #000;
    // height: 60px;
    .container-rotate{
        transform: rotate(90deg) !important;
    }
    .pos{
        position: absolute;
        bottom: 0;
        left: 0;
    }
    .not-full{
        video{
            width: 100%;
            height: 100%;
        }
        
    }
    .not-play{
        .video-mark{
            background-color: rgba(0,0,0,0.6);
            z-index: 2;
        }
    }
    .video-content{
        width: 100%;
        height: 100%;
        .video-mark{
            bottom: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        video{
            width: 100%;
        }
    }
    .tools{
        width: 100%;
        height: 50px;
        padding: 10px 20px;
        background-color: rgba(255,255,255,.3);
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 25px;
        color: #fff;
        z-index: 4;
        .tools-process{
            flex: 1;
            padding: 0 15px;
        }
    }
    .err-content{
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        background-color: #000;
        color: #fff;
        .van-icon-clear{
            font-size: 30px;
            color: red;
        }
    }
    .arrow-back{
        position: absolute;
        left: 20px;
        color: #fff;
        font-size: 30px;
        z-index: 3;
    }
    .play-video{
        position: absolute;
        left: 50%;
        transform: translate(-50%,50%);
        font-size: 80px;
        color: #fff;
        z-index: 3;
    }
}
</style>
