import request from '@/plugin/request/index.js'
const Login = {
    namespaced: true,
    state: {},
    mutations: {},
    actions: {
        //登录
        async Authenticate({state},payload){
            let req = await request.post('/api/TokenAuth/Authenticate',payload.data)
            return req
        },
        // 退出登录
        async LogOut({state},payload){
            let req = await request.post('/api/TokenAuth/LogOut',payload.data)
            return req
        },
    }
}
export default Login