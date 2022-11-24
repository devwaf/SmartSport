import request from '@/plugin/request/index.js'
import qs from 'qs'
const SportHistory = {
    namespaced: true,
    state: {},
    mutations:{},
    actions:{
        //展示运动历史
        async getAllSportHistory({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetAllSportHistory`,payload.data)
            return req
        },
        //今日运动
        async getTodaySports({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetTodaySports`,payload.data)
            return req
        },
        // 当前月运动次数与上月相比
        async getCurrentMonthCount({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetCurrentMonthCount`,payload.data)
            return req
        },
        // 获得我的训练项目
        async getAll({state},payload) {
            let req = await request.get(`/api/services/app/SportType/GetAll?${qs.stringify(payload.data)}`)
            return req
        },
        // 获得训练详情  
        async getSportDetail({state},payload) {
            let req = await request.get(`/api/services/app/SportType/Get?${qs.stringify(payload.data)}`)
            return req
        },
        //得到所有月数据
        async getAllMonthCount({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetAllMonthCount`,payload.data)
            return req
        },
        //修改训练任务
        async updateSportTrainingIntroduce({state},payload) {
            let req = await request.put(`/api/services/app/SportType/UpdateSportTrainingIntroduce`,payload.data)
            return req
        },
        // 获取历史记录
        async getSportHistoryVideo({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetSportHistoryVideo?${qs.stringify(payload.data)}`)
            return req
        },
        //获取项目类型名称
        async getSportTypeName({state},payload) {
            let req = await request.get(`/api/services/app/SportType/GetSportTypeName`,payload.data)
            return req
        },
        //文件上传
        async fileUpload({state},payload) {
            let req = await request.post(`/api/File/FileUpload`,payload.data)
            return req
        },
        //创建运动历史
        async createHistory({state},payload) {
            let req = await request.post(`/api/services/app/SportHistory/CreateHistory`,payload.data)
            return req
        },
        //得到运动详情
        async getSportHistoryById({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetSportHistoryById?${qs.stringify(payload.data)}`)
            return req
        },
        // 获取上传的视频
        async getUploadVideos({state},payload) {
            let req = await request.get(`/api/services/app/FileManagement/GetUploadVideos?${qs.stringify(payload.data)}`)
            return req
        },
        // 检测视频
        async inspectVideo({state},payload) {
            let req = await request.post(`/api/services/app/FileManagement/InspectVideo?${qs.stringify(payload.data)}`)
            return req
        },
        //保存数据
        async saveToHistory({state},payload) {
            let req = await request.post(`/api/services/app/FileManagement/SaveToHistory?${qs.stringify(payload.data)}`)
            return req
        },
        // 删除文件
        async deleteSportHistoryFile({},payload){
            let req = await request.delete(`/api/services/app/FileManagement/DeleteFile?${qs.stringify(payload.data)}`)
            return req
        },
        // 删除历史记录
        async deleteSportHistory({},payload){
            let req = await request.delete(`/api/services/app/SportHistory/DeletedSportHistory?${qs.stringify(payload.data)}`)
            return req
        },
        // 保存视频至临时检测表
        async saveToInspectVideo({},payload){
            let req = await request.post(`/api/services/app/FileManagement/SaveToInspectVideo?${qs.stringify(payload.data)}`)
            return req
        },
        // 获取检测视频列表
        async getInspectVideo({},payload){
            let req = await request.get(`/api/services/app/FileManagement/GetInspectVideo`)
            return req
        },
         // 删除视频至临时检测表
         async deleteInsepectVideo({},payload){
            let req = await request.delete(`/api/services/app/FileManagement/DeleteInsepectVideo?${qs.stringify(payload.data)}`)
            return req
        },
        // 删除视频至临时检测表
        async getInsepectVideoById({},payload){
            let req = await request.get(`/api/services/app/FileManagement/GetInsepectVideoById?${qs.stringify(payload.data)}`)
            return req
        },
        
    }
}
export default SportHistory