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
    <a class="vt-logo" href="./index.html" aria-label="Gå til forsiden">
      <img src="./images/logo.svg" alt="VægtTracker logo">
    </a>

    <div class="vt-dropdown">
      <button class="vt-link" @click="profilOpen = !profilOpen">Brugerprofil ▾</button>
      <div class="vt-menu" v-if="profilOpen">
        <button class="vt-link" @click="go('profil')">Min profil</button>
        <button class="vt-link" @click="go('historik')">Historik</button>
      </div>
    </div>

    <a class="vt-link" href="./calculator.html">Beregner</a>
    <span class="vt-title">VægtTracker</span>
    <button class="vt-link" @click="go('indstillinger')">Indstillinger</button>
    <button class="vt-btn"><a class="vt-link" href="./OpretProfil.html">Opret bruger</a></button>
    <button class="vt-btn" @click="go('login')">Log ind</button>
  </header>
  `
})
