app.component('Inhold', {
  emits: ['product-info', 'add-to-meal'],
  props: {
    barcode: {
      type: String,
      default: ''
    },
  },
  data() {
    return {
      ingrediens: null
    }
  },
  watch: {
    barcode: {
      immediate: true,
      handler(newValue) {
        if (newValue && newValue.length >= 8) {
          this.getByBarcode()
        }
      }
    }
  },
  methods: {
    getByBarcode() {
      axios.get(`https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/Ingrediens/barcode/${this.barcode}`)
        .then(response => {
          this.ingrediens = response.data
          this.$emit('product-info', this.ingrediens)
        })
        .catch(error => {
          this.ingrediens = null
          if (error.response && error.response.status === 404) {
            console.error('Produktet blev ikke fundet')
          } else if (error.response && error.response.status === 400) {
            console.error('Ugyldig stregkode')
          } else {
            console.error('Failed to get ingrediens:', error)
          } 
        });
    },
        
    addToMeal() {
      if (this.ingrediens) {
        this.$emit('add-to-meal', this.ingrediens)
      }
    }
  },
  template:
  /*html*/
  `
<div class="inhold-row" v-if="ingrediens">
  <div class="inhold-box">
    <h5 class="plate-header">Indholdsinformation</h5>
    <div class="plate-list">
      <div class="plate-row">
        <span class="plate-name">Kcal pr. 100 g</span>
        <span class="plate-grams">{{ ingrediens.caloriesPer100g }}</span>
      </div>
      <div class="plate-row">
        <span class="plate-name">Protein</span>
        <span class="plate-grams">{{ ingrediens.proteinPer100g }} g</span>
      </div>
      <div class="plate-row">
        <span class="plate-name">Kulhydrat</span>
        <span class="plate-grams">{{ ingrediens.kulhydratPer100g }} g</span>
      </div>
      <div class="plate-row">
        <span class="plate-name">Fedt</span>
        <span class="plate-grams">{{ ingrediens.fedtPer100g }} g</span>
      </div>
    </div>
  </div>

  <button class="btn-add" @click="addToMeal">Tilføj til tallerken</button>
</div>
  `
})