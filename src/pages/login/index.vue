<template>
    <div>
        <div class="bgBox">
            <img style="width:100%;height:199px;" src="../../assets/login-bg.png"/>
            <h1 class="app-title">欢迎来到智能运动助手</h1>
            <!-- <SvgIcon iconName="login" style="width:150px;height:230px;"></SvgIcon> -->
        </div>
        <div class="UPBox">
            <div class='userNameBox'>
                <h3>
                    <svg style="width:20px;height:20px;margin-left:5px" t="1644917661471" class="icon" viewBox="0 0 1051 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1641" width="128" height="128"><path d="M350.873387 606.860529A328.758977 328.758977 0 1 0 679.632364 278.127266 328.733263 328.733263 0 0 0 350.873387 606.860529z" fill="#8B64F1" opacity=".4" p-id="1642"></path><path d="M518.197177 533.060118a266.504344 266.504344 0 1 1 188.461052-78.069008 266.787203 266.787203 0 0 1-188.461052 78.069008z m0-445.759631a179.100999 179.100999 0 1 0 179.101 179.101 179.255286 179.255286 0 0 0-179.101-178.972428z m341.590478 936.596655h-668.575159A191.46964 191.46964 0 0 1 0 832.684647V794.575863a191.46964 191.46964 0 0 1 191.212496-191.212496h668.575159a191.46964 191.46964 0 0 1 191.212496 191.212496v38.211641a191.649641 191.649641 0 0 1-191.341068 191.212496z m-668.575159-333.207573A103.937723 103.937723 0 0 0 87.429059 794.575863v38.211641a103.937723 103.937723 0 0 0 103.783437 103.783437h668.575159a103.937723 103.937723 0 0 0 103.783436-103.783437V794.575863a103.937723 103.937723 0 0 0-103.783436-103.783437z" fill="#292929" p-id="1643"></path></svg>
                    手机号/账户
                </h3>
                <van-field
                    v-model="value1"
                    placeholder="账号/手机号/电子邮箱"
                />
            </div>
            <div class='userNameBox'>
                <h3>
                    <svg style="width:20px;height:20px;margin-left:5px" t="1644976877969" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6675" width="128" height="128"><path d="M272.010936 606.740748A327.767991 327.767991 0 1 0 599.778928 278.972757 327.767991 327.767991 0 0 0 272.010936 606.740748z" fill="#8B64F1" opacity=".4" p-id="6676"></path><path d="M222.140807 319.093838V289.971682a289.971682 289.971682 0 0 1 579.718386 0v29.247144h33.871693a135.436774 135.436774 0 0 1 135.436773 135.436774v433.907626a135.436774 135.436774 0 0 1-135.436773 135.436774h-647.436774A135.436774 135.436774 0 0 1 52.832341 888.563226V454.55561a135.436774 135.436774 0 0 1 135.436773-135.436774z m90.291182 0h399.136022V289.971682a199.58051 199.58051 0 0 0-399.136022 0z m-124.162875 90.291183a45.145591 45.145591 0 0 0-45.145591 45.145591v434.032614a45.145591 45.145591 0 0 0 45.145591 45.145591h647.436774a45.145591 45.145591 0 0 0 45.145591-45.145591V454.55561a45.145591 45.145591 0 0 0-45.145591-45.145591z m323.218436 414.534518a155.95977 155.95977 0 1 1 155.95977-155.959769 155.95977 155.95977 0 0 1-155.95977 155.959769z m0-90.291182a65.668587 65.668587 0 1 0-65.668587-65.668587 65.668587 65.668587 0 0 0 65.668587 65.668587z" fill="#292929" p-id="6677"></path></svg>
                    密码
                </h3>
                <van-field
                    v-model="value2"
                    placeholder="密码"
                    type="password"
                />
            </div>
        </div>
        <div class="forgetBox">
            <!-- 忘记密码 -->
            <div class="textBox" @click="forgetPassword">忘记密码</div> 
        </div>
        <div class="btnBox">
            <div class="loginBtn btn" :loading="isLoading" @click="login">登录</div>
            <div class="resBtn btn" @click="toRegister">注册</div>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import router from '../../route';
import { Toast } from 'vant';

export default {
  setup() {
    const value1 = ref('');
    const value2 = ref('');
    const isLoading = ref(false)
    return {
      value1,
      value2,
      isLoading
    };
  },
  methods:{
      login(){
        if (this.value1 == "") {
            Toast("账号不能为空")
            return;
        } else if (this.value2 == "") {
            Toast("密码不能为空")
            return;
        } else Toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true, // 禁用背景点击
            message: "正在登录!"
        });
        this.isLoading = true
        this.$store.dispatch({
            type: 'Login/Authenticate',
            data:{
                phoneNum: this.value1,
                password: this.value2,
                rememberClient: true
            }
        }).then((res) => {
            localStorage.setItem("encryptedAccessToken",res.result.encryptedAccessToken);
            localStorage.setItem("token", res.result.accessToken);
            localStorage.setItem("userId", res.result.userId);
            router.push({name:'Motion'})
            Toast.clear()
        }).catch((err) => {
            Toast(err.response.data.error.message);
        }).finally(()=>this.isLoading = false)
      },
      //注册
      toRegister(){
          router.push({name:'Register'})
      },
      forgetPassword(){
          router.push({name:'forgetPassword'})
      }
  }
};
</script>
<style lang="scss" scoped>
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
.UPBox{
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 16px;
    padding: 0px 30px;
    .userNameBox{
        width: 100%;
        display: flex;
        flex-direction: column;
        border-bottom: 1px solid #DBDBDB;
        margin-bottom: 15px;
        h3{
            display: flex;
            align-items: center;
            font-size: 16px;
            color:#292929;
            svg{
                margin-right: 10px;
                margin-left: 0 !important;
            }
        }
        .van-cell{
            padding: 10px 0px;
        }
    }
}
.forgetBox{
    font-size: 15px;
    color: #7A7A7A;
    display: flex;
    justify-content: center;
    .textBox{
        width: 310px;
        text-align: right;
        margin-right: 5px;
    }
}
.btnBox{
    margin-top: 15px;
    display: flex;
    flex-direction: column;
    // justify-content: center;
    align-items: center;
    .btn{
        width: 310px;
        height: 46px;
        text-align: center;
        border-radius: 23px;
        margin-bottom: 18px;
        color: #ffffff;
        line-height: 46px;
        user-select: none;
        letter-spacing: 4px;
    }
    .loginBtn{
        background: rgba(139, 100, 241,1);
    }
    .resBtn{
        // color: ;
        // width: 310px;
        // height: 46px;
        color: #7A7A7A;
        border: 1.5px solid #7A7A7A;
        // background-color: #36c2a5;
        // text-align: center;
        // border-radius: 23px;
        // line-height: 46px;
    }
}
</style>