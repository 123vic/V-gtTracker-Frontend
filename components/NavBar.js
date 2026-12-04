app.component('NavBar', {
  emits: ['navigate'],

  data() {
    return {
      profilOpen: false,
      username: sessionStorage.getItem('currentUsername') || ''
    };
  },

  methods: {
    go(page) {
      this.profilOpen = false;
      this.$emit('navigate', page);
    }
  },

  template: /*html*/ `
    <header class="vt-nav">
      <button
        class="vt-btn"
        @click="$GoToPage('index.html')"
        aria-label="Gå til forsiden"
      >
        <img src="./images/logo.svg" alt="VægtTracker logo">
      </button>

      <div v-if="username" class="vt-dropdown">
        <button class="vt-link" @click="profilOpen = !profilOpen">
          Brugerprofil ▾
        </button>

        <div v-if="profilOpen" class="vt-menu">
          <button class="vt-link" @click="$GoToPage('minprofil.html')">Min profil</button>
          <button class="vt-link" @click="go('historik')">Historik</button>
        </div>
      </div>

      <button class="vt-btn" @click="$GoToPage('calculator.html')">
        Beregner
      </button>

      <span class="vt-title">VægtTracker</span>

      <button class="vt-link" @click="go('indstillinger')">
        Indstillinger
      </button>

      <button v-if="!username" class="vt-btn" @click="$GoToPage('OpretProfil.html')">
        Opret bruger
      </button>

      <span v-if="username">{{ username }}</span>

      <login-logout
        @login-success="username = $event"
        @logout="username = ''"
      ></login-logout>
    </header>
  `
});