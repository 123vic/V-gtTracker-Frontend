const app = Vue.createApp({
    data() {
        return {
            savedMeals: JSON.parse(localStorage.getItem('savedMeals') || '[]'),
            confirmShow: false,
            confirmMessage: '',
            pendingIndex: null
        }
    },
    methods: {
        deleteSavedMeal(index) {
            const saved = this.savedMeals[index]
            if (!saved) return
            this.confirmMessage = 'Vil du slette måltidet "' + saved.name + '"?'
            this.pendingIndex = index
            this.confirmShow = true
        },
        confirmDelete() {
            if (this.pendingIndex !== null) {
                this.savedMeals.splice(this.pendingIndex, 1)
                localStorage.setItem('savedMeals', JSON.stringify(this.savedMeals))
            }
            this.cancelDelete()
        },
        cancelDelete() {
            this.confirmShow = false
            this.pendingIndex = null
            this.confirmMessage = ''
        },
        editSavedMeal(index) {
            localStorage.setItem('editMealIndex', index)
            window.location.href = 'calculator.html'
        }
    }
});

app.config.globalProperties.$GoToPage = function (pagename) {
    window.location.href = pagename
};