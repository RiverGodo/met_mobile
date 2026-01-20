import Vue from 'vue'
import Vuex from 'vuex'
import user from './module/user'
import project from './module/project'
import main from './main'
import deplovDev from '_conf/deplovDev'
Vue.use(Vuex)
export default new Vuex.Store({
  strict: deplovDev == 'local',
  ...main,
  modules: {
    user,
    project
  }
})
