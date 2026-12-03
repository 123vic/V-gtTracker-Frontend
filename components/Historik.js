const app = Vue.createApp({
    data() {
        return {
            savedMeals: [],
            isLoggedIn: MealApi.isLoggedIn(),
            confirmShow: false,
            confirmMessage: '',
            pendingId: null
        }
    },
    created() { if (this.isLoggedIn) this.loadMeals() },
    methods: {
        loadMeals() { MealApi.getAll().then(list => { this.savedMeals = list }) },
        deleteSavedMeal(id) {
            const saved = this.savedMeals.find(m => m.id === id)
            if (!saved) return
            this.confirmMessage = 'Vil du slette måltidet "' + saved.name + '"?'
            this.pendingId = id
            this.confirmShow = true
        },
        confirmDelete() {
            if (this.pendingId !== null) {
                MealApi.remove(this.pendingId).then(() => this.loadMeals())
            }
            this.cancelDelete()
        },
        cancelDelete() {
            this.confirmShow = false
            this.pendingId = null
            this.confirmMessage = ''
        },
        editSavedMeal(id) { window.location.href = 'calculator.html?edit=' + id }
    }
});
app.config.globalProperties.$GoToPage = p => { window.location.href = p }