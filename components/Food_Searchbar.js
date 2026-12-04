app.component('Foodsearchbar', {
  emits: ['barcode'],
  data() {
    return { searchterm: '', results: [], timer: null }
  },
  watch: {
    searchterm(value) {
      clearTimeout(this.timer)
      if (value.trim().length < 1) {
        this.results = []
        return
      }
      this.timer = setTimeout(this.search, 300)
    }
  },
  methods: {
    search() {
      const term = this.searchterm.trim()
      axios.get('https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/SimpleIngredient/search', { params: { term } })
        .then(response => {
          if (term === this.searchterm.trim()) this.results = response.data
        })
        .catch(error => console.error('Søgningen fejlede:', error))
    },
    select(food) {
      this.$emit('barcode', food.barcode.trim())
      this.searchterm = ''
      this.results = []
    }
  },
  template: /*html*/ `
  <div class="mb-3">
    <input id="ingredient-search" class="form-control" v-model="searchterm" placeholder="Indtast madvare">
    <div id="ingredient-results" class="list-group">
      <button type="button" class="list-group-item list-group-item-action"
        v-for="food in results" :key="food.barcode" @click="select(food)">
        {{ food.name }}
      </button>
    </div>
  </div>
  `
})