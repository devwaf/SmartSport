<template>
    <div class="video-slider-container">
        <div class="process-content" id="process-content-id" @touchend="onClickProcessAfter" @touchstart="onClickProcessBefore">
            <div class="slider-process-mark" :style="{width:modelValue+'%'}"></div>
        </div>
        <div class="slider-button" :class="{'is-active':isActive}" :style="{left:modelValue+'%'}" @touchstart="onTouchstart"></div>
    </div>
</template>


<script setup>
import { onMounted,ref } from "vue"

const _props = defineProps({
    isFull:{
        type:Boolean,
        default:false
    },
    modelValue:{
        type:Number,
        default:0
    }
})
const onEventInit = ()=>{
    window.addEventListener("touchmove",onTouchmove,false)
    window.addEventListener("touchend",onTouchend,false)
}
let sliderRect = null
onMounted(()=>{
    onEventInit()
    console.log(_props)
})

let layout = {x:0,y:0},isActive = ref(false)
const onTouchstart = (evt)=>{
    let t = evt.touches[0]
    layout={
        x:t.pageX,
        y:t.pageY
    }
    isActive.value = true
    sliderRect = document.getElementById("process-content-id").getBoundingClientRect()
    _emit("changeBefore")
}


const _emit = defineEmits(["changeBefore","change"])

let disparity = 0
const onTouchmove = (evt)=>{
    if(!isActive.value)return
    let t = evt.touches[0]
    computedDisparity(t)
    setProcessValue(computedProcess(),false)
    layout={
        x:t.pageX,
        y:t.pageY
    }
}
const computedDisparity = (t)=>{
    if(_props.isFull){
        disparity = t.pageY - layout.y
    }else{
        disparity = t.pageX - layout.x
    }
}
const computedProcess = ()=>{
    let process = _props.isFull ? disparity / sliderRect.height : disparity / sliderRect.width
    process = Number((process * 100).toFixed(2))
    return process
}
const onTouchend = (evt)=>{
   if(!isActive.value)return
   isActive.value = false
   let t = evt.changedTouches[0]
    computedDisparity(t)
    setProcessValue(computedProcess(),true)
}
const setProcessValue = (dProcess,bool=false)=>{
    let process =_props.modelValue + dProcess 
    // console.log(process)
    if(process <0)process=0
    if(process>100) process=10
    if(bool)_emit("change",process)
    _emit("update:modelValue",process)
}

const onClickProcessBefore = ()=>{
    sliderRect = document.getElementById("process-content-id").getBoundingClientRect()
    _emit("changeBefore")
}
const onClickProcessAfter =(evt)=>{
    let t = evt.changedTouches[0]
    layout={
        x:sliderRect.left,
        y:sliderRect.top
    }
    computedDisparity(t)
    let process = computedProcess()
    if(process <0)process=0
    if(process>100) process=10
    _emit("change",process)
    _emit("update:modelValue",process)
}

</script>


<style lang="scss" scoped>
.video-slider-container{
    position: relative;
    width: 100%;
    height: 100%;
    .process-content{
        position: relative;
        height: 3px;
        width: 100%;
        background-color: #ededed;
        .slider-process-mark{
            background-color: #8b71cc;
            height: 100%;
            width: 0;
        }
    }
    .slider-button{
        position: absolute;
        top: 1.5px;
        left: 50%;
        width: 20px;
        height: 20px;
        background-color: #fff;
        border-radius: 50%;
        transform: translate(-50%,-50%);
        &.is-active{
            background-color: #cec0f1;
        }
    }
}

</style>