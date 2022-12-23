<template>
    <div class="recode-container">
        <div class="recode-tab-box">
            <div class="tab-item" @click.stop="onTabClick(tab)" :class="{active:tab.value==activeTab}" :key="tab.value" v-for="tab in tabs"> {{tab.label}} </div>
        </div>
        <div class="recode-content">
            <transition class="out-in">
                <template v-if="activeTab=='history'">
                    <HistoryRecode />
                </template>
                <template v-else-if="activeTab=='sport'">
                    <MotionData />
                </template>
                <template v-else-if="activeTab=='checking'">
                    <div class="video-group-content">
                        <Empty v-if="inspectVideo.length == 0"/>
                        <div class="content"  @click="TestDetial(hisItem)" v-for="(hisItem,hisIndex) in inspectVideo" :key="hisIndex">
                            <van-image width="90" height="90" :src="item.videoImage" />
                            <span class="text">{{item.videoName}}</span>
                            <SvgIcon class="close-icon" iconName="deleteHeader" @click.stop="onCloseInspect(item)" />
                            <span class="inspect-status"> {{inspectType[item.isInspected]}} </span>
                        </div>
                    </div>
                </template>
            </transition>
        </div>
        <TabBar activeBar="Recode" @goPage="goPage" />
    </div>
</template>

<script setup>
import { ref } from "@vue/reactivity"
import HistoryRecode from './children/historyRecode.vue'
import MotionData from './children/motionData.vue'
import {useStore} from 'vuex'
import {useRouter} from 'vue-router'
import {Dialog,Notify} from 'vant'
import { onMounted } from "@vue/runtime-core"
import TabBar from '@/components/tabBar/tabBar.vue'
const store = useStore()
const router = useRouter()
const tabs = [
    {label:"历史数据",value:"history"},
    {label:"正在检测",value:"checking"},
    {label:"运动数据",value:"sport"},
]
let activeTab = ref("history")
// tab点击事件
const onTabClick=(tab)=>{
    if(activeTab.value === tab.value) return
    activeTab.value = tab.value
    if(activeTab.value=="checking")getInspectVideo()
}

let inspectVideo = ref([]),inspectType={0:"未检测",1:"已检测",2:"正在检测"}
function getInspectVideo(){
    store.dispatch({
        type:"SportHistory/getInspectVideo"
    }).then(res=>{
        inspectVideo.value = res.result
    })
}
// onMounted(()=>{
//     getInspectVideo()
// })

// 跳转检测详情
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

//删除视频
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

</script>

<style lang="scss" scoped>
.recode-container{
    height: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    .recode-tab-box{
        display: flex;
        justify-content: space-around;
        padding: 10px 15px;
        .tab-item{
            padding: 0 10px;
            font-weight: bold;
            color: #b8b8b8;
            &.active{
                text-align: center;
                color: #8b64f1;
                &::after{
                    background-color: #8b64f1;
                }
            }
            &::after{
                content: "";
                display: block;
                margin: 5px auto;
                width: 60%;
                height: 4px;
                border-radius: 4px;
                background-color: transparent;
            }
        }
    }
    .recode-content{
        flex: 1;
        overflow: auto;
        .video-group-content{
            height: 100%;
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