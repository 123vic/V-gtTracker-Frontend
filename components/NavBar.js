app.component('NavBar', {
  emits: ['navigate'],
  data() {
    return { profilOpen: false }
  },
  methods: {
    go(page) {
      this.profilOpen = false
      this.$emit('navigate', page)
    },
   GoToPage(pagename){
    window.location.href="{pagename}.html";
   }
  },
  template: /*html*/ `
  <header class="vt-nav">
    <button class="vt-logo" @click="go('home')" aria-label="Gå til forsiden">
      <img src="./images/logo.svg" alt="VægtTracker logo">
    </button>

    <div class="vt-dropdown">
      <button class="vt-link" @click="profilOpen = !profilOpen">Brugerprofil ▾</button>
      <div class="vt-menu" v-if="profilOpen">
        <button class="vt-link" @click="go('profil')">Min profil</button>
        <button class="vt-link" @click="go('historik')">Historik</button>
      </div>
    </div>

    <button class="vt-link" @click="go('calculator')">Beregner</button>
    <span class="vt-title">VægtTracker</span>
    <button class="vt-link" @click="go('indstillinger')">Indstillinger</button>
    <button class="vt-btn" @click="GoToPage('OpretProfil')">Opret bruger</button>
    <button class="vt-btn" @click="go('login')">Log ind</button>
  </header>
  `
})
