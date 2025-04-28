import axios, { type AxiosRequestConfig } from 'axios';

const service = axios.create({
  baseURL: "/h5/api",
  timeout: 5000
})

service.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
)

service.interceptors.response.use(
  (response) => {
    const apiData = response.data
    // 二进制数据直接返回
    const responseType = response.request?.responseType
    if (responseType === "blob" || responseType === "arraybuffer") return apiData

    const code = apiData.code

    if (code === undefined) {
      return Promise.reject(new Error("非本系统的接口"))
    }

    if (code !== 0) {
      return Promise.reject(new Error(apiData?.message || 'Error'))
    } else {
      return apiData?.result || apiData
    }
  },
  (error) => Promise.reject(error)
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
