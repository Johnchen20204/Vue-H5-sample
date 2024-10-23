import './assets/main.css'
import './assets/iconfont/iconfont.css'
import './assets/iconfont/iconfont.js'

import { createApp } from 'vue'
import './utils/rem';
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

app.mount('#app')
