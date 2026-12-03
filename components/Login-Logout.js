app.component('LoginLogout', {
  data() {

    return {
     showLoginModal: false,
      email: '',
      password: '',
      errorMessage: ''
    }},
template: /*html*/ `
 <button class="vt-btn" @click="showLoginModal = true">Log ind</button>

     <div
    v-if="showLoginModal"
    class="modal-backdrop-custom"
    @click.self="showLoginModal = false"
  >
<div class="modal-box login-modal">
      <button class="close-button" @click="showLoginModal = false">×</button>

      <h2>Log ind</h2>

<form @submit.prevent="login">
  <label for="login-email">E-mail</label>
  <input id="login-email" v-model="email" type="email" required>

  <label for="login-password">Adgangskode</label>
  <input id="login-password" v-model="password" type="password" required>

 <button class="login-submit" type="submit">Log ind</button>
</form>
    </div>
</div>
`,
methods: {
    login() {
      axios.post('http://localhost:5109/api/Auth/login', {
        email: this.email,
        password: this.password
        })
        
        .then(response => {
          const token = response.data.token;
          sessionStorage.setItem('jwtToken', token);
          this.showLoginModal = false;
          this.errorMessage = '';
            this.$emit('login-success');
        })
        .catch(error => {
          this.errorMessage = 'Ugyldig e-mail eller adgangskode.';
        });
    }
  }
});

