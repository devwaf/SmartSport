<template>
    <div class="tab-bar-container">
        <div class="tab-bar-item" :class="bar.name == activeBar ? 'active' : '' " :key="index" v-for="(bar,index) in TabBars" @click="goPage(bar)">
            <SvgIcon :iconName="bar.name == activeBar ? bar.activeIcon : bar.icon" svgClass="tab-bar_svg"></SvgIcon>
            <span class="tab-bar__text"> {{bar.label}} </span>
        </div>
    </div>
</template>
<script setup>
import router from '../../route/index.js'
const props = defineProps({
  activeBar: {
    type:String
  }
})

const emit = defineEmits(["goPage"])

const TabBars = [
    {
        label:"运动",
        name:"Motion",
        icon:"Motion",
        activeIcon:"Motion_Active"
    },
    {
        label:"记录",
        name:"Recode",
        icon:"Recode",
        activeIcon:"Recode_Active"
    },
    {
        label:"我的",
        name:"My",
        icon:"My",
        activeIcon:"My_Active"
    }
]

function goPage(bar){
    // console.log(bar);
    emit("goPage",bar.code)
    router.push({name:bar.name})
}


</script>
<style lang="scss" scoped>
.tab-bar-container{
    display: flex;
    align-items: center;
    height: 65px;
    box-shadow: 0px -1px 2px rgba(0, 0, 0, 0.1);
    .tab-bar-item{
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        align-content: center;
        color: #B7B7B7;
        &.active{
            color: #8B64F1;
            .tab-bar_svg{
                color: #8B64F1;
            }
        }
        .tab-bar_svg{
            width: 23px;
            height: 24px;
            color: #B7B7B7;
        }
        .tab-bar__text{
            margin-top: 4px;
            font-size: 12px;
        }

    }
}
</style>