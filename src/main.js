import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from "./router";

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { fab } from '@fortawesome/free-brands-svg-icons'

import '@fortawesome/fontawesome-svg-core/styles.css'
import { config } from '@fortawesome/fontawesome-svg-core'
config.autoAddCss = false

library.add(fab)

const app = createApp(App)

app.component('FontAwesomeIcon', FontAwesomeIcon)

app.use(router).mount('#app')
