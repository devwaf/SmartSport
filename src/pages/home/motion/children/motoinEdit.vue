<template>
    <div class="bigBox">
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">训练项目编辑</div>
            <div class="placeholders" @click="btnOk">确定</div>
        </div>
        <div class="infoBox">
            <div class="introductionBox">
                <van-field v-model="sportName" placeholder="请输入运动名称" label="运动名称" />
                <van-field name="rate" label="难度星数">
                    <template #input>
                        <van-rate v-model="rate" />
                    </template>
                </van-field>
                <van-field name="stepper" label="耗时">
                    <template #input>
                        <span style="margin-left:12px">分钟</span>
                        <van-stepper v-model="timeVal" />
                    </template>
                </van-field>
                <div class="imgBox">
                    <span class="imgTitle">背景图片</span>
                    <van-uploader v-model="imgList" multiple :after-read="afterReadImg" :max-count="1"/>
                </div>
            </div>
            <div class="videoBox">
                <span class="videoTitle">参考视频</span>
                <van-uploader v-model="videoList" accept="video/*" :after-read="afterRead" :max-count="1">
                    <template #preview-cover="file">
                        <!-- <CustomVideo :src="file.url" /> -->
                        <video :src="file.url" style="width:100%;height:100%;background-color: #000;" @loadeddata="loadVideoData" />
                        <!-- <div class="preview-cover van-ellipsis">{{row}}</div> -->
                    </template>
                </van-uploader>
                <!-- <van-uploader v-model="videoList" accept="video/*">
                    <van-button icon="plus" size="small" round type="primary">上传视频</van-button>
                </van-uploader> -->
            </div>
            <van-cell-group inset class="inputBox">
                <van-field
                    v-model="message1"
                    rows="3"
                    autosize
                    label="训练目标"
                    type="textarea"
                    placeholder="请输入留言"
                />
                <van-field
                    v-model="message2"
                    rows="3"
                    autosize
                    label="训练内容"
                    type="textarea"
                    placeholder="请输入留言"
                />
                <van-field
                    v-model="message3"
                    rows="3"
                    autosize
                    label="训练规则"
                    type="textarea"
                    placeholder="请输入留言"
                />
            </van-cell-group>
        </div>
    </div>
</template>
<script setup>
import { ref } from "@vue/reactivity";
import { onMounted } from "@vue/runtime-core";
import {useStore} from 'vuex'
import {useRoute} from 'vue-router'
import router from "../../../../route";
import CustomVideo from '../../../../components/customVideo/CustomVideo.vue'
const store = useStore()
const route = useRoute()
let message1 = ref('')
let message2 = ref('')
let message3 = ref('')
let imgList = ref([
    {
        url:''
    }
])
let videoList = ref([{url:''}])
let sportName = ref('')
let rate = ref(4)
let timeVal = ref(1);
function afterRead (files) {
    // 此时可以自行将文件上传至服务器
    // console.log(files,"的手机开发");
    let fileVal = new FormData();
    fileVal.append('file',files.file);
    fileVal.append('sportType',route.params.sportId)
    fileVal.append('module','示例视频')
    store.dispatch({
        type:'SportHistory/fileUpload',
        data:fileVal
    }).then((res) => {
        // console.log(res,"阿克苏");
        videoList.value[0].url = res.result.path;
    }).catch((err) => {});
}
function afterReadImg(files) {
    let fileVal = new FormData();
    fileVal.append('file',files.file);
    fileVal.append('sportType',route.params.sportId)
    store.dispatch({
        type:'SportHistory/fileUpload',
        data:fileVal
    }).then((res) => {
        // console.log(res,"阿克苏");
        imgList.value[0].url = res.result.path;
    }).catch((err) => {});
}

function backPage(){
    history.back();
}
function btnOk(){
    store.dispatch({
        type:'SportHistory/updateSportTrainingIntroduce',
        data:{
            id: route.params.sportId,
            sportTypeName: sportName.value,
            level: rate.value,
            estimatedTime: timeVal.value,
            trainingObjectives: message1.value,
            trainingContent: message2.value,
            trainingRules: message3.value,
            videoStr: videoList.value[0].url,
            image: imgList.value[0].url,
        }
    }).then((res) => {
        router.go(-1)
    }).catch((err) => {
        
    });
}
// 视频加载完毕
function loadVideoData(evt){
    let video = evt.target
    video.currentTime = 0.01
}
onMounted(() => {
    store.dispatch({
        type:'SportHistory/getSportDetail',
        data:{
            id:localStorage.getItem('sportId')
        }
    }).then((res) => {
        // console.log(res,"几点显示",res.result,"11111");
        let editData = res.result;
        sportName.value = editData.sportTypeName;
        rate.value = editData.level;
        timeVal.value = editData.goalCount;
        videoList.value[0].url = editData.videoStr;
        imgList.value[0].url = editData.image;
        message1.value = editData.trainingIntroduces[0].contentmain;
        message2.value = editData.trainingIntroduces[1].contentmain;
        message3.value = editData.trainingIntroduces[2].contentmain;
    }).catch((err) => {});

    // let editData = JSON.parse(route.params.infoVal);
    // imgList.value[0].url = route.params.videoVal ;
    // message1.value = editData[0].contentmain;
    // message2.value = editData[1].contentmain;
    // message3.value = editData[2].contentmain;
    // console.log(route.params.infoVal,"加速度快",editData,imgList.value);

})
</script>
<style lang="scss" scoped>
.bigBox{
    background: #f5f5f5;
    height: 100vh;
    .headerStyle{
        height: 44px;
        background:#8B64F1;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-left: 18px;
        .title{
            color: #ffffff;
            font-size: 18px;
        }
        .placeholders{
            width: 40px;
            color: #ffffff;
            margin-right: 18px;
        }
    }
    .infoBox{
        height: calc(100vh - 50px);
        overflow: auto;
        /deep/ .van-field .van-field__label{
                font-weight: bold;
            }
        .introductionBox{
            background: #ffffff;
            margin: 10px 18px;
            // padding:10px 18px 0;
            border-radius: 5px;
            .imgBox{
                display: flex;
                align-items: center;
                margin: 10px 18px;
                // padding:10px 16px;
                border-radius: 5px;
                font-size: 14px;
                color: #646566;
                .imgTitle{
                    margin-right:12px;
                    font-weight: bold;
                }
            }
        }
        .videoBox{
            display: flex;
            align-items: center;
            background: #ffffff;
            margin: 10px 18px;
            padding:10px 16px;
            border-radius: 5px;
            font-size: 14px;
            color: #646566;
            .videoTitle{
                margin-right:12px;
                font-weight: bold;
            }
        }
        .inputBox{
            border-top: 1px solid #f5f5f5;
            border-bottom: 1px solid #f5f5f5;
        }
    }
}
/deep/.van-field__control:read-only {
    display: flex;
    flex-direction: row-reverse;
}
</style>