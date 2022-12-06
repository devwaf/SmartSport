<template>
    <div class="mainCon">
        <div class="recode-Container">
            <div class="title" @click="HistoryRecode">
                <svg-icon icon-name="timing" />
                <span>历史记录</span>
                <svg style="width:20px;height:20px" t="1644569925941" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6628" width="128" height="128"><path d="M761.055557 532.128047c0.512619-0.992555 1.343475-1.823411 1.792447-2.848649 8.800538-18.304636 5.919204-40.703346-9.664077-55.424808L399.935923 139.743798c-19.264507-18.208305-49.631179-17.344765-67.872168 1.888778-18.208305 19.264507-17.375729 49.631179 1.888778 67.872168l316.960409 299.839269L335.199677 813.631716c-19.071845 18.399247-19.648112 48.767639-1.247144 67.872168 9.407768 9.791372 21.984142 14.688778 34.560516 14.688778 12.000108 0 24.000215-4.479398 33.311652-13.439914l350.048434-337.375729c0.672598-0.672598 0.927187-1.599785 1.599785-2.303346 0.512619-0.479935 1.056202-0.832576 1.567101-1.343475C757.759656 538.879828 759.199462 535.391265 761.055557 532.128047z" p-id="6629"></path></svg>
            </div>
            <div class="contentBig">
                <!-- <div class="content"  @click="TestDetial">
                    <video style="width:90px;height:90px" src="movie.ogg" controls=""></video>
                    <span class="text">视频3.MP4</span>
                </div>
                <div class="content">
                    <video style="width:90px;height:90px" src="movie.ogg" controls=""></video>
                    <span class="text">视频4.MP4</span>
                </div>
                <div class="content">
                    <video style="width:90px;height:90px" src="movie.ogg" controls=""></video>
                    <span class="text">视频5.MP4</span>
                </div> -->
                <div class="content"  @click="TestDetial(hisItem)" v-for="(hisItem,hisIndex) in historyVideoList" :key="hisIndex">
                    <!-- <video style="width:90px;height:90px" :src="hisItem.fileStr" controls=""></video> -->
                    <van-image width="90" height="90" :src="hisItem.videoImage" />
                    <span class="text">{{hisItem.videoName}}</span>
                    <SvgIcon class="close-icon" iconName="deleteHeader" @click.stop="onCloseSport(hisItem)" />
                </div>
            </div>
            <div class="title" @click="MotionData">
                <svg-icon icon-name="sport-data" />
                <span>运动数据</span>
                <svg style="width:20px;height:20px" t="1644569925941" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6628" width="128" height="128"><path d="M761.055557 532.128047c0.512619-0.992555 1.343475-1.823411 1.792447-2.848649 8.800538-18.304636 5.919204-40.703346-9.664077-55.424808L399.935923 139.743798c-19.264507-18.208305-49.631179-17.344765-67.872168 1.888778-18.208305 19.264507-17.375729 49.631179 1.888778 67.872168l316.960409 299.839269L335.199677 813.631716c-19.071845 18.399247-19.648112 48.767639-1.247144 67.872168 9.407768 9.791372 21.984142 14.688778 34.560516 14.688778 12.000108 0 24.000215-4.479398 33.311652-13.439914l350.048434-337.375729c0.672598-0.672598 0.927187-1.599785 1.599785-2.303346 0.512619-0.479935 1.056202-0.832576 1.567101-1.343475C757.759656 538.879828 759.199462 535.391265 761.055557 532.128047z" p-id="6629"></path></svg>
            </div>
            <div class="title">
                <svg-icon icon-name="testing" />
                <span>正在检测</span>
            </div>
            <div class="contentBig">
                <div class="content" :key="index" v-for="(item,index) in inspectVideo"  @click="TestDetial(item)">
                    <van-image width="90" height="90" :src="item.videoImage" />
                    <span class="text">{{item.videoName}}</span>
                    <SvgIcon class="close-icon" iconName="deleteHeader" @click.stop="onCloseInspect(item)" />
                    <span class="inspect-status"> {{inspectType[item.isInspected]}} </span>
                </div>
            </div>
        </div>
        <TabBar activeBar="Recode" @goPage="goPage" />
    </div>
</template>

<script setup>
import TabBar from '@/components/tabBar/tabBar.vue'
import {useStore} from 'vuex'
import {useRouter} from 'vue-router'
import { onMounted,ref } from '@vue/runtime-core'
import {Dialog,Notify} from 'vant'

