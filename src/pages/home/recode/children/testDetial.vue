<template>
    <div>
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">检测详情</div>
            <div class="placeholder"></div>
        </div>
        <CustomVideo :src="videoUrl" :height="208" />
        <!-- <video style="width:100%;height:208px" :src="videoUrl" controls=""></video> -->
        <div class="progressBox" v-if="isShowBtn">
            <van-circle
                class="circleBox"
                v-model:current-rate="currentRate"
                :rate="100"
                :stroke-width="50"
                size="120px"
                color="#8B64F1"
            />
            <div class="desInfo" v-html="text"></div>
        </div>
        <div class="progressBox" v-else>
            <van-circle
                class="circleBox"
                v-model:current-rate="currentRate"
                :rate="100"
                :stroke-width="50"
                size="120px"
                color="#8B64F1"
                text="检测中..."
            />
        </div>
        <!-- :rate="80"
        :speed="90" -->
        <div class="desBox">
            <div class="textBox">
                <svg t="1644894943894" style="width:12px;height:12px;margin-right: 9px;" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6667" width="128" height="128"><path d="M873.831513 306.336557a52.343377 52.343377 0 0 0-73.10662-14.817658l-117.596638 77.792704-128.709881-171.607001a4.167466 4.167466 0 0 0-2.130039-2.130039 26.134644 26.134644 0 0 0-6.353071-6.890211 50.009596 50.009596 0 0 0-9.538867-6.353071 4.037812 4.037812 0 0 0-2.648656-1.055758 31.969097 31.969097 0 0 0-10.057486-3.185796 7.408829 7.408829 0 0 0-3.185796-1.055758 45.138291 45.138291 0 0 0-8.464587-0.53714 49.379845 49.379845 0 0 0-19.596353 3.704414l-264.865636 105.927732a52.973127 52.973127 0 0 0-30.709596 32.302495l-52.973128 158.90086a53.547312 53.547312 0 0 0 33.339731 67.272167 66.216409 66.216409 0 0 0 16.947696 2.648656 52.769384 52.769384 0 0 0 50.324471-36.025431l45.027158-135.600092 154.659305-61.974855-36.025431 214.522643L149.248038 942.921665a53.121304 53.121304 0 0 0 16.947697 73.088098 53.288002 53.288002 0 0 0 73.088098-16.947696l242.639149-388.241161 197.037807 65.679269-151.473509 150.95489a53.17687 53.17687 0 0 0 75.199614 75.218137L814.542359 690.817737a53.71401 53.71401 0 0 0 13.7619-49.787331 52.269289 52.269289 0 0 0-34.432533-38.136947l-274.904599-91.628693 24.893665-150.95489 84.757004 112.817943a52.621208 52.621208 0 0 0 71.513722 12.187524l158.900859-105.927733a52.435987 52.435987 0 0 0 14.799136-73.051053z" fill="#686868" p-id="6668"></path><path d="M494.462425 70.569096A70.569096 70.569096 0 1 0 565.031521 0a70.569096 70.569096 0 0 0-70.569096 70.569096z" fill="#686868" p-id="6669"></path></svg>
                您本次检测的项目是：{{sportTypeName}}
            </div>
            <div class="textBox">
                <svg t="1644894987622" style="width:12px;height:12px;margin-right: 9px;" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6859" width="128" height="128"><path d="M971.026451 0.126848v85.960525h-143.338013v254.456685l-241.010819 159.320836 241.010819 159.320836v278.600049h143.338013v86.087373H52.859798v-86.087373h143.338013v-278.600049l241.010818-159.320836-241.010818-159.320836V86.087373H52.859798V0zM511.921983 554.028904l-229.636799 151.752251v232.342885h459.31588v-232.342885L511.964265 554.028904z m143.760839 206.635065l0.211413 86.087373-287.521678 0.718804-0.211413-86.087373zM741.643347 86.383351H282.242901v208.157239l229.636799 151.75225 229.636799-151.75225v-208.453217z" fill="#686868" p-id="6860"></path></svg>
                视频时长：{{duration}}
            </div>
            <div class="textBox">
                <svg t="1644895036214" style="width:12px;height:12px;margin-right: 9px;" class="icon" viewBox="0 0 1218 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7050" width="128" height="128"><path d="M608.513367 291.187937a109.384331 109.384331 0 0 1 109.233247 109.333969v509.553709a109.283608 109.283608 0 1 1-218.516855 0V400.572267a109.434692 109.434692 0 0 1 109.283608-109.38433z m-499.280043 291.288659a109.233247 109.233247 0 0 1 109.33397 109.182886v218.416133a109.283608 109.283608 0 1 1-218.516856 0v-218.315411a109.182886 109.182886 0 0 1 109.384331-109.283608zM1107.692688 0a109.384331 109.384331 0 0 1 109.333969 109.233247v800.741646a109.233247 109.233247 0 1 1-218.416133 0v-800.741646A109.132525 109.132525 0 0 1 1107.692688 0z m0 0" fill="#686868" p-id="7051"></path></svg>
                完成的有效动作次数：{{effectiveNum}}次
            </div>
        </div>
        <div class="btnBox" v-show="isShowBtn">
            <div class="btnLeft" @click="inspectVideo">重新检测</div>
            <div class="btnRight" @click="saveData">保存数据</div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute,useRouter} from 'vue-router'
