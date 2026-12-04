app.component('SavedMeals', {
  props: {
    savedMeals: { type: Array, required: true }
  },
  emits: ['delete-meal', 'edit-meal'],

  computed: {
    groups() {
      const groups = []
      this.savedMeals.forEach((meal, index) => {
        let label = 'Tidligere'
        if (meal.date) {
          const d = new Date(meal.date)
          const weekday = d.toLocaleDateString('da-DK', { weekday: 'long' })
          label = weekday.charAt(0).toUpperCase() + weekday.slice(1) +
          ' ' + d.getDate() + '-' + (d.getMonth() + 1)
        }
        let group = groups.find(g => g.label === label)
        if (!group) {
          group = { label: label, meals: [] }
          groups.push(group)
        }
        group.meals.push({ meal: meal, index: index })
      })
      return groups
    }
  },

  template: /*html*/ `
  <div class="hist-panel">
    <h4 class="hist-title">Måltid/Historik</h4>

    <p v-if="!savedMeals.length" class="text-center text-muted">Ingen gemte måltider endnu</p>

    <div v-for="group in groups" :key="group.label">
      <h3 class="hist-day">{{ group.label }}</h3>

      <template v-for="(entry, i) in group.meals" :key="entry.index">
        <div class="hist-meal">

          <div class="hist-name-col">
            <div class="hist-name">{{ entry.meal.name }}</div>
            <div class="hist-actions">
            <button class="btn-edit" @click="$emit('edit-meal', entry.meal.id)">Rediger</button>
            <button class="btn-delete" @click="$emit('delete-meal', entry.meal.id)">Slet</button>
            </div>
          </div>

          <div class="hist-card">
            <h6>Ingredienser</h6>
            <div class="hist-row" v-for="(item, n) in entry.meal.items" :key="n">
              <span>{{ item.name }}</span>
              <span>{{ Number(item.grams).toFixed(0) }}g</span>
            </div>
          </div>

          <div class="hist-card" v-if="entry.meal.totals">
            <h6>Næringsinformation</h6>
            <div class="hist-nutri">
              <small>Kalorier</small>
              <div>{{ entry.meal.totals.kcal.toFixed(0) }}</div>
              <small>Protein</small>
              <div>{{ entry.meal.totals.protein.toFixed(1) }}</div>
              <small>Kulhydrat</small>
              <div>{{ entry.meal.totals.carbs.toFixed(1) }}</div>
              <small>Fedt</small>
              <div>{{ entry.meal.totals.fat.toFixed(1) }}</div>
            </div>
          </div>

        </div>
        <hr class="hist-sep" v-if="i < group.meals.length - 1">
      </template>
    </div>
  </div>
  `
})