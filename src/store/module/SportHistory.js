import request from '@/plugin/request/index.js'
const SportHistory = {
    namespaced: true,
    state: {},
    mutations:{},
    actions:{
        async getAllSportHistory({state},payload) {
            let req = await request.get(`/api/services/app/SportHistory/GetAllSportHistory`,payload.data)
            return req
        }
    }
}
export default SportHistory