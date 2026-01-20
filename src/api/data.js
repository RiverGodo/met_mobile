import axios from '@/libs/api.request'

//获取列表数据
export const getTableData = () => {
  return axios.request({
    url: 'get_table_data',
    method: 'get'
  })
}

