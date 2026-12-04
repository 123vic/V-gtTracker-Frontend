app.component('calculator', {
    props: {
        weight: {
            type: Number,
            default: 0
        },
        caloriesPer100g: {
            type: Number,
            default: 0
        },
        protein: {
            type: Number,
            default: 0
        },
        fat: {
            type: Number,
            default: 0
        },
        carbohydrate: {
            type: Number,
            default: 0
        }
    },

    emits: [
    'total-kcal-updated',
    'total-fat-updated',
    'total-protein-updated',
    'total-carbohydrate-updated'
    ],

    computed: {
        totalKcal() {
            return this.weight * this.caloriesPer100g / 100;
            
        },
        totalFat() {
            return this.weight * this.fat / 100;
            
        },
        totalProtein() {
            return this.weight * this.protein / 100;
        },
        totalCarbohydrate() {
            a = this.weight * this.carbohydrate / 100;
            return a;
        },
            
        },

watch: {
    totalKcal: { immediate: true, handler(value) { this.$emit('total-kcal-updated', value) } },
    totalFat: { immediate: true, handler(value) { this.$emit('total-fat-updated', value) } },
    totalProtein: { immediate: true, handler(value) { this.$emit('total-protein-updated', value) } },
    totalCarbohydrate: { immediate: true, handler(value) { this.$emit('total-carbohydrate-updated', value) } }
},

template: /*html*/ `
  <div class="text-center my-2">
    <h6>Næring for {{ Number(weight).toFixed(0) }} g</h6>
    <div id="live-kcal">Kcal: {{ totalKcal.toFixed(0) }}</div>
    <div>Protein: {{ totalProtein.toFixed(1) }} g</div>
    <div>Kulhydrat: {{ totalCarbohydrate.toFixed(1) }} g</div>
    <div>Fedt: {{ totalFat.toFixed(1) }} g</div>
  </div>
`
});