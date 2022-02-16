<template>
  <router-view></router-view>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style lang="scss">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  width: 100%;
  height: 100%;
  font-size: 16px;
  overflow: hidden;
}
*{
  box-sizing: border-box;
}
body,html{
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>
