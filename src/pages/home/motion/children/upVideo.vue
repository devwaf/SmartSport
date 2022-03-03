<template>
  <div class="videoupload">
    <PageHead title="视频上传" />
    <div class="search">
      <van-dropdown-menu active-color="#1989fa">
        <van-dropdown-item
          v-model="state.value1"
          :options="state.option1"
          placeholder="1"
        />
      </van-dropdown-menu>
    </div>
    <div class="videocontent">
      <div class="content" v-for="(item,index) in 9" :key="index" @click="show = true">
            <video style="width:90px;height:90px" src="movie.ogg" controls=""></video>
            <span class="text">视频{{index+1}}.MP4</span>
      </div>
    </div>
    <!-- <van-action-sheet v-model:show="show" :actions="actions" @select="onSelect" /> -->
    <van-action-sheet v-model:show="show">
      <div class="dialogBox">
        <div class="dialogTitle">上传</div>
        <div class="textDes">确定要上传这个视频吗？</div>
        <div class="textDes">训练项目俯卧撑</div>
        <div class="textDes">视频时长-05:00:00</div>
        <div class="btnBox">
          <div @click="show = false" class="btnFalse">否</div>
          <div @click="toTestDetial()" class="btnTrue">是</div>
        </div>
      </div>
    </van-action-sheet>
  </div>
</template>

<script>
import {useRouter} from "vue-router";
import PageHead from '../../../../components/pageHead/pageHead.vue';
import { reactive, ref } from "vue";
import { Toast } from 'vant';
import router from '../../../../route';
export default {
  components:{
    PageHead
  },
  setup() {
    let router = useRouter()
    let state = reactive({
      value1 : 1,
      option1 : [
        { text: "项目1", value: 0 },
        { text: "项目2", value: 1 },
        { text: "项目3", value: 2 },
      ],
    })
      // 返回上一级
    const onClickLeft = () => history.back()

    //上传
    const show = ref(false);
    const actions = [
      { name: '开合跳' },
      { name: '俯卧撑' },
      { name: '高抬腿' },
    ];
    const onSelect = (item) => {
      // 默认情况下点击选项时不会自动收起
      // 可以通过 close-on-click-action 属性开启自动收起
      show.value = false;
      Toast(item.name);
    };
    return { onClickLeft, state,show,actions,onSelect,};
  },
  mounted(){
    this.getAllSportName()
  },
  methods:{
    toTestDetial(hisItem){
      // router.push({name:'TestDetial'})
      router.push({name:'TestDetial',params:{hisContent: JSON.stringify(hisItem)}})
    },
    getAllSportName(){
      this.$store.dispatch({
        type:'SportHistory/getSportTypeName'
      }).then((res) => {
        // console.log(res.result,'项目名称');
        this.state.option1 = JSON.parse(JSON.stringify(res.result).replace(/label/g,'text'))
      }).catch((err) => {
        
      });
    }
  }
};
</script>
<style lang="scss" scoped>
.videoupload {
  .search {
    margin: 10px 0;
    ::v-deep .van-dropdown-menu__item {
      background-color: #f1f1f1;
      height: 36px;
      margin:5px 16px;
      border-radius: 50px;
    }
  }
  .videocontent{
    width: 100%;
    display: flex;
    flex-wrap:wrap;
    margin-top: 16px;
    .content{
      width: 33%;
      display: flex;
      align-items: center;
      flex-direction: column;
      font-size: 14px;
      margin-bottom: 12px;
    .text{
      text-align: center;
      padding-top: 8px;
      color: #686868;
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
