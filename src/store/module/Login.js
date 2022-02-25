import request from '@/plugin/request/index.js'
const Login = {
    namespaced: true,
    state: {},
    mutations: {},
    actions: {
        //登录
        async Authenticate({state},payload){
            // let rep = await request.post('/api/TokenAuth/Authenticate',payload.data)
            // return rep
            let req = await request.post('/api/TokenAuth/Authenticate',payload.data)
            return req
        }
    }
}
export default Login