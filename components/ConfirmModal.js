app.component('ConfirmModal', {
  props: {
    show: { type: Boolean, default: false },
    title: { type: String, default: 'Er du sikker?' },
    message: { type: String, default: '' },
    confirmText: { type: String, default: 'Slet' },
    cancelText: { type: String, default: 'Annuller' }
  },
  emits: ['confirm', 'cancel'],

  template: /*html*/ `
  <div v-if="show"
       class="modal-backdrop-custom"
       @click.self="$emit('cancel')"
       @keyup.esc="$emit('cancel')">
    <div class="modal-box card">
      <div class="card-body">
        <h5 class="card-title">{{ title }}</h5>
        <p class="card-text">{{ message }}</p>
        <div class="d-flex justify-content-end">
          <button class="btn btn-secondary mr-2" @click="$emit('cancel')">{{ cancelText }}</button>
          <button class="btn btn-danger" @click="$emit('confirm')">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  </div>
  `
})