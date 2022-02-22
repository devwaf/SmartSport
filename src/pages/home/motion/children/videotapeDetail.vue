<template>
  <!-- 录像界面 -->
  <div class="pagecontainer">
    
  </div>
</template>

<script>
import { reactive, ref } from "vue";
export default {
  components: {},
  setup() {
    return {};
  },
  mounted(){
    this.crteatWebView()
  },
  methods:{
    crteatWebView(){
      const w = plus.webview.create('/static/fuwocheng.html',"motion_view",{
				width:"100%",
				height:"100%"
			});
			w.show()
    }
  }
};
</script>
<style lang="scss" scoped>
.pagecontainer{
  width: 100%;
  height: 100%;
}
</style>
