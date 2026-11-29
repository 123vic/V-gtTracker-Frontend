app.component('Meal', {
props: {
    meals: {
      type: Array,
      required: true
    },
    totals: {
      type: Object,
      required: true
    },
  },
  template:
  /*html*/
  `
  <div class="card card-olive mb-3">
    <div class="card-body">
      <h4 class="card-title">Min tallerken</h4>
    </div>

    <ul class="list-group list-group-flush" v-if="meals.length">
      <li class="list-group-item" v-for="(item, index) in meals" :key="index">
        {{ item.name }} – {{ item.grams.toFixed(0) }} g
      </li>

      <li class="list-group-item font-weight-bold">
        <div>Total vægt: {{ totals.grams.toFixed(0) }} g</div>
        <div>Kcal: {{ totals.kcal.toFixed(0) }}</div>
        <div>Protein: {{ totals.protein.toFixed(1) }} g</div>
        <div>Kulhydrat: {{ totals.carbs.toFixed(1) }} g</div>
        <div>Fedt: {{ totals.fat.toFixed(1) }} g</div>
      </li>
    </ul>
  </div>
  `
})