import { http } from '@/utils/request'

export const authCode = (version: string, objectCode: string) => http.get(`/qrcode/object-code/auth/${version}/${objectCode}`)

// 获取物流码查询操作记录
export const fetchQueryLog = (traceCode: string, geoInfo: any = {}) => http.post('/qrcode/trace-code/query-log/', { traceCode, geoInfo })

// 获取物流码关联的客户信息
export const fetchCustInfo = (traceCode: string) => http.post('/qrcode/trace-code/code-cust-info/', { traceCode })

// 获取物流码关联的分销客户信息
export const fetchDistCustInfo = (info: any) => http.get('https://d.seawaysbio.com/api/distribution/distInfo', { params: { ...info } })
