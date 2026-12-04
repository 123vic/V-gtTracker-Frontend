app.component('Meal', {
  props: {
    meals: { type: Array, required: true },
    totals: { type: Object, required: true }
  },
  emits: ['remove-item', 'update-grams'],

  methods: {
    changeGrams(index, event) {
      const grams = Number(event.target.value)
      if (grams > 0) this.$emit('update-grams', { index, grams })
      else event.target.value = this.meals[index].grams.toFixed(0)
    }
  },

  template: /*html*/ `
  <div class="plate">
    <h4 class="plate-header">Min tallerken</h4>

    <div class="plate-list" v-if="meals.length">
      <div class="plate-row" v-for="(item, index) in meals" :key="index">
        <div class="plate-name">
          {{ item.name }}
          <small class="text-muted d-block">
            {{ item.kcal.toFixed(0) }} kcal ·
            P {{ item.protein.toFixed(1) }} ·
            K {{ item.carbs.toFixed(1) }} ·
            F {{ item.fat.toFixed(1) }}
          </small>
        </div>
        <div class="plate-actions">
          <input type="number" min="1" class="plate-input" style="width: 80px"
                 :value="item.grams.toFixed(0)" @change="changeGrams(index, $event)"> g
          <button class="btn-delete" @click="$emit('remove-item', index)">Slet</button>
        </div>
      </div>
    </div>
    <p v-else class="text-center text-muted">Tallerkenen er tom</p>

    <hr class="plate-line">

    <div class="plate-info">
      <h6>Måltidsinformation</h6>
      <div>Total vægt: {{ totals.grams.toFixed(0) }} g</div>
      <div>Kcal: {{ totals.kcal.toFixed(0) }}</div>
      <div>Protein: {{ totals.protein.toFixed(1) }} g</div>
      <div>Kulhydrat: {{ totals.carbs.toFixed(1) }} g</div>
      <div>Fedt: {{ totals.fat.toFixed(1) }} g</div>
    </div>
  </div>
  `
})