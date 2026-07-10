import axios from 'axios'
import Vue from 'vue'
import { Message } from 'element-ui'
import router from '@/router'

Vue.use.$message = Message

const http = axios.create({
  baseURL: process.env.VUE_APP_BASE_URL || '/admin/api',
  // baseURL: 'http://localhost:3000/admin/api',
  timeout: 10000,
})

http.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    } else {
      config.headers.Authorization = ''
    }
    return config
  },
  err => {
    return Promise.reject(err)
  }
)


http.interceptors.response.use(
  res => {
    const token = localStorage.getItem('token')
    if (token) {
      res.headers.Authorization = `Bearer ${token}`
    } else {
      res.headers.Authorization = ''
    }
    return res
  },
  err => {
    console.log(err)

    if (err.code === 'ECONNABORTED' && err.message.includes('timeout')) {
      Vue.prototype.$message({
        message: '请求超时，请检查服务器是否正常运行',
        type: 'error'
      })
      return Promise.reject(err)
    }

    if (err.response) {
      if (err.response.data.message) {
        Vue.prototype.$message({
          message: err.response.data.message,
          type: 'error'
        })
      }
      if (err.response.status === 401) {
        localStorage.removeItem('token')
        router.push('/login')
      }
    } else {
      Vue.prototype.$message({
        message: '网络异常，请检查网络连接',
        type: 'error'
      })
    }

    return Promise.reject(err)
  }
)

export default http