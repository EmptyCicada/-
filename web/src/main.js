import Vue from 'vue'
import App from './App.vue'

import './assets/scss/style.scss'
import router from './router'

import './assets/iconfont/iconfont.css'

// 引入 vue-awesome-swiper
import VueAwesomeSwiper from 'vue-awesome-swiper'

// 引入 swiper 样式（Vue 2 版本）
import 'swiper/css/swiper.css'

Vue.use(VueAwesomeSwiper)

import BaseCard from './components/BaseCard.vue'

Vue.component('BaseCard', BaseCard)

import ListCard from './components/ListCard.vue'

Vue.component('ListCard', ListCard)

import axios from 'axios'

Vue.prototype.$http = axios.create({
  baseURL: process.env.VUE_APP_BASE_URL || '/web/api',
  // baseURL: 'http://localhost:3000/web/api'
})

Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')