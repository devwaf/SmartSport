<template>
  <div class="btn" :class="type+'--btn ' + size+'--btn' " @click="onBtnClick">
    <slot>
        <SvgIcon :iconName="typeIcons[type]" />
        <span> {{typeString[type]}} </span>
    </slot>
  </div>
</template>


<script setup>
import { ref } from "vue";

const _porps = defineProps({
  type: {
    type: String,
    default: "openCamera",
  },
  size:{
    type:String,
    default:"small"
  }
});

let typeString = {
    openCamera:"开启摄像头",
    closeCamera:"关闭摄像头",
    start:"开始检测",
    stop:"停止检测",
    changeCamera:"切换摄像头"
}

let typeIcons = {
    openCamera:"openCamera",
    closeCamera:"closeCamera",
    start:"startTest",
    stop:"stopTest",
    changeCamera:"changeCamera"
}
const _emits = defineEmits(["click"])
let notifyMap={
  openCamera:"开启摄像头",
  closeCamera:"关闭摄像头",
  start:"开始检测",
  stop:"停止检测",
  changeCamera:"切换摄像头"
}
const onBtnClick = ()=>{
  _emits("click")
  //Notify({type:"primary",message:notifyMap[_porps.type],position:"bottom"})
}

</script>


<style lang="scss">
.btn{
    display: flex;
    align-items: center;
    font-size: 17px;
    padding: 15px 20px;
    color: #FFFFFF;
    background-color: #36C2A4;
    border-radius: 10px;
    user-select: none;
    .svg-icon{
        width: 30px;
        height: 30px;
        margin-right: 5px;
    }
    &.big--btn{
        font-size: 34px;
        padding: 30px 40px;
        .svg-icon{
            width: 40px;
            height: 40px;
        }
    }
    &.mini--btn{
        font-size: 12px;
        padding: 8px 12px;
        .svg-icon{
            width: 20px;
            height: 20px;
        }
    }
    &.closeCamera--btn{background-color: #DB7FC1;}
    &.start--btn{background-color: #53B1D6;}
    &.stop--btn{background-color: #9B7EE5;}
    &.changeCamera--btn{background-color: #F0A081;}
    &.closeCamera--btn:focus{background-color: #f2a2db;}
    &.start--btn:focus{background-color: #72caed;}
    &.stop--btn:focus{background-color: #ac93ec;}
    &.changeCamera--btn:focus{background-color: #eea98e;}
}
</style>