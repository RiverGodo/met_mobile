import deplovDev from '_conf/deplovDev'
const URL = window.location.href
const U2 = URL.split('.')[0]
console.log(deplovDev, URL, 'URL')
export default deplovDev == 'local' ? 'local' :  U2.split('//')[1]