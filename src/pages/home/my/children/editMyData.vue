<template>
    <div class="edit-my-data-container">
        <PageHead title="编辑资料" />
        <div class="data-content">
            <div class="cell_box" :key="index" v-for="(item,index) in infos">
                <span>{{item.label}}</span>
                <span>{{item.prop}}{{item.util}}</span>
            </div>
            <div class="cell_box_introud cell_box">
                <div class="">自我介绍</div>
                <van-field type="textarea"  autosize  class="broder_bottom" v-model="matter" placeholder="简要描述自我介绍" />
            </div>
        </div>
        <div class="foot-btn-groud"> 
            <van-button class="off_btn">撤销更改</van-button>
            <van-button class="ok_btn">保存资料</van-button>
        </div>
    </div>
</template>

<script>
import PageHead from '../../../../components/pageHead/pageHead.vue';
import { ref,reactive } from 'vue'
export default {
    components:{PageHead},
    setup(){
        let infos = [
            {label:"头像",prop:"xx",util:""},
            {label:"用户",prop:"xx",util:""},
            {label:"性别",prop:"xx",util:""},
            {label:"身高",prop:"xx",util:"cm"},
            {label:"体重",prop:"xx",util:"kg"},
        ]


        return {
            infos:reactive(infos)
        }
    }
}
</script>
<style lang="scss" scoped>
.edit-my-data-container{
    height: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    .data-content{
        flex: 1;
        overflow: auto;
        .cell_box{
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 17px 18px;
            font-family: Source Han Sans CN;
            // font-weight: bold;
            color: #4B5053;
            border-bottom: 1px solid #C5C5C5;
            &.cell_box_introud{
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                .van-field{
                    padding: 10px 0;
                }
            }
        }
    }
    .foot-btn-groud{
        .van-button{
            width: 50%;
            border-radius: 0;
        }
        .off_btn{
            color: #686868;
            background-color: rgba(255, 255, 255, 0.39);
        }
        .ok_btn{
            color: #fff;
            background-color: #8B64F1;
            border-color: #8B64F1;
        }
    }
}
</style>