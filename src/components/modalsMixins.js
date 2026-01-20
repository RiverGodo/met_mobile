import modals from '_c/modals.vue'
export default {
    components: { modals },
    data() {
      return {
        message: '',
        btnText: '',
        show: false
      };
    },
    methods: {
        closeModal(){
           this.show = false
        }
    }
  };