const store = useStore()
const router = useRouter()
let historyVideoList = ref([])
function goPage(routeName){
    console.log(`routeName`, routeName);
}
function HistoryRecode(){
    router.push({name:'HistoryRecode'})
}
function MotionData() {
    router.push({name:'MotionData',params:{sportName:''}})
}
function TestDetial(hisItem) {
    if(hisItem.isInspected){
        getInsepectVideoById(hisItem.id)
        return
    }
    // router.push({name:'TestDetial',params:{hisContent: JSON.stringify(hisItem)}})
    router.push({name:'TestDetial',params:{hisContent: JSON.stringify(hisItem)}})
}

function getInsepectVideoById(id){
    store.dispatch({
        type:"SportHistory/getInsepectVideoById",
        data:{
            id
        }
    }).then(res=>{
        console.log(res)
        if(res.result.isInspected){
            router.push({name:'TestDetial',params:{hisContent: JSON.stringify(res.result)}})
        }else{
            Notify({
                type:"warning",
                message:"未检测完成"
            })
        }
        
    })
    
}

let inspectVideo = ref([]),inspectType={0:"未检测",1:"已检测",2:"正在检测"}
function getInspectVideo(){
    store.dispatch({
        type:"SportHistory/getInspectVideo"
    }).then(res=>{
        inspectVideo.value = res.result
    })
}

function onCloseInspect(item){
    Dialog.confirm({
        title:`是否删除`,
        message:`该文件将永久删除：${item.videoName},是否继续`
    }).then(()=>{
        store.dispatch({
            type:"SportHistory/deleteInsepectVideo",
            data:{
                fileId:item.fileId
            }
        }).then(()=>{
            getInspectVideo()
        })
    })
}

// 删除历史运动视频
const onCloseSport = (item)=>{
    Dialog.confirm({
        title:`是否删除`,
        message:`该文件将永久删除：${item.videoName},是否继续`
    }).then(()=>{
        store.dispatch({
            type:"SportHistory/deleteSportHistory",
            data:{
                id:item.id
            }
        }).then(()=>{
            getSportVideos()
        })
    })
    
}

const getSportVideos = ()=>{
    store.dispatch({
        type:'SportHistory/getSportHistoryVideo',
        data:{
            IsOrderByDescending:true
        }
    }).then((res) => {
        // console.log(res.result,"开始代理费");
        if(res.result.length>3){
            historyVideoList.value = res.result.slice(0,3)
        }else{
            historyVideoList.value = res.result
        }
    }).catch((err) => {
        
    });
} 

onMounted(() => {
    getSportVideos()
    getInspectVideo()
})
// import router from '../../../route/index'
// export default {
//     components:{
//         TabBar
//     },
//     methods:{
//         goPage(routeName){
//             console.log(`routeName`, routeName);
//         },
//         HistoryRecode(){
//             console.log(12312)
//             router.push({name:'HistoryRecode'})
//         },
//         MotionData() {
//             router.push({name:'MotionData'})
//         },
//         TestDetial() {
//             router.push({name:'TestDetial'})
//         }
//     }
// }
</script>
<style lang="scss" scoped>
.mainCon{
    height: 100%;
    display: flex;
    flex-direction: column;
    .recode-Container{
        flex: 1;
        .title{
            padding:15px 20px;
            font-size: 16px;
            font-weight: bold;
            display: flex;
            align-items: center;
            .svg-icon{
                width: 15px;
                height: 15px;
                margin-right: 2px;
            }
        }
        .contentBig{
            display: flex;
            margin: 0 20px;
            .content{
                position: relative;
                display: flex;
                font-size: 14px;
                flex-direction: column;
                margin-right: 32.5px;
                .text{
                    text-align: center;
                    padding-top: 8px;
                    overflow: hidden;
                    width: 90px;
                    text-overflow: ellipsis;
                }
                .close-icon{
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 20px;
                    height: 20px;
                }
                // 正在检测的状态
                .inspect-status{
                    position: absolute;
                    bottom: 24px;
                    right: 0px;
                    padding: 0 5px;
                    font-size: 14px;
                    color: #5a1ef1;
                    background-color: rgba($color: #ffffff, $alpha: .4);
                }
            }
        }
    }
}
</style>