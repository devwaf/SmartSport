<template>
    <div class="register-container">
        <div class="bgBox">
            <img style="width:100%;height:199px;" src="../../assets/login-bg.png"/>
            <h1 class="app-title">智能运动助手-用户注册</h1>
            <!-- <SvgIcon iconName="login" style="width:150px;height:230px;"></SvgIcon> -->
        </div>
        <!-- <div style="display:flex;justify-content:center;margin:0px 0 20px 0;">
            <SvgIcon iconName="login" style="width:150px;height:230px;"></SvgIcon>
        </div> -->
        <van-form @submit="onSubmit">
            <van-cell-group inset>
                <van-field
                    v-model="userName"
                    name="userName"
                    label="昵称"
                    placeholder="昵称"
                >
                <template #label>
                    <h3>
                        <svg style="width:20px;height:20px;margin-left:5px" t="1644917661471" class="icon" viewBox="0 0 1051 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1641" width="128" height="128"><path d="M350.873387 606.860529A328.758977 328.758977 0 1 0 679.632364 278.127266 328.733263 328.733263 0 0 0 350.873387 606.860529z" fill="#8B64F1" opacity=".4" p-id="1642"></path><path d="M518.197177 533.060118a266.504344 266.504344 0 1 1 188.461052-78.069008 266.787203 266.787203 0 0 1-188.461052 78.069008z m0-445.759631a179.100999 179.100999 0 1 0 179.101 179.101 179.255286 179.255286 0 0 0-179.101-178.972428z m341.590478 936.596655h-668.575159A191.46964 191.46964 0 0 1 0 832.684647V794.575863a191.46964 191.46964 0 0 1 191.212496-191.212496h668.575159a191.46964 191.46964 0 0 1 191.212496 191.212496v38.211641a191.649641 191.649641 0 0 1-191.341068 191.212496z m-668.575159-333.207573A103.937723 103.937723 0 0 0 87.429059 794.575863v38.211641a103.937723 103.937723 0 0 0 103.783437 103.783437h668.575159a103.937723 103.937723 0 0 0 103.783436-103.783437V794.575863a103.937723 103.937723 0 0 0-103.783436-103.783437z" fill="#292929" p-id="1643"></path></svg>
                        昵称
                    </h3>
                </template>
                </van-field>
                <van-field
                    v-model="phoneNum"
                    name="phoneNum"
                    label="电话号码"
                    placeholder="电话号码"
                    :rules="[{ required: true, message: '请填写电话号码',validator: validPhone}]"
                >
                <template #label>
                    <h3>
                        <svg style="width:20px;height:20px;margin-left:5px" t="1646808905387" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2050" width="200" height="200"><path d="M251.872252 679.40692a268.610669 268.610669 0 1 0 268.610669-268.610669A268.610669 268.610669 0 0 0 251.872252 679.40692z" fill="#8B64F1" p-id="2051"></path><path d="M771.991294 0.045485H252.008706A115.349531 115.349531 0 0 0 136.795629 115.258562V908.786923a115.349531 115.349531 0 0 0 115.213077 115.213077H771.991294a115.326789 115.326789 0 0 0 115.213077-115.213077V115.213077A115.326789 115.326789 0 0 0 771.991294 0.045485zM252.008706 76.801137H771.991294a38.434682 38.434682 0 0 1 38.41194 38.41194v613.863279H213.596766V115.213077a38.434682 38.434682 0 0 1 38.41194-38.41194zM771.991294 947.198863H252.008706a38.434682 38.434682 0 0 1-38.41194-38.41194v-102.90943h596.806468v102.90943a38.434682 38.434682 0 0 1-38.41194 38.41194z" fill="#292929" p-id="2052"></path><path d="M345.07067 203.635588h338.247946a38.41194 38.41194 0 0 0 0-76.801137H345.07067a38.41194 38.41194 0 1 0 0 76.801137z" fill="#292929" p-id="2053"></path><path d="M462.353307 877.015769a51.829965 51.829965 0 1 0 51.829965-51.829965 51.829965 51.829965 0 0 0-51.829965 51.829965z" fill="#292929" p-id="2054"></path></svg>
                        电话号码
                    </h3>
                </template>
                </van-field>
                <van-field
                    v-model="password"
                    type="password"
                    name="password"
                    label="密码"
                    placeholder="密码"
                    :rules="[{ required: true, message: '请填写密码' }]"
                >
                <template #label>
                    <h3>
                        <svg style="width:20px;height:20px;margin-left:5px" t="1644976877969" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6675" width="128" height="128"><path d="M272.010936 606.740748A327.767991 327.767991 0 1 0 599.778928 278.972757 327.767991 327.767991 0 0 0 272.010936 606.740748z" fill="#8B64F1" opacity=".4" p-id="6676"></path><path d="M222.140807 319.093838V289.971682a289.971682 289.971682 0 0 1 579.718386 0v29.247144h33.871693a135.436774 135.436774 0 0 1 135.436773 135.436774v433.907626a135.436774 135.436774 0 0 1-135.436773 135.436774h-647.436774A135.436774 135.436774 0 0 1 52.832341 888.563226V454.55561a135.436774 135.436774 0 0 1 135.436773-135.436774z m90.291182 0h399.136022V289.971682a199.58051 199.58051 0 0 0-399.136022 0z m-124.162875 90.291183a45.145591 45.145591 0 0 0-45.145591 45.145591v434.032614a45.145591 45.145591 0 0 0 45.145591 45.145591h647.436774a45.145591 45.145591 0 0 0 45.145591-45.145591V454.55561a45.145591 45.145591 0 0 0-45.145591-45.145591z m323.218436 414.534518a155.95977 155.95977 0 1 1 155.95977-155.959769 155.95977 155.95977 0 0 1-155.95977 155.959769z m0-90.291182a65.668587 65.668587 0 1 0-65.668587-65.668587 65.668587 65.668587 0 0 0 65.668587 65.668587z" fill="#292929" p-id="6677"></path></svg>
                        密码
                    </h3>
                </template>
                </van-field>
                <!-- <van-field
                    v-model="captchaResponse"
                    type="password"
                    name="验证码"
                    label="验证码"
                    placeholder="验证码"
                    :rules="[{ required: true, message: '请填写验证码' }]"
                /> -->
            </van-cell-group>
            <div style="padding:0 30px">
                <van-button class="btn ok" round block type="primary" native-type="submit">提 交</van-button>
                <van-button class="btn has" round block @click="goback">已 有 账 户</van-button>
            </div>
        </van-form>
    </div>
    
