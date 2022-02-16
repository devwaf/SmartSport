<template>
    <div class="help-container">
        <PageHead title="帮助与反馈" />
        <div class="help-content">
            <div class="form-cotent">
                <div class="form-item_box">
                    <h4 class="form-title">常见问题</h4>
                    <div :key="index" class="cell_box broder_bottom" v-for="(item,index) in 10">
                        <span> {{'问题' + item}} </span>
                        <SvgIcon svgClass="cell_icon" iconName="rightArrow"/>
                    </div>
                </div>

                <div class="form-item_box">
                    <h4 class="form-title">我要反馈</h4>
                    <van-field type="textarea"  maxlength="200" rows="2" autosize show-word-limit class="broder_bottom" v-model="matter" placeholder="简要描述您遇到的问题" />
                </div>

                <div class="form-item_box">
                    <h4 class="form-title">联系方式</h4>
                    <van-field class="broder_bottom" v-model="value" placeholder="账号/手机号/电子邮箱" />
                </div>

            </div>
            <van-button class="ok_btn"> 提交 </van-button>
        </div>
    </div>
</template>

<script>
import PageHead from '../../../../components/pageHead/pageHead.vue'
import { ref } from 'vue'
export default {
  components: { PageHead },
  setup () {
    return {
      contactInfo: ref(''),
      matter: ref(''),
    }
  }

}

</script>
<style lang="scss" scoped>
.help-container{
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .help-content{
        flex: 1;
        display: flex;
        flex-direction: column;
        overflow: auto;
        .form-cotent{
            flex: 1;
            padding: 18px;
            overflow: auto;
            .form-item_box{
                margin-bottom: 20px;
                .form-title{
                    margin: 0 0 21px 0;
                    font-size: 16px;
                    color:#292929;
                    font-family: Source Han Sans CN;
                }
                .cell_box{
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-bottom: 15px;
                    margin-top: 15px;
                    font-size: 15px;
                    color: #686868;
                    .cell_icon{
                        width: 14px;
                        height: 14px;
                        color: #72777A;
                    }
                }
                .van-cell{
                    padding: 0;
                    padding-bottom: 12px;
                }
                .broder_bottom{
                    border-bottom: 1px solid rgba($color: #B7B7B7, $alpha: .6);
                }
            }
        }
        .ok_btn{
            font-size: 15px;
            color: #fff;
            background-color: #8B64F1;
            border-radius: 0;
            border: none;
        }
    }
}
</style>
