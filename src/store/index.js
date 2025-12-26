import { createStore } from 'vuex'
import vuex from 'vuex'
import vue from 'vue'
import getters from './getters'
// vue.use(vuex)
// createStore.use(vuex)
import SportHistory from './module/SportHistory'
import Login from './module/Login'
const store = new vuex.Store({
    state:{
        baseURL:'http://127.0.0.1:9020'
    },
    modules:{
        SportHistory,
        Login
    },
    getters
})
export default store