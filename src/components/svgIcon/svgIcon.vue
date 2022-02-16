<template>
    <svg class="svg-icon" :class="svgClass" aria-hidden="true">
        <use :xlink:href="iconClass" />
    </svg>
</template>

<script>
import {ref} from 'vue'
export default {
    props:{
        iconName:{
            type:String,
        },
        svgClass:{
            type:String,
            default:""
        }
    },
    setup(props){
        let iconClass = ref(("#icon-" + props.iconName))
        // let svgClass = ref(props.svgClass)
        return {
            iconClass,
            // svgClass
        }
    }
}
</script>
<style lang="scss">
.svg-icon{
    width: 36px;
    height: 36px;
}
</style>