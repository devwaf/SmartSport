import { createApp } from 'vue'
import Vant from 'vant'
import 'vant/lib/index.css'
import 'amfe-flexible'
import App from './App.vue'
import router from './route/index.js'

import SvgIcon from './components/svgIcon/svgIcon.vue'
import Empty from './components/empty/empty.vue'
import './icons/icon'
import './permission'
import store from './store'

const app = createApp(App)
app.use(router)
app.use(store)
app.use(Vant)
app.component("SvgIcon",SvgIcon)
app.component("Empty",Empty)

app.mount('#app')