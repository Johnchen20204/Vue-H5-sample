import axios, { type AxiosRequestConfig } from 'axios';
// import { Message, MessageBox } from 'element-ui'
// import { UserModule } from '@/store/modules/user'

const service = axios.create({
  // baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
  baseURL:"/api", 
  timeout: 5000
  // withCredentials: true // send cookies when cross-domain requests
})

// Request interceptors
service.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    Promise.reject(error)
  }
)


// Response interceptors
service.interceptors.response.use(
  (response) => {
      // apiData 是 api 返回的数据
      const apiData = response.data
      // 二进制数据则直接返回
      const responseType = response.request?.responseType
      if (responseType === "blob" || responseType === "arraybuffer") return apiData

      const code = apiData.code

      // 如果没有 code, 代表这不是项目后端开发的 api
      if (code === undefined) {
        // Todo:提示
        // ElMessage.error("非本系统的接口")
        return Promise.reject(new Error("非本系统的接口"))
      }

    if (code !== 0) {
      return Promise.reject(new Error(apiData?.message || 'Error'))
    } else {
      return apiData?.result || apiData
    }
  },
  (error) => {
    // Message({
    //   message: error.message,
    //   type: 'error',
    //   duration: 5 * 1000
    // })
    return Promise.reject(error)
  }
)

export const http = {
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.get(url, config);
  },

  post<T = any>(url: string, data?: object, config?: AxiosRequestConfig): Promise<T> {
    return service.post(url, data, config);
  },

  put<T = any>(url: string, data?: object, config?: AxiosRequestConfig): Promise<T> {
    return service.put(url, data, config);
  },

  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return service.delete(url, config);
  },
};


export default service