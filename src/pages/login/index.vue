<template>
    <div>
        <div class="bgBox">
            <img style="width:150px;height:230px;" src="../../assets/login.png"/>
        </div>
        <div class="UPBox">
            <div class='userNameBox'>
                <svg style="width:20px;height:20px" t="1644917661471" class="icon" viewBox="0 0 1051 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1641" width="128" height="128"><path d="M350.873387 606.860529A328.758977 328.758977 0 1 0 679.632364 278.127266 328.733263 328.733263 0 0 0 350.873387 606.860529z" fill="#8B64F1" opacity=".4" p-id="1642"></path><path d="M518.197177 533.060118a266.504344 266.504344 0 1 1 188.461052-78.069008 266.787203 266.787203 0 0 1-188.461052 78.069008z m0-445.759631a179.100999 179.100999 0 1 0 179.101 179.101 179.255286 179.255286 0 0 0-179.101-178.972428z m341.590478 936.596655h-668.575159A191.46964 191.46964 0 0 1 0 832.684647V794.575863a191.46964 191.46964 0 0 1 191.212496-191.212496h668.575159a191.46964 191.46964 0 0 1 191.212496 191.212496v38.211641a191.649641 191.649641 0 0 1-191.341068 191.212496z m-668.575159-333.207573A103.937723 103.937723 0 0 0 87.429059 794.575863v38.211641a103.937723 103.937723 0 0 0 103.783437 103.783437h668.575159a103.937723 103.937723 0 0 0 103.783436-103.783437V794.575863a103.937723 103.937723 0 0 0-103.783436-103.783437z" fill="#292929" p-id="1643"></path></svg>
                <van-field
                    v-model="value1"
                    placeholder="账号/手机号/电子邮箱"
                />
            </div>
            <div class='userNameBox'>
                <svg style="width:20px;height:20px" t="1644917661471" class="icon" viewBox="0 0 1051 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1641" width="128" height="128"><path d="M350.873387 606.860529A328.758977 328.758977 0 1 0 679.632364 278.127266 328.733263 328.733263 0 0 0 350.873387 606.860529z" fill="#8B64F1" opacity=".4" p-id="1642"></path><path d="M518.197177 533.060118a266.504344 266.504344 0 1 1 188.461052-78.069008 266.787203 266.787203 0 0 1-188.461052 78.069008z m0-445.759631a179.100999 179.100999 0 1 0 179.101 179.101 179.255286 179.255286 0 0 0-179.101-178.972428z m341.590478 936.596655h-668.575159A191.46964 191.46964 0 0 1 0 832.684647V794.575863a191.46964 191.46964 0 0 1 191.212496-191.212496h668.575159a191.46964 191.46964 0 0 1 191.212496 191.212496v38.211641a191.649641 191.649641 0 0 1-191.341068 191.212496z m-668.575159-333.207573A103.937723 103.937723 0 0 0 87.429059 794.575863v38.211641a103.937723 103.937723 0 0 0 103.783437 103.783437h668.575159a103.937723 103.937723 0 0 0 103.783436-103.783437V794.575863a103.937723 103.937723 0 0 0-103.783436-103.783437z" fill="#292929" p-id="1643"></path></svg>
                <van-field
                    v-model="value1"
                    placeholder="密码"
                />
            </div>
        </div>
        <div class="btnBox">
            <div class="loginBtn">登录</div>
            <div class="resBtn">注册</div>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';

export default {
  setup() {
    const value1 = ref('');
    const value2 = ref('123');
    return {
      value1,
      value2,
    };
  },
};
</script>
<style lang="scss" scoped>
.bgBox{
    width: 100%;
    height: 360px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.UPBox{
    display: flex;
    flex-direction: column;
    align-items: center;
    .userNameBox{
        display: flex;
        align-items: center;
    }
}
.btnBox{
    margin-top: 15px;
    display: flex;
    flex-direction: column;
    // justify-content: center;
    align-items: center;
    .loginBtn{
        width: 310px;
        height: 46px;
        background: rgba(139, 100, 241, 0.5);
        text-align: center;
        border-radius: 23px;
        margin-bottom: 18px;
        color: #ffffff;
        line-height: 46px;
    }
    .resBtn{
        width: 310px;
        height: 46px;
        // background: #7A7A7A;
        border: 1.5px solid #7A7A7A;
        text-align: center;
        border-radius: 23px;
        line-height: 46px;
    }
}
</style>