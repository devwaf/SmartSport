<template>
    <div class="bigBox">
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">训练项目编辑</div>
            <div class="placeholders" @click="btnOk">确定</div>
        </div>
        <div class="videoBox">
            <span>参考视频：</span>
            <van-uploader v-model="fileList" accept="video/*" :after-read="afterRead" />
        </div>
        <van-cell-group inset class="inputBox">
            <van-field
                v-model="message1"
                rows="4"
                autosize
                label="训练目标"
                type="textarea"
                placeholder="请输入留言"
            />
            <van-field
                v-model="message2"
                rows="4"
                autosize
                label="训练内容"
                type="textarea"
                placeholder="请输入留言"
            />
            <van-field
                v-model="message3"
                rows="4"
                autosize
                label="训练规则"
                type="textarea"
                placeholder="请输入留言"
            />
        </van-cell-group>
    </div>
</template>
<script setup>
import { ref } from "@vue/reactivity";
import { onMounted } from "@vue/runtime-core";
import {useStore} from 'vuex'
import {useRoute} from 'vue-router'
import router from "../../../../route";
const store = useStore()
const route = useRoute()
let message1 = ref('')
let message2 = ref('')
let message3 = ref('')
let fileList = ref([
    {
        url:''
    }
])
function afterRead (file) {
    // 此时可以自行将文件上传至服务器
    console.log(file,"的手机开发");
}

function backPage(){
    history.back();
}
function btnOk(){
    store.dispatch({
        type:'SportHistory/updateSportTrainingIntroduce',
        data:{
            id: route.params.sportId,
            trainingObjectives: message1.value,
            trainingContent: message2.value,
            trainingRules: message3.value,
            videoStr: fileList.value[0]
        }
    }).then((res) => {
        router.go(-1)
    }).catch((err) => {
        
    });
}
onMounted(() => {
    let editData = JSON.parse(route.params.infoVal);
    fileList.value[0].url = route.params.videoVal ;
    message1.value = editData[0].contentmain;
    message2.value = editData[1].contentmain;
    message3.value = editData[2].contentmain;
    // console.log(route.params.infoVal,"加速度快",editData,fileList.value);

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
    .videoBox{
        background: #ffffff;
        margin: 10px 18px;
        padding:10px 16px;
        border-radius: 5px;
        font-size: 14px;
        color: #646566;
    }
    .inputBox{
        border-top: 1px solid #f5f5f5;
        border-bottom: 1px solid #f5f5f5;
    }
}
</style>