<template>
  <!-- 录像界面 -->
  <div class="pagecontainer">
    <PageHead title="开始训练" />
  </div>
</template>

<script>
import { reactive, ref } from "vue";
import PageHead from "../../../../components/pageHead/pageHead.vue";
export default {
  components: { PageHead },
  setup() {
    return {};
  },
  mounted(){
    this.crteatWebView()
  },
  methods:{
    crteatWebView(){
      if(window.plus){
        const w = plus.webview.create('/static/fuwocheng.html',"motion_view",{
          width:"100%",
          height:"100%"
        });
        w.show()
      }else{

        console.log("请在h5 环境下运行");

      }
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
