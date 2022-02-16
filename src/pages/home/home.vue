<template>
    <div>
      <van-button type="primary" class="test" @click="go">1 1</van-button>
    </div>
</template>

<script setup>
import router from '../../route/index'
function go(){
  router.push({name:"My"})
}
</script>
<style lang="scss" scoped>
.test{
    font-size: 20px;
    width: 200px;
}
</style>