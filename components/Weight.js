app.component('Weight', {
  emits: ['weight-updated'],
  data() {
    return { live: false, timer: null }
  },
  methods: {
    readWeight() {
      axios.get('https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/Weight')
        .then(response => {
          if (this.live) this.$emit('weight-updated', response.data)
        })
        .catch(error => console.log(error))
    },
    toggleLive() {
      this.live = !this.live
      clearInterval(this.timer)
      if (this.live) this.timer = setInterval(this.readWeight, 1000)
    }
  },
  template: /*html*/ `
    <button @click="toggleLive">{{ live ? 'Stop vægt' : 'Start vægt' }}</button>
  `
})