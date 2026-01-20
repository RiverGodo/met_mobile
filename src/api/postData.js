import axios from '@/libs/api.request'
import { TOKEN_KEY } from '@/libs/util'
import Cookies from 'js-cookie'
let method = 'post'

export default (url, data) => {
  return axios.request({
    url: url,
    data: { token: Cookies.get(TOKEN_KEY), ...data },
    method
  })
}
