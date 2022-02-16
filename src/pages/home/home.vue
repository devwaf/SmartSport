<template>
    <div>
      <van-button type="primary" class="test">1 1</van-button>
    </div>
</template>

<script>
import router from '../../route'
export default{
  setup(){
    router.push({name:'Login'})
  }
}
</script>
<style lang="scss" scoped>
.test{
    font-size: 20px;
    width: 200px;
}
</style>