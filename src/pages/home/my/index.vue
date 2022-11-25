<template>
    <div class="my-container">
        <div class="my-main-content">
            <div class="userInfoBox">
                <img src="../../../assets/my-line-bg.png" alt="" />
                <img src="../../../assets/my-bg.png" alt="" />
            </div>
            <div class="head-image">
                <img src="../../../assets/bdd.png" alt="">
                <div class="name">{{"用户名"}}</div>
            </div>
            <div class="contentBox">
                <div class="contentInfo" @click="goMyChildren('EditMyData')">
                    <div class="infoLeft">
                        <SvgIcon iconName="bianji" class="svgStyle"></SvgIcon>
                        <span>编辑资料</span>
                    </div>
                    <SvgIcon iconName="rightArrow" class="ringhtArrowSty"></SvgIcon>
                </div>
                <div class="contentInfo" @click="goMyChildren('HelpAndFace')">
                    <div class="infoLeft">
                        <SvgIcon iconName="fankui" class="svgStyle"></SvgIcon>
                        <span>帮助与反馈</span>
                    </div>
                    <SvgIcon iconName="rightArrow" class="ringhtArrowSty"></SvgIcon>
                </div>
                <div class="contentInfo">
                    <div class="infoLeft">
                        <SvgIcon iconName="shezhi" class="svgStyle"></SvgIcon>
                        <span>设置</span>
                    </div>
                    <SvgIcon iconName="rightArrow" class="ringhtArrowSty"></SvgIcon>
                </div>
                <div class="contentInfo" @click="logout">
                    <div class="infoLeft">
                        <SvgIcon iconName="tuichu" class="svgStyle"></SvgIcon>
                        <span>退出登录</span>
                    </div>
                    <SvgIcon iconName="rightArrow" class="ringhtArrowSty"></SvgIcon>
                </div>
            </div>
        </div>
        <TabBar activeBar="My" @goPage="goPage" />
    </div>
</template>

<script>
import TabBar from '../../../components/tabBar/tabBar.vue'
import router from '../../../route/index.js'
import { Dialog } from 'vant'
export default {
    components:{
        TabBar,
    },
    setup(){},
    methods:{
        goPage (routeName) {
          console.log('routeName', routeName)
        },
        goMyChildren (name) {
          router.push({ name })
        },
        logout(){
            
            Dialog.confirm({
                title: '是否确定退出？',
                // message:'是否确定退出？',
            })
            .then(() => {
                // on confirm
                this.$store.dispatch({
                    type:'Login/LogOut'
                }).then((result) => {
                }).catch((err) => {
                    Toast('退出失败！')
                }).finally(()=>{
                    localStorage.clear();
                    router.push({name:'Login'})
                })
            })
            .catch(() => {
                // on cancel
            });
        }
    }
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
        .userInfoBox {
            width:100%;
            height:198px;
            position:relative;
            overflow: hidden;
            img{
                position: absolute;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 100%;
                z-index: 1;
            }
        }
        .head-image{
            position: absolute;
            top: 94px;
            left:calc(50% - 31px);
            z-index: 1;
            img{
                width: 62px;
                height: 62px;
                border-radius: 50%;
            }
            .name{
                text-align: center;
                color: #ffffff;
            }
        }
        .contentBox{
            // border-top: 0.5px solid #C5C5C5;
            margin-top: 31px;
            .contentInfo{
                display: flex;
                // border-bottom: 0.5px solid #C5C5C5;
                height: 50px;
                line-height: 50px;
                align-items: center;
                // margin: auto 15px;
                justify-content: space-between;
                color: #4B5053;
                .infoLeft{
                    display: flex;
                    align-items: center;
                    margin-left: 15px;
                    .svgStyle{
                        width: 16px;
                        height: 16px;
                        margin-right: 12px;
                    }
                }
                .ringhtArrowSty{
                    width:12px;
                    margin-right:15px
                }
            }
        }
    }
}
</style>
