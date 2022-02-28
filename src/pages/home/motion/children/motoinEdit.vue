<template>
    <div>
        <div class="headerStyle">
            <div @click="backPage" >
                <svg t="1644802156386" style="width:20px;height:20px" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="6632" width="128" height="128"><path d="M671.968176 911.99957c-12.287381 0-24.576482-4.67206-33.951566-14.047144L286.048434 545.984249c-18.751888-18.719204-18.751888-49.12028 0-67.872168L638.016611 126.111222c18.751888-18.751888 49.12028-18.751888 67.872168 0 18.751888 18.719204 18.751888 49.12028 0 67.872168l-318.016611 318.047574L705.888778 830.047574c18.751888 18.751888 18.751888 49.12028 0 67.872168C696.544658 907.32751 684.255557 911.99957 671.968176 911.99957z" p-id="6633" fill="#ffffff"></path></svg>
            </div>
            <div class="title">训练项目编辑</div>
            <div class="placeholder"></div>
        </div>
    </div>
</template>
<script>
export default {
    setup(){},
    methods:{
        backPage() {
            history.back();
        }
    }
}
</script>
<style lang="scss" scoped>
.headerStyle{
    height: 44px;
    background:#8B64F1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-left: 18px;
    .title{
        color: #ffffff;
        font-size: 18px;
    }
    .placeholder{
        width: 40px;
    }
}
</style>