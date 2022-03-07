<template>
    <div>
      <van-button type="primary" class="test">1 1</van-button>
    </div>
</template>

<script>
import router from '../../route'
export default{
  setup(){

    const token = localStorage.getItem("token")
    const encryptedAccessToken = localStorage.getItem("encryptedAccessToken")
    const userId = localStorage.getItem("userId")
    if(token&&encryptedAccessToken&&userId){
      router.push({name:'Motion'})
    }else{
      router.push({name:'Login'})
    }
  }
}
</script>
<style lang="scss" scoped>
.test{
    font-size: 20px;
    width: 200px;
}
</style>