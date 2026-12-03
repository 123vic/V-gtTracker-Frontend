app.component('LoginLogout', {
  data() {

    return {
     showLoginModal: false,
      email: '',
      password: '',
      errorMessage: '',
      isLoggedIn: !!sessionStorage.getItem('jwtToken')
    }},
template: /*html*/ `
 <button v-if="!isLoggedIn" class="vt-btn" @click="showLoginModal = true" >Log ind</button>
  <button v-else class="vt-btn" @click="Logout"> Log ud </button>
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

 <button class="login-submit" type="submit" @click="$LoginSucces">Log ind</button>
</form>
    </div>
</div>

<script src="js/main.js"></script>
`,
methods: {
    login() {
      axios.post('http://localhost:5109/api/Auth/login', {
        email: this.email,
        password: this.password
        })
        
        .then(response => {
          const token = response.data.token;
          const username = response.data.username
          const email = response.data.email
          sessionStorage.setItem('jwtToken', token);
          sessionStorage.setItem('currentUsername',username)
          sessionStorage.setItem('currentEmail', email)
          this.showLoginModal = false;
          this.errorMessage = '';
          this.isLoggedIn = true
          this.email = '',
          this.password=''
          console.log(response.data)

        })
        .catch(error => {
          this.errorMessage = 'Ugyldig e-mail eller adgangskode.';
        });
      if(this.isLoggedIn == true){

      }

    },
    Logout(){
      sessionStorage.removeItem('jwtToken')
      sessionStorage.removeItem('currentUsername')
      sessionStorage.removeItem('currentEmail')
      this.isLoggedIn = false;
      this.email = '',
      this.password=''
    }
  }
});

