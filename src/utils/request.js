import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'

const baseURL = 'http://big-event-vue-api-t.itheima.net'

const instance = axios.create({
  //  基础地址，超时时间
  baseURL,
  timeout: 10000,
})

instance.interceptors.request.use(
  (config) => {
    //  携带token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = userStore.token
    }
    return config
  },
  (err) => Promise.reject(err),
)

instance.interceptors.response.use(
  (res) => {
    //  处理业务失败
    if (res.data.code === 0) {
      return res
    }
    ElMessage.error(res.data.message || '请求失败')
    return Promise.reject(res.data)
  },
  (err) => {
    //  处理401错误,跳转登录
    if (err.response?.status === 401) {
      router.push('login')
    }
    //默认错误
    ElMessage.error(err.response.data.message || '请求失败')
    return Promise.reject(err)
  },
)

export default instance
export { baseURL }
