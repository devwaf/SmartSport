import { createApp } from 'vue'
import Vant from 'vant'
import 'vant/lib/index.css'
import 'amfe-flexible'
import App from './App.vue'
import router from './route/index.js'

import SvgIcon from './components/svgIcon/svgIcon.vue'
import './icons/icon'
// import Vue from 'vue'
import Mui from 'vue-awesome-mui';

const app = createApp(App)
app.use(router)
app.use(Vant)
app.component("SvgIcon",SvgIcon)

app.mount('#app')
// Vue.use(Mui);
app.use(Mui)