</template>

<script>
import { ref } from '@vue/runtime-core'
import router from '@/route/index.js'
import store from '@/store/index.js'
import { Toast } from 'vant';
export default{
    setup(){
        let userName = ref('');
        let phoneNum = ref('');
        let password = ref('');
        let captchaResponse = ref('')
        function onSubmit (val){
            if(val.userName.trim() === ""){
                let time = Math.ceil(new Date().getTime() / 1000)
            //    val.userName = "用户名" +  time
               val.userName = time
            }
            store.dispatch({
                type:"Login/Register",
                data:val
            }).then(()=>{
                store.dispatch({
                    type:"Login/Authenticate",
                    data:{
                        phoneNum: val.phoneNum,
                        password: val.password,
                    }
                }).then(res=>{
                    localStorage.setItem("encryptedAccessToken",res.result.encryptedAccessToken);
                    localStorage.setItem("token", res.result.accessToken);
                    localStorage.setItem("userId", res.result.userId);
                    router.push({name:'Motion'})
                }).catch(err=>{
                    Toast(err.response.data.error.message);
                })
            })
        };
        const goback = ()=>router.go(-1)
        const validPhone = (val)=>{
            console.log(this);
            let regexp=/^1(3[0-9]|4[5,7]|5[0,1,2,3,5,6,7,8,9]|6[2,5,6,7]|7[0,1,7,8]|8[0-9]|9[1,8,9])\d{8}$/
            let flag = regexp.test(val)
            return flag ? '' : `请输入正确的电话号`
        }

        return {
            userName,
            phoneNum,
            password,
            captchaResponse,
            onSubmit,
            goback,
            validPhone
        }
    }
}

</script>

<style lang="scss" scoped>
.register-container{
    height: 100%;
    // padding: 0 10px;
    overflow: hidden;
    .van-cell-group{
        margin: 0;
        padding: 0 30px;
    }
    .bgBox{
        position: relative;
        width: 100%;
        .app-title{
            position: absolute;
            bottom: 0;
            padding: 10px 30px;
            font-size: 25px;
            color: #292929;
            letter-spacing: 2px;
        }
    }
    .van-cell{
        padding: 10px 0;
    }
    .btn {
        margin-top:16px;
        // color: #fff;
        font-size: 15px;
        letter-spacing: 1px;
        &.ok{
            background: rgba(139, 100, 241,1);
        }
        // &.has{
        //     background-color: #36c2a5;
        // }
    }
    :deep(.van-cell){
        display: flex;
        flex-direction: column;
        border-bottom: 1px solid #ededed;
        margin-bottom: 15px;
        .van-cell__title{
            // width: 40px;
            width: 100%;
            h3{
                display: flex;
                align-items: center;
                margin: 10px 0;
                svg{
                    margin-left: 0 !important;
                    margin-right: 10px;
                }
            }
        }
    }
}

</style>