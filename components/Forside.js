app.component('Forside', {
  emits: ['navigate'],
  template: /*html*/ `
  <main class="vt-home">
    <section class="vt-hero">
      <img class="vt-image" src="./images/forside.jpg" alt="Skål med friske grøntsager">
      <div class="vt-cta">
        <h1 class="vt-heading">Beregn dit måltid</h1>
        <button class="vt-btn vt-btn-large" @click="$emit('navigate', 'calculator')">Beregn</button>
      </div>
    </section>

    <section class="vt-info">
      <h4>Information om applikationen</h4>
      <p>Vælg en fødevare, læg den på vægten, og se kalorier og næringsindhold for dit måltid.</p>
    </section>

    <div class="vt-actions">
      <button class="vt-btn vt-btn-large vt-btn-filled" @click="$emit('navigate', 'login')">Log ind</button>
      <button class="vt-btn vt-btn-large" @click="$emit('navigate', 'opret')">Opret bruger</button>
    </div>
  </main>
  `
})
