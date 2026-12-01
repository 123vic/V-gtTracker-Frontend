app.component('SavedMeals', {
  props: {
    savedMeals: { type: Array, required: true }
  },
emits: ['delete-meal', 'edit-meal'],
  template: /*html*/ `
  <div class="card card-olive mb-3">
    <div class="card-body">
      <h4 class="card-title">Gemte måltider</h4>
    </div>

    <ul class="list-group list-group-flush" v-if="savedMeals.length">
      <li class="list-group-item" v-for="(saved, index) in savedMeals" :key="index">
        <strong>{{ saved.name }}</strong>
        <div>
          {{ saved.totals.kcal.toFixed(0) }} kcal ·
          P {{ saved.totals.protein.toFixed(1) }} ·
          K {{ saved.totals.carbs.toFixed(1) }} ·
          F {{ saved.totals.fat.toFixed(1) }}
        </div>
        <button class="btn btn-edit" @click="$emit('edit-meal', index)">Rediger</button>
        <button class="btn btn-delete" @click="$emit('delete-meal', index)">Slet</button>
      </li>
    </ul>
  </div>
  `
})