export const Video = (function(){
    let _video = null
    let config = {
        position:0,
        autoPlay:false,
        loopPay:false
    }
    const initVideo = (id,option={})=>{
        _video =  document.getElementById(id)
        Object.assign(config,option)
        listenVideoEvent()
        if(config.autoPlay){

        }
    }

    let isPlay = false
    const playVideo = ()=>{
        if(isPlay) return
        isPlay = true
        _video.play()
    }

    const listenVideoEvent = ()=>{
        _video.addEventListener("progress",()=>{
            
        })
    }

    return {
        initVideo,

    }
})()