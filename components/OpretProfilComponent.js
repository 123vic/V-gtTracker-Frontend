app.component('opret-profil', {
template:
/*html*/
`
<div>
    <input v-model="Username" placeholder="Indtast brugernavn">
    <input v-model="Email" placeholder="Indtast email">
    <input v-model="Password">
    <input v-model="CheckPassword">
    <button @click="CreateUser"></button>
</div>
`,
data(){
        return {
            Username:'',
            Email:'',
            Password:'',
            CheckPassword:''
        }
    },
    methods: {
        CreateUser(){
            if(this.Password != this.CheckPassword){
                return 'kodeord matcher ikke'
            }

            axios
            .post('http://localhost:5109/api/User/CreateUser',{
                id: 0,
                name: this.Username,
                email: this.Email,
                password: this.Password
            })
            .then(response => {
                console.log(response.status)
            })
            
        }
    }
})