<template>
    <div class="my-container">
        <div class="my-main-content">
            <div class="personal-data">
                <div class="head-image">
                    <img src="../../../assets/logo.png" alt="">
                </div>
                <div class="name_phone">
                    <div>
                        <span class="name"> {{"xxxx"}} </span>
                    </div>
                    <span class="phone"> {{"1801111111"}} </span>
                </div>
            </div>
            <div class="cell-content" @click="goMyChildren('EditMyData')">
                <span> 个人资料 </span>
                <SvgIcon iconName="rightArrow" svgClass="cell-icon" />
            </div>
            <div class="cell-content" @click="goMyChildren('HelpAndFace')">
                <span> 帮助与反馈 </span>
                <SvgIcon iconName="rightArrow" svgClass="cell-icon" />
            </div>
        </div>
        <TabBar activeBar="My" @goPage="goPage" />
    </div>
</template>

<script setup>
import TabBar from '../../../components/tabBar/tabBar.vue'
import router from '../../..//route/index.js'

function goPage (routeName) {
  console.log('routeName', routeName)
}

function goMyChildren (name) {
  router.push({ name })
}

</script>

<style lang="scss" scoped>
.my-container{
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .my-main-content{
        flex: 1;
        overflow: auto;
        .personal-data{
            display: flex;
            align-items: center;
            padding: 50px 30px 80px 30px;
            .head-image{
                img{
                    width: 100px;
                    height: 100px;
                    border-radius: 50%;
                }
            }
            .name_phone{
                display: flex;
                flex-direction: column;
                margin-left: 20px;
                .name{
                    padding: 5px 10px;
                    font-size: 30px;
                    color: #444;
                    border-bottom: 1px solid #BDBDBD;
                }
                &>.phone{
                    padding: 5px 10px;
                    margin-top: 20px;
                    font-size: 30px;
                    color: #666;
                    border-bottom: 1px solid #BDBDBD;
                }
            }
        }
        .cell-content{
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 15px 10px 15px 10px;
            padding: 15px 10px;
            font-size: 18px;
            color: #666;
            border-bottom: 1px solid #DBDBDB;
            .cell-icon{
                width: 20px;
                height: 20px;
                color: #979494;
            }
        }
    }
}
</style>
