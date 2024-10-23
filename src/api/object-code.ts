import { http } from '@/utils/request'

export function authCode(version: string, objectCode: string) {
  return http.get(`/qrcode/object-code/auth/${version}/${objectCode}`)
}

// 获取物流码查询操作记录
export function fetchQueryLog(param: object) {
  return http.post('/qrcode/trace-code/query-log/', param)
}

// 获取物流码关联的客户信息
export function fetchCustInfo(param: object) {
  return http.post('/qrcode/trace-code/code-cust-info/', param)
}
