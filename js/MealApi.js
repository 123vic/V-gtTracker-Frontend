const MealApi = {
    url: 'https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/Meal',

    headers() {
        const token = sessionStorage.getItem('jwtToken')
        return token ? { Authorization: 'Bearer ' + token } : {}
    },

    isLoggedIn() {
        return !!sessionStorage.getItem('jwtToken')
        
    },

    getAll() {
        return axios.get(this.url, { headers: this.headers() }).then(r => r.data)
    },

    create(meal) {
        return axios.post(this.url, meal, { headers: this.headers() })
    },

    update(id, meal) {
        return axios.put(this.url + '/' + id, meal, { headers: this.headers() })
    },

    remove(id) {
        return axios.delete(this.url + '/' + id, { headers: this.headers() })
    }
}