<template>
    <div>
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">历史记录</div>
            <div class="placeholder"></div>
        </div>
        <!-- <div class="selectBox">
            <select class="selectType">
                <option value ="全部">全部</option>
                <option value ="俯卧撑">俯卧撑</option>
                <option value="运球">运球</option>
                <option value="高抬腿">高抬腿</option>
            </select>
        </div> -->
        <div class="search">
            <van-dropdown-menu active-color="#1989fa" >
                <van-dropdown-item
                v-model="state.value1"
                :options="state.option1"
                placeholder="1"
                @change="changeVal(value)"
                />
            </van-dropdown-menu>
        </div>
        <div class="selectDataBox">
            <div class="selectData" @click="pingfen">
                <svg t="1644806561625" style="width:13px;height:13px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7540" width="128" height="128"><path d="M399.786667 143.786667L146.346667 397.226667c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.986667 0-48.213334l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.56 0 48.213334z" fill="#4C4C4C" p-id="7541"></path><path d="M375.466667 938.666667c-18.773333 0-34.133333-15.36-34.133334-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133334-34.133334s34.133333 15.36 34.133333 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133333 34.133334zM624.213333 880.213333l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.986667 0 48.213334l-253.44 253.44c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.56 0-48.213334z" fill="#4C4C4C" p-id="7542"></path><path d="M648.533333 85.333333c18.773333 0 34.133333 15.36 34.133334 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133334 34.133334s-34.133333-15.36-34.133333-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133333-34.133334z" fill="#4C4C4C" p-id="7543"></path></svg>
                <span class="selectTitle">评分</span>
            </div>
            <div class="selectData" @click="shichang">
                <svg t="1644806561625" style="width:13px;height:13px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7540" width="128" height="128"><path d="M399.786667 143.786667L146.346667 397.226667c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.986667 0-48.213334l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.56 0 48.213334z" fill="#4C4C4C" p-id="7541"></path><path d="M375.466667 938.666667c-18.773333 0-34.133333-15.36-34.133334-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133334-34.133334s34.133333 15.36 34.133333 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133333 34.133334zM624.213333 880.213333l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.986667 0 48.213334l-253.44 253.44c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.56 0-48.213334z" fill="#4C4C4C" p-id="7542"></path><path d="M648.533333 85.333333c18.773333 0 34.133333 15.36 34.133334 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133334 34.133334s-34.133333-15.36-34.133333-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133333-34.133334z" fill="#4C4C4C" p-id="7543"></path></svg>
                <span class="selectTitle">时长</span>
            </div>
            <div class="selectData" @click="riqi">
                <svg t="1644806561625" style="width:13px;height:13px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7540" width="128" height="128"><path d="M399.786667 143.786667L146.346667 397.226667c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.986667 0-48.213334l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.56 0 48.213334z" fill="#4C4C4C" p-id="7541"></path><path d="M375.466667 938.666667c-18.773333 0-34.133333-15.36-34.133334-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133334-34.133334s34.133333 15.36 34.133333 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133333 34.133334zM624.213333 880.213333l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.986667 0 48.213334l-253.44 253.44c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.56 0-48.213334z" fill="#4C4C4C" p-id="7542"></path><path d="M648.533333 85.333333c18.773333 0 34.133333 15.36 34.133334 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133334 34.133334s-34.133333-15.36-34.133333-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133333-34.133334z" fill="#4C4C4C" p-id="7543"></path></svg>
                <span class="selectTitle">日期</span>
            </div>
            <div class="selectData" @click="timeSelected">
                <!-- <svg t="1644806561625" style="width:13px;height:13px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="7540" width="128" height="128"><path d="M399.786667 143.786667L146.346667 397.226667c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.986667 0-48.213334l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.56 0 48.213334z" fill="#4C4C4C" p-id="7541"></path><path d="M375.466667 938.666667c-18.773333 0-34.133333-15.36-34.133334-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133334-34.133334s34.133333 15.36 34.133333 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133333 34.133334zM624.213333 880.213333l253.44-253.44c13.226667-13.226667 34.986667-13.226667 48.213334 0 13.226667 13.226667 13.226667 34.986667 0 48.213334l-253.44 253.44c-13.226667 13.226667-34.986667 13.226667-48.213334 0-13.226667-13.226667-13.226667-34.56 0-48.213334z" fill="#4C4C4C" p-id="7542"></path><path d="M648.533333 85.333333c18.773333 0 34.133333 15.36 34.133334 34.133334v785.066666c0 18.773333-15.36 34.133333-34.133334 34.133334s-34.133333-15.36-34.133333-34.133334V119.466667c0-18.773333 15.36-34.133333 34.133333-34.133334z" fill="#4C4C4C" p-id="7543"></path></svg> -->
                <svg t="1644810896742" style="width:15px;height:13px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="8350" width="128" height="128"><path d="M725.333333 170.666667h74.709334C864.853333 170.666667 917.333333 223.189333 917.333333 288.096V799.893333C917.333333 864.757333 864.832 917.333333 800.042667 917.333333H223.957333C159.146667 917.333333 106.666667 864.810667 106.666667 799.904V288.106667C106.666667 223.242667 159.168 170.666667 223.957333 170.666667H298.666667v-32a32 32 0 0 1 64 0v32h298.666666v-32a32 32 0 0 1 64 0v32z m0 64v32a32 32 0 0 1-64 0v-32H362.666667v32a32 32 0 0 1-64 0v-32h-74.709334A53.354667 53.354667 0 0 0 170.666667 288.096V799.893333A53.301333 53.301333 0 0 0 223.957333 853.333333h576.085334A53.354667 53.354667 0 0 0 853.333333 799.904V288.106667A53.301333 53.301333 0 0 0 800.042667 234.666667H725.333333z m-10.666666 224a32 32 0 0 1 0 64H309.333333a32 32 0 0 1 0-64h405.333334zM586.666667 618.666667a32 32 0 0 1 0 64H309.333333a32 32 0 0 1 0-64h277.333334z" p-id="8351"></path></svg>
                <span class="selectTitle">{{dateVal||'时间筛选'}}</span>
            </div>
        </div>
        <div class="contentBig">
             <!-- v-for="(item,index) in 3" :key="index" -->
            <!-- <div class="content">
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
                <div class="content-image">
                    <van-image width="90" height="90" :src="hisItem.videoImage" />
                    <SvgIcon class="close-icon" iconName="roundClose" @click.stop="onCloseSport(hisItem)" />
                </div>
                <span class="text">{{hisItem.videoName}}</span>
               
            </div>
        </div>
        <!-- <div>
            <video :src="videoUrl"></video>
        </div> -->


        <van-popup v-model:show="show" position="bottom" :style="{ height: '40%' }">
            <van-datetime-picker
                v-model="currentDate"
                type="date"
                title="时间选择"
                :columns-order="[ 'year','month', 'day']"
                @confirm="btnOk"
                @cancel='btnCancel'
            />
                <!-- :formatter="formatter" -->
        </van-popup>
    </div>
