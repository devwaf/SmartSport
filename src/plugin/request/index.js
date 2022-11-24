import axios from "axios";
// import store from "../../store";
import {
    Toast,
    Notify
  } from 'vant'
import router from "../../route";
import Login from "../../store/module/Login";
const baseURL = 'http://101.133.234.110:9020'
const request  = axios.create({
    baseURL,
    // withCredentials: true,
    timeout:1000000
})

// 请求拦截器
request.interceptors.request.use(
    config => {
        // store.getters.token
        if (localStorage.getItem('token')) {
            config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`
        }
        //后面加Token失效后返回登录页的判断
        else{
          router.push({name:'Login'})
        }
        return config
    },
    error => {
        console.log(error)
        return Promise.reject(error)
    }
)

// 响应拦截器
request.interceptors.response.use(
    response => {
      return logout(response)
    },
    error => {
      Toast.clear()
      if (error.code == 'ECONNABORTED' && error.message.indexOf('timeout') != -1) {
        Notify({
          message: '网络连接不可用',
          duration: 20000
        });
      }
      logout(error.response)
      return Promise.reject(error)
    }
  )

const logout = (response)=>{
  if(response.status && response.status == '401'){
    localStorage.clear();
    Notify({
      message: '登录过期，请重新登录！',
      duration: 20000
    });
    router.push({name:Login})
  }else{
      const res = response.data
      Notify.clear()
      return res
  }
}

  export default request;