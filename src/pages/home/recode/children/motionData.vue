<template>
    <div>
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">运动数据</div>
            <div class="placeholder"></div>
        </div>
        <div class="echartsBox" id="main" style="width:100%;height:287px"></div>
        <div class="describeBigBox">
            <!-- <div class="describeBox">
                <span>俯卧撑</span>
                <span>本月114个</span>
                <span>比上月多14次</span>
                <svg t="1644823010735" style="width:16px;height:16px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3667" width="128" height="128"><path d="M266.51703949 995.41245617H70.13093662c-8.3089441 0-15.10692969-6.79798559-15.1069297-15.10692969v-271.91942362c0-8.3089441 6.79798559-15.10692969 15.1069297-15.1069297h196.38610287c8.3089441 0 15.10692969 6.79798559 15.10692969 15.1069297v271.91942362c0 8.3089441-6.79798559 15.10692969-15.10692969 15.10692969z m362.55967406-15.10692969V496.89307031c0-8.3089441-6.79798559-15.10692969-15.1069297-15.1069297H417.58368099c-8.3089441 0-15.10692969 6.79798559-15.1069297 15.1069297v483.4137839c0 8.30761637 6.79798559 15.10560197 15.1069297 15.10560196H613.96978385c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969z m382.21275662-702.45895359L861.18941724 17.93780897c-7.18966641-12.46341615-18.973284-12.46341615-26.16427813 0L684.95562402 277.84657289c-7.19099414 12.46341615-1.31445425 22.66039454 13.08213907 22.66039455H749.92949566v679.79855904c0 8.3089441 6.79798559 15.10692969 15.10692969 15.10692969h166.17224348c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969v-679.79855904h51.89173258c14.38066053 0 20.2731332-10.19697838 13.08213906-22.66039455z" fill="#8B64F1" p-id="3668"></path></svg>
            </div>
             <div class="describeBox">
                <span>高抬腿</span>
                <span>本月810个</span>
                <span>比上月多10次</span>
                <svg t="1644823010735" style="width:16px;height:16px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3667" width="128" height="128"><path d="M266.51703949 995.41245617H70.13093662c-8.3089441 0-15.10692969-6.79798559-15.1069297-15.10692969v-271.91942362c0-8.3089441 6.79798559-15.10692969 15.1069297-15.1069297h196.38610287c8.3089441 0 15.10692969 6.79798559 15.10692969 15.1069297v271.91942362c0 8.3089441-6.79798559 15.10692969-15.10692969 15.10692969z m362.55967406-15.10692969V496.89307031c0-8.3089441-6.79798559-15.10692969-15.1069297-15.1069297H417.58368099c-8.3089441 0-15.10692969 6.79798559-15.1069297 15.1069297v483.4137839c0 8.30761637 6.79798559 15.10560197 15.1069297 15.10560196H613.96978385c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969z m382.21275662-702.45895359L861.18941724 17.93780897c-7.18966641-12.46341615-18.973284-12.46341615-26.16427813 0L684.95562402 277.84657289c-7.19099414 12.46341615-1.31445425 22.66039454 13.08213907 22.66039455H749.92949566v679.79855904c0 8.3089441 6.79798559 15.10692969 15.10692969 15.10692969h166.17224348c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969v-679.79855904h51.89173258c14.38066053 0 20.2731332-10.19697838 13.08213906-22.66039455z" fill="#8B64F1" p-id="3668"></path></svg>
            </div>
             <div class="describeBox">
                <span>运球</span>
                <span>本月514个</span>
            </div> -->
            <!-- sportData -->
            <div class="describeBox" v-for="(item,index) in sportData" :key="index">
                <span>{{item.name}}</span>
                <span>本月{{item.count}}个</span>
                <span>比上月多{{item.moreThanLast}}次</span>
                <svg t="1644823010735" style="width:16px;height:16px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3667" width="128" height="128"><path d="M266.51703949 995.41245617H70.13093662c-8.3089441 0-15.10692969-6.79798559-15.1069297-15.10692969v-271.91942362c0-8.3089441 6.79798559-15.10692969 15.1069297-15.1069297h196.38610287c8.3089441 0 15.10692969 6.79798559 15.10692969 15.1069297v271.91942362c0 8.3089441-6.79798559 15.10692969-15.10692969 15.10692969z m362.55967406-15.10692969V496.89307031c0-8.3089441-6.79798559-15.10692969-15.1069297-15.1069297H417.58368099c-8.3089441 0-15.10692969 6.79798559-15.1069297 15.1069297v483.4137839c0 8.30761637 6.79798559 15.10560197 15.1069297 15.10560196H613.96978385c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969z m382.21275662-702.45895359L861.18941724 17.93780897c-7.18966641-12.46341615-18.973284-12.46341615-26.16427813 0L684.95562402 277.84657289c-7.19099414 12.46341615-1.31445425 22.66039454 13.08213907 22.66039455H749.92949566v679.79855904c0 8.3089441 6.79798559 15.10692969 15.10692969 15.10692969h166.17224348c8.3089441 0 15.10692969-6.79798559 15.1069297-15.10692969v-679.79855904h51.89173258c14.38066053 0 20.2731332-10.19697838 13.08213906-22.66039455z" fill="#8B64F1" p-id="3668"></path></svg>
            </div>
        </div>
        <div class="tipBox">
            加油！每天坚持运动的你是最棒的。
        </div>
    </div>
