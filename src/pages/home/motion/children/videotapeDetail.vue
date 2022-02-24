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
        // const w = plus.webview.create('/static/fuwocheng.html',"motion_view",{
        //   width:"100%",
        //   height:"100%"
        // });
        // w.show()

        plus.android.requestPermissions(
          ["android.permission.CAMERA"],
          function (e) {
            if (e.deniedAlways.length > 0) {
              //权限被永久拒绝
              // 弹出提示框解释为何需要定位权限，引导用户打开设置页面开启
              //alert('永久');
              document.addEventListener("plusready", onPlusReady, false);
              // 扩展API加载完毕，现在可以正常调用扩展API
            }
            if (e.deniedPresent.length > 0) {
              //权限被临时拒绝
              // 弹出提示框解释为何需要定位权限，可再次调用plus.android.requestPermissions申请权限
              //alert('临时 ');
            }
            if (e.granted.length > 0) {
              //权限被允许
              //调用依赖获取定位权限的代码
              //alert('允许!!! ');
              const w = plus.webview.create(
                "static/fuwocheng.html",
                "motion_view",
                {
                  width: "100%",
                  height: "100%",
                }
              );
              w.show();
            }
          },
          function (e) {
            alert("Request Permissions error:" + JSON.stringify(e));
          }
        );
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
