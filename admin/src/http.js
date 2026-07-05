import axios from 'axios'
import Vue from 'vue'
import { Message } from 'element-ui'
import router from '@/router'

Vue.use.$message = Message

const http = axios.create({
  baseURL: 'http://localhost:3000/admin/api',
  timeout: 5000,
})

http.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }else{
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
    }else{
      res.headers.Authorization = ''
    }
    return res
  },
  err => {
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
    return Promise.reject(err)
  }
)

export default http