<template>
    <div class="empty-container">
        <van-image :src="path" />
        <span class="empty-text">暂无数据</span>
    </div>
</template>
<script>
export default {
    data(){
        return {
            path:require("../../assets/empty.png")
        }
    }
}
</script>
<style lang="scss" scoped>
.empty-container{
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .van-image{
        width: 30%;
    }
    .empty-text{
        margin-top: 10px;
        font-size: 16px;
        color: #DBDBDB;
        letter-spacing: 5px;
    }
}
</style>