import {useStore} from 'vuex'
import CustomVideo from "@/components/customVideo/CustomVideo.vue";
import { Dialog } from 'vant';

const store = useStore()
const router = useRouter()
const route = useRoute()
const currentRate = ref(0);
let videoUrl = ref('');
let sportTypeName = ref('')
let effectiveNum = ref('')
let duration = ref('')
let routeVal = ref({})
let saveFileId = ref('')
let isShowBtn = ref(false)
const text = computed(() => 
    {
        return `<div style="color:#8B64F1;font-size:25px">${currentRate.value.toFixed(0)}%</div><div style="font-size:13px;margin-top:3px">已完成检测</div>`
    }
);
function backPage() {
    if(saveFileId.value){
        Dialog.confirm({
            title:"是否保存",
            message:"是否保存检测视频,取消后该检测成功的视频将删除",
            confirmButtonText:"是",
            cancelButtonText:"否"
        }).then(()=>{
            saveData()
        }).catch(()=>{
            store.dispatch({
                type:"SportHistory/deleteInsepectVideo",
                data:{
                    fileId:routeVal.value.id,
                }
            })
        }).finally(()=>history.back())
        return 
    }
    history.back()
    // this.$router.go(-1);
}
//视频检测
function inspectVideo(){
    isShowBtn.value = false
    store.dispatch({
        type:'SportHistory/inspectVideo',
        data:{
            fileId:routeVal.value.id,
            sportTypeId:routeVal.value.sportType
        }
    }).then((res) => {
        isShowBtn.value = true
        saveFileId.value = res.result.inspectedPath
        effectiveNum.value = res.result.score;
        // sportTypeName.value = route.params.sportTypeName
        // duration.value = routeVal.value.timeLength
    }).catch((err) => {
        
    });
}
//保存数据
function saveData(){
    store.dispatch({
        type:'SportHistory/saveToHistory',
        data:{
            fileId:routeVal.value.fileId,
        }
    }).then((res) => {
        
    }).catch((err) => {
        
    });
}
onMounted(() => {
    // console.log(route.params.hisContent);
    // let paramsVal = JSON.parse(route.params.hisContent);
    // videoUrl.value = paramsVal.fileStr;
    routeVal.value = JSON.parse(route.params.hisContent);
    videoUrl.value = routeVal.value.path;
    let pageFrom = route.params.routeFrom
    if(pageFrom == 'upLoadPage'){
        if(!routeVal.value.isInspected){
            inspectVideo()
        }
    }else{
        // if(videoUrl.value.isInspected){
        //     if(videoUrl.value.isInspected == 1){
        //         store.dispatch({
        //             type:'SportHistory/getSportHistoryById',
        //             data:{
        //                 id:routeVal.value.id
        //             }
        //         }).then((res) => {
        //             // routeVal.value.fileId = res.result.fileId
        //             routeVal.value.sportType = res.result.sportType
        //             videoUrl.value = res.result.fileStr;
        //             sportTypeName.value = res.result.sportTypeName
        //             effectiveNum.value = res.result.effectiveNum
        //             duration.value = res.result.duration
        //         }).catch((err) => {
                    
        //         });
        //     }
        //     return
        // }
        let type = routeVal.value.isInspected ? "SportHistory/getInsepectVideoById" : "SportHistory/getSportHistoryById"
        store.dispatch({
            type,
            data:{
                id:routeVal.value.id
            }
        }).then((res) => {
            // routeVal.value.fileId = res.result.fileId
            routeVal.value.sportType = res.result.sportType
            videoUrl.value = res.result.fileStr;
            sportTypeName.value = res.result.sportTypeName
            effectiveNum.value = res.result.effectiveNum
            duration.value = res.result.duration
            if(routeVal.value.isInspected){
                saveFileId.value = res.result.fileStr
                isShowBtn.value = true
            }
            
        }).catch((err) => {
            
        });
    }
})
</script>
<style lang="scss" scoped>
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
    .placeholder{
        width: 40px;
    }
}
.progressBox{
    text-align: center;
    padding-top: 40px;
    padding-bottom: 30px;
    position: relative;
    .desInfo{
        width: 100%;
        position: absolute;
        top: 75px;
        margin: auto;
    }
    /deep/.van-circle__text{
        font-size: 18px;
    }
}
.desBox{
    display: flex;
    flex-direction: column;
    margin-left: 80px;
    font-size: 15px;
    line-height: 30px;
    color: #292929;
}
.btnBox{
    display: flex;
    width: 100%;
    font-size: 15px;
    height: 50px;
    position: absolute;
    bottom: 0;
    .btnLeft{
        width: 50%;
        line-height: 50px;
        text-align: center;
        border-top: 0.5px solid #DBDBDB;
    }
    .btnRight{
        width: 50%;
        background: #8B64F1;
        color: #ffffff;
        line-height: 50px;
        text-align: center;
    }
    
}
</style>