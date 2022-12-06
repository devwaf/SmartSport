<template>
  <div class="motioncontainer">
    <div class="my-main-content">
      <div class="headertop">
        <img src="../../../assets/bdd.png" alt="" class="headportrait" />
        <span>早上好，用户</span>
      </div>
      <div class="todaymovementSty">
        <img src="../../../assets/sport.png" class="mark-image" />
        <div class="title">今日运动</div>
        <div class="projects">
          <div
            class="project"
            v-for="(item, index) in todaymovement"
            :key="index"
            @click="clickSportData(item)"
          >
            <div class="projectname">{{ item.name }}</div>
            <div class="movementsNumber">{{ item.count }}/{{ item.goalCount }}{{item.unit}}</div>
          </div>
        </div>
      </div>
      <div class="trainingprogram">
        <h5>训练项目</h5>
        <div class="trainingprogramcontent">
          <Empty v-if="program.length == 0"/>
          <div
            class="programSty"
            v-for="(item, index) in program"
            :key="index"
            @click="toMotoinDetail(item)"
          >
            <img :src="sportBg[(index % 5)]" alt="" class="bg-image">
            <img :src="item.image" alt="" class="sport-image">
            <div class="programname">{{ item.sportTypeName }}</div>
            <div class="difficulty">
              难度
              <van-rate
                style="margin-left: 8px"
                v-model="item.level"
                :size="16"
                color="#FFB507"
                void-icon="star"
                void-color="#DCDCDC"
              />
            </div>
            <div class="time">耗时 {{ item.goalCount }}分钟</div>
          </div>
          <!-- <div class="programAdd">
            <svg style="width：50px;height:50px" t="1644915619064" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="14118" width="128" height="128"><path d="M925.696 384q19.456 0 37.376 7.68t30.72 20.48 20.48 30.72 7.68 37.376q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68l-287.744 0 0 287.744q0 20.48-7.68 37.888t-20.48 30.208-30.72 20.48-37.376 7.68q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888l0-287.744-287.744 0q-20.48 0-37.888-7.68t-30.208-20.48-20.48-30.208-7.68-37.888q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68l287.744 0 0-287.744q0-19.456 7.68-37.376t20.48-30.72 30.208-20.48 37.888-7.68q39.936 0 68.096 28.16t28.16 68.096l0 287.744 287.744 0z" p-id="14119" fill="#686868"></path></svg>
          </div> -->
        </div>
      </div>
    </div>
    <TabBar activeBar="Motion" @goPage="goPage" />
  </div>
</template>

<script setup>
import {useRouter} from "vue-router";
import { ref,onMounted } from "vue";
import TabBar from "@/components/tabBar/tabBar.vue";

import { useStore } from 'vuex'
let router = useRouter()
const store = useStore()
let sportBg = [
  require('../../../assets/sport_1.png'),
  require('../../../assets/sport_2.png'),
  require('../../../assets/sport_3.png'),
  require('../../../assets/sport_4.png'),
  require('../../../assets/sport_5.png'),
]
let todaymovement = ref([
  {
    projectname: "俯卧撑",
    movementsNumber: "12/100 个",
  },
  {
    projectname: "高抬腿",
    movementsNumber: "12/100 个",
  },
  {
    projectname: "运球",
    movementsNumber: "10/60 分钟",
  },
])
let program = ref([
  // {
  //   projectname: "俯卧撑",
  //   difficulty: 3,
  //   timeconsuming: "5分钟",
  // },
  // {
  //   projectname: "高抬腿",
  //   difficulty: 1,
  //   timeconsuming: "2分钟",
  // },
  // {
  //   projectname: "运球",
  //   difficulty: 4,
  //   timeconsuming: "8分钟",
  // },
])
// 方法
function clickSportData(item){
  // router.push({ name: "MotionData" });
  router.push({ name: "MotionData",params:{sportName:item.name} });
}
function toMotoinDetail(item){ 
  router.push({ name: "MotoinDetail",params:{sportId:item.id}});
  localStorage.setItem("sportId", item.id);
}
function goPage(){}
// 今日运动
function getTodaySports(){
  store.dispatch({
    type:'SportHistory/getTodaySports',
    data:{
      userId:localStorage.getItem('userId')
    }
  }).then((res) => {
    // console.log(res,'今日运动');
    todaymovement.value = res.result
  }).catch((err) => {
    
  });
}
// 训练项目
function init(){
  store.dispatch({
    type: "SportHistory/getAll",
    data: {
      Sorting:1
    }
  })
  .then((res) => {
    program.value = res.result.items
  })
}
onMounted( async () => {
  init()
  getTodaySports()
})
</script>
<style lang="scss" scoped>
.motioncontainer {
  font-size: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
  .my-main-content {
    flex: 1;
    margin: 16px;
    overflow: auto;
  }
  .headertop {
    display: flex;
    align-items: center;
    margin: 12px 0;
    .headportrait {
      width: 41px;
      height: 41px;
      border-radius: 22px;
      margin-right: 12px;
    }
    span {
      color: #292929;
    }
  }
  .todaymovementSty {
    position: relative;
    // background-color: #efefef;
    border-radius: 15px;
    padding: 10px;
    .mark-image{
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        
      }
    .title {
      font-size: 18px;
      margin: 5px 0 12px;
      color: #686868;
    }
    .projects {
      display: flex;
      justify-content: space-between;
      width: 100%;
      overflow-y: auto;
      
      .project {
        .projectname {
          padding: 0;
          border-left: 3px solid #8b64f1;
          padding-left: 5px;
          font-size: 14px;
          color: #292929;
        }
        .projectname:nth-child(3) {
          border-left: 3px solid #ff7957;
        }
        .movementsNumber {
          color: #686868;
          margin-top: 3px;
        }
      }
      .project:nth-child(2) {
        .projectname {
          border-left: 3px solid #5f91ff;
        }
      }
      .project:nth-child(3) {
        .projectname {
          border-left: 5px solid #ff7957;
        }
      }
    }
  }
  .trainingprogram {
    h5 {
      font-size: 16px;
      color: #292929;
      margin: 10px;
    }
    .trainingprogramcontent {
      .programSty {
        position: relative;
        padding: 10px;
        // background-image: url("../../../assets/push-up.png");
        // background-size: 100% 100%;
        margin-bottom: 10px;
        border-radius: 10px;
        overflow: hidden;
        .bg-image{
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: -1;
        }
        .sport-image{
          position: absolute;
          top: 50%;
          right: 12px;
          width: 103px;
          height: 74px;
          object-fit: cover;
          transform: translateY(-50%);
          z-index: -1;
        }
        .programname {
          color: #686868;
          margin: 6px 0;
          font-weight: bold;
        }
        .difficulty {
          font-size: 14px;
          color: #292929;
          margin: 10px 0 5px;
        }
        .time {
          font-size: 14px;
          color: #292929;
        }
      }
      .programAdd{
        background: rgba(104, 104, 104, 0.16);
        height: 98px;
        border-radius: 15px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      // .programSty:nth-child(2) {
      //   background-image: url("../../../assets/Highleglift.png");
      // }
      // .programSty:nth-child(3) {
      //   background-image: url("../../../assets/Dribble.png");
      // }
      // .programSty:nth-child(4) {
      //   background-image: url("../../../assets/Highleglift.png");
      // }
    }
  }
}
</style>
