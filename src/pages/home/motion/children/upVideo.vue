<template>
  <div class="videoupload">
    <!-- <PageHead title="视频上传" /> -->
    <div class="headerStyle">
        <div @click="backPage" >
            <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
        </div>
        <div class="title">视频上传</div>
        <div class="placeholders">
          <van-uploader accept="video/*" :after-read="afterRead">
            上传
            <!-- <van-button icon="plus" type="primary">上传</van-button> -->
          </van-uploader>
        </div>
    </div>
    <div class="search">
      <van-dropdown-menu active-color="#1989fa">
        <van-dropdown-item
          v-model="state.value1"
          :options="state.option1"
          placeholder="1"
          @change="changeVal"
        />
      </van-dropdown-menu>
    </div>
    <!-- <van-loading size="24px" type="spinner" color="#8B64F1" vertical>加载中...</van-loading> -->
    <div class="videocontent">
      <Empty v-if="videoList.length == 0"/>
      <div class="content" v-for="(item,index) in videoList" :key="index" @click="showUpload(item)">
            <!-- <video style="width:90px;height:90px" :src="item.path" controls=""></video> -->
            <div class="content-image">
              <van-image width="90" height="90" :src="item.cutImage"></van-image>
              <span class="text">{{item.name}}</span>
              <SvgIcon class="close-icon" iconName="roundClose" @click.stop="onCloseSport(item)" />
            </div>
            
      </div>
      <van-loading v-show="isShowLoading" style="position: absolute;top:40%;left:calc(50% - 25px) " size="24px" type="spinner" color="#8B64F1" vertical>加载中...</van-loading>
    </div>
    <!-- <van-action-sheet v-model:show="show" :actions="actions" @select="onSelect" /> -->
    <van-action-sheet v-model:show="show">
      <div class="dialogBox">
        <div class="dialogTitle">检测</div>
        <div class="textDes">确定要检测这个视频吗？</div>
        <div class="textDes">训练项目{{sportName}}</div>
        <div class="textDes">视频时长-{{sportTime}}</div>
        <div class="btnBox">
          <div @click="show = false" class="btnFalse">否</div>
          <div @click="toTestDetial()" class="btnTrue">是</div>
        </div>
      </div>
    </van-action-sheet>
  </div>
</template>

<script setup>
import {useRouter,useRoute} from "vue-router";
import PageHead from '../../../../components/pageHead/pageHead.vue';
import { nextTick, onMounted, reactive, ref } from "vue";
import { Toast,Dialog  } from 'vant';
import { useStore } from 'vuex'
const store = useStore()
const router = useRouter()
const route = useRoute()
let state = ref({
  value1 : -1,
  option1 : [
    { text: "项目1", value: 0 },
    { text: "项目2", value: 1 },
    { text: "项目3", value: 2 },
  ],
})
//上传
const show = ref(false);
const videoList = ref([])
const actions = [
  { name: '开合跳' },
  { name: '俯卧撑' },
  { name: '高抬腿' },
]
const onSelect = (item) => {
  // 默认情况下点击选项时不会自动收起
  // 可以通过 close-on-click-action 属性开启自动收起
  show.value = false;
  Toast(item.name);
}
const sportName = ref('')
const sportTime = ref('')
let isShowLoading = ref(false)
let hisItem = ref({})
onMounted(() => {
  let sportTypeId = route.params.sportTypeId || 1
  state.value.value1 = Number(sportTypeId)
  getAllSportName()
  getUploadVideos()
})
function toTestDetial(){
  // router.push({name:'TestDetial'})
  console.log(hisItem,"抗衰老的");
  router.push({name:'TestDetial',params:{hisContent: JSON.stringify(hisItem.value),routeFrom:'upLoadPage',sportTypeName:sportName.value}})
}
function getAllSportName(){
  store.dispatch({
    type:'SportHistory/getSportTypeName'
  }).then((res) => {
    state.value.option1 = JSON.parse(JSON.stringify(res.result).replace(/label/g,'text'))
  }).catch((err) => {
    
  });
}
function backPage(){
  history.back();
}

// 删除历史运动视频
const onCloseSport = (item)=>{
  console.log(item)
    Dialog.confirm({
        title:`是否删除`,
        message:`该文件将永久删除：${item.name},是否继续`
    }).then(()=>{
        store.dispatch({
            type:"SportHistory/deleteSportHistoryFile",
            data:{
                id:item.id
            }
        }).then(()=>{
          getUploadVideos()
        })
    })
    
}

//点击检测
function showUpload(value){
  show.value = true
  hisItem.value = value
  sportName.value = state.value.option1[state.value.value1 - 1].text
  sportTime.value = value.timeLength
}

function afterRead (files) {
  isShowLoading.value = true
  // 此时可以自行将文件上传至服务器
  // console.log(files,"的手机开发");
  let fileVal = new FormData();
  fileVal.append('file',files.file);
  // fileVal.append('sportType',route.params.sportId)
  fileVal.append('sportType',state.value.value1)
  fileVal.append('module','本地视频')
  store.dispatch({
      type:'SportHistory/fileUpload',
      data:fileVal
  }).then((res) => {
      console.log(res,"上传成功");
      getUploadVideos()
  }).catch((err) => {
    isShowLoading.value = false
  });
}
// 获取上传的视频
function getUploadVideos(){
  store.dispatch({
    type:'SportHistory/getUploadVideos',
    data:{
      // SportType:state.value.value1
      sportType:state.value.value1,
    }
  }).then((res) => {
    videoList.value = res.result.list;
    isShowLoading.value = false
  }).catch((err) => {
    
  });
}
//选择筛选条件
function changeVal(){
  getUploadVideos()
}
</script>
<style lang="scss" scoped>
.videoupload {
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
  .search {
    margin:0 0 10px 0;
    ::v-deep .van-dropdown-menu__item {
      background-color: #f1f1f1;
      height: 36px;
      margin:5px 16px;
      border-radius: 50px;
    }
  }
  .videocontent{
    width: 100%;
    // display: flex;
    // flex-wrap:wrap;
    margin-top: 16px;
    height: calc(100vh - 110px);
    overflow: auto;
    position: relative;
    .content{
      width: 33%;
      // display: flex;
      display: inline-flex;
      align-items: center;
      flex-direction: column;
      font-size: 14px;
      margin-bottom: 12px;
      .text{
        display: block;
        text-align: center;
        padding-top: 8px;
        color: #686868;
        width: 90px;
        overflow: hidden;
        text-overflow: ellipsis;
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
  .dialogBox{
    height: 205px;
    display: flex;
    flex-direction: column;
    align-items: center;
    .dialogTitle{
      font-size: 18px;
      font-weight: bold;
      margin: 18px auto 12px;
    }
    .textDes{
      font-size: 16px;
      line-height: 28px;
      color:#686868;
    }
    .btnBox{
      display: flex;
      margin-top: 10px;
      .btnFalse{
        background: rgba(183, 183, 183, 0.2);
        width: 140px;
        line-height: 45px;
        text-align: center;
        border-radius: 25px;
        margin-right: 30px;
      }
      .btnTrue{
        background: #8B64F1;
        color: #ffffff;
        width: 140px;
        line-height: 45px;
        text-align: center;
        border-radius: 25px;
      }
    }
  }
}
</style>