</template>

<script setup>
// import { onMounted } from '@vue/runtime-core';
import {ref,onMounted} from 'vue'
import * as echarts from 'echarts';
import { useStore } from 'vuex'
const store = useStore()
// import router from '../../../../route/index'
let sportData = ref(
    [
        {
            name:'俯卧撑',
            count: 112,
            moreThanLast:12
        },
        {
            name:'高抬腿',
            count: 212,
            moreThanLast:12
        },
        {
            name:'运球',
            count: 312,
            moreThanLast:12
        }
    ]
)
let echartsData = ref([
        {
            data: [5, 130, 42, 118, 215, 90],
            type: 'line',
            color:'#5F91FF',
            name:'俯卧撑',
        },
])
onMounted(()=>{
        getAllMonthCount()
        var myChart = echarts.init(document.getElementById('main'));
        // echartsData.value.forEach((element,ind) => {
        //     echartsData[ind].data = element.count;
        //     echartsData[ind].type = line;
        // });
        // console.log(echartsData,"查看");
        myChart.setOption({
            xAxis: {
                type: 'category',
                data: ['一月', '二月', '三月', '四月', '五月', '六月','七月','八月','九月','十月','十一月','十二月'],
                scrollShow:true
            },
            yAxis: {
                type: 'value'
            },
            series: echartsData.value,
            // [
            //     {
            //         data: [5, 130, 42, 118, 215, 90],
            //         type: 'line',
            //         color:'#5F91FF',
            //         name:'俯卧撑',
            //     },
            //     {
            //         data: [25, 10, 142, 198, 115, 60],
            //         type: 'line',
            //         color:'#F7A857',
            //         name:'高抬腿',
            //     }
            // ],
            legend:{
                show:true,
                type: "plain",
                bottom:5,
            },
            tooltip:{
                trigger: "axis",
                formatter: function (params) {
                    let str = '';
                    for (let index = 0; index <params.length; index++) {                        
                        str += params[index].seriesName+':'+params[index].data+'<br/>'
                    }
                    return str;
                },
            },
            grid:{
                bottom:55,
                top:40,
                left:'15%',
                scroll:true
            },
            dataZoom:[
                {
                    show: false,
                },
                {
                    type: 'inside',
                }
            ]
        });
        getCurrentMonthCount()
})
//得到当前月与上个月运动
function getCurrentMonthCount(){
    store.dispatch({
        type:'SportHistory/getCurrentMonthCount',
    }).then((res) => {
        sportData.value = res.result
    }).catch((err) => {
        
    });
}
function getAllMonthCount(){
    store.dispatch({
        type:'SportHistory/getAllMonthCount'
    }).then((res) => {
        console.log(res,"山东分开了",res.result);
        echartsData.value = res.result
    }).catch((err) => {
        
    });
}
function backPage() {
    history.back();
    // this.$router.go(-1);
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
.echartsBox{
    display: flex;
    justify-content: center;
    // margin: 0 3%;
}
.describeBigBox{
    border-top:1px dashed #dedede;
    margin:0 0 22px 0;
    padding-top:22px;
    .describeBox{
        display: flex;
        font-size: 15px;
        justify-content: space-between;
        align-items: center;
        line-height: 45px;
        margin:0 40px;
        padding: 0 5px;
        border-bottom: 0.5px dashed #AAAAAA;
    }
}
.tipBox{
    background: rgba(139, 100, 241, 0.15);
    color: #8B64F1;
    font-size: 18px;
    line-height: 40px;
    margin:0 5%;
    width: 90%;
    border-radius: 5px;
    text-align: center;
    position: absolute;
    bottom: 35px;
}
</style>