</template>

<script setup>
import { ref } from "@vue/reactivity";
import { onMounted } from "@vue/runtime-core";
import { useStore } from 'vuex'
import { useRoute,useRouter} from 'vue-router'
import {Dialog} from "vant"
const route = useRoute()
const router = useRouter()
const store = useStore()

let state = ref({
    value1 : 1,
    option1 : [
        { text: "项目1", value: 0 },
        { text: "项目2", value: 1 },
        { text: "项目3", value: 2 },
    ],
})
let historyVideoList = ref([])
let videoUrl = ref('')
let dateVal = ref('')
let effectiveNum = ref(false)
let duration = ref(false)
let isOrderByDescending = ref(true)
const show = ref(false);
// const showPopup = () => {
//     show.value = true;
// };
const currentDate = ref(new Date());
const formatter = (type, val) => {
    if (type === 'year') {
    return val + '年';
    }
    if (type === 'month') {
    return val + '月';
    }
    if (type === 'day') {
    return val + '日';
    }
    return val;
};
onMounted(() => {
    store.dispatch({
        type:'SportHistory/getSportTypeName'
    }).then((res) => {
        state.value.option1 = JSON.parse(JSON.stringify(res.result).replace(/label/g,'text'))
        state.value.option1.unshift({
            text:'全部',
            value:''
        })
    }).catch((err) => {});
    getSportHistoryVideo()
    
})
function timeSelected(){
    show.value = true;
}
function getSportHistoryVideo(){
    store.dispatch({
        type:'SportHistory/getSportHistoryVideo',
        data:{
            sportType:state.value.value1,
            time:dateVal.value,
            effectiveNum:effectiveNum.value,
            duration:duration.value,
            isOrderByDescending:isOrderByDescending.value
        }
    }).then((res) => {
        historyVideoList.value = res.result
    }).catch((err) => {
        
    });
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
            getSportHistoryVideo()
        })
    })
    
}

function pingfen(){
    effectiveNum.value = !effectiveNum.value
    getSportHistoryVideo()
}
function shichang(){
    duration.value = !duration.value
    getSportHistoryVideo()
}
function riqi(){
    isOrderByDescending.value = !isOrderByDescending.value
    getSportHistoryVideo()
}
function formDate(time){
    let year = time.getFullYear();
    let month = time.getMonth()+1;
    let day = time.getDate();
    return year+'-'+month+'-'+day
}
function btnOk(value){
    dateVal.value = formDate(value)
    show.value = false;
    getSportHistoryVideo()
}
function btnCancel(){
    show.value = false;
}
function changeVal(value){
    // console.log(value,"改吧");
    getSportHistoryVideo()
}
function backPage() {
    history.back();
    // this.$router.go(-1);
}
function TestDetial(hisItem){
    // videoUrl.value = url;
    console.log(hisItem);
    // router.push({name:'TestDetial',params:{hisContent: JSON.stringify(hisItem)}})
    router.push({name:'TestDetial',params:{hisContent:JSON.stringify(hisItem)}})
}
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
// .selectBox{
//     display: flex;
//     justify-content: center;
//     .selectType{
//         width: 94%;
//         height: 36px;
//         margin-top: 18px;
//         background: rgba(183, 183, 183, 0.2);
//         border: 0;
//         padding: 0 15px;
//         border-radius: 18px;
//     }
// }
.search {
    margin: 10px 0;
    ::v-deep .van-dropdown-menu__item {
      background-color: #f1f1f1;
      height: 36px;
      margin:5px 16px;
      border-radius: 50px;
    }
}
.selectDataBox{
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin: 12px auto;
    .selectData{
        font-size: 15px;
        .selectTitle{
            margin-left: 4px;
        }
    }
}
.contentBig{
    // display: flex;
    // flex-wrap:wrap;
    // justify-content: space-between;
    margin: 15px 20px;
    width: 100%;
    height: calc(100vh - 152px);
    overflow-y: auto;
    .content{
        width: 33%;
        // display: flex;
        display: inline-flex;
        font-size: 14px;
        flex-direction: column;
        height: 130px;
        // margin:0 13.5px;
        .text{
            text-align: center;
            padding-top: 8px;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 90px;
        }
        .content-image{
            position: relative;
            width: 90px;
            height: 90px;
            .close-icon{
                position: absolute;
                top: 2px;
                right: 2px;
                width: 20px;
                height: 20px;
                background-color: rgba($color: #ededed, $alpha: .3);
            }
        }
        
    }
}
</style>