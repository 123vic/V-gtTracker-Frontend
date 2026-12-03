const app = Vue.createApp({
    data() {
        return {
            intro: 'VægtTracker',
            barcode: '',
            weight: 0.0,
            caloriesPer100g: 0.0,
            protein: 0.0,
            fat: 0.0,
            carbohydrate: 0.0,
            productInfo: null,
            totalKcal: 0.0,
            totalFat: 0.0,
            totalProtein: 0.0,
            totalCarbohydrate: 0.0,
            meal: [],
            mealName: '',
            savedMeals: JSON.parse(localStorage.getItem('savedMeals') || '[]'),
            confirmShow: false,
            confirmMessage: '',
            pendingDelete: null,
            editingIndex: null,
        }
    },
    methods: {
        myMethod(){

    },
        recieveBarcode(barcodeId){
        this.barcode = barcodeId
        console.log(this.barcode)
    },
        mymethod() {
        },
        updateWeight(newWeight) {
            console.log('Weight updated:', newWeight);
            // You can perform additional actions here, such as updating the UI or making API calls.
            this.weight = newWeight;
        },
        updateproductInfo(ingredient) {
            console.log('Product info updated:', ingredient);
            // You can perform additional actions here, such as updating the UI or making API calls.
            this.productInfo = ingredient
            this.caloriesPer100g = ingredient.caloriesPer100g
            this.protein = ingredient.proteinPer100g
            this.fat = ingredient.fedtPer100g
            this.carbohydrate = ingredient.kulhydratPer100g
        },
        updateTotalKcal(newTotalKcal) {
            console.log('Total Kcal updated:', newTotalKcal);
            this.totalKcal = newTotalKcal;
        },
        updateTotalFat(newTotalFat) {
            console.log('Total Fat updated:', newTotalFat);
            this.totalFat = newTotalFat;
        },
        updateTotalProtein(newTotalProtein) {
            console.log('Total Protein updated:', newTotalProtein);
            this.totalProtein = newTotalProtein;
        },
        updateTotalCarbohydrate(newTotalCarbohydrate) {
            console.log('Total Carbohydrate updated:', newTotalCarbohydrate);
            this.totalCarbohydrate = newTotalCarbohydrate;
        },
        addToMeal() {
           if (!this.productInfo) return

           this.meal.push({
             name: this.productInfo.name,
             grams: Number(this.weight),
             kcal: Number(this.totalKcal),
             fat: Number(this.totalFat),
             protein: Number(this.totalProtein),
             carbs: Number(this.totalCarbohydrate)
        })
          },
          saveMeal() {
            if (!this.mealName.trim() || this.meal.length === 0) return

            const mealData = {
                name: this.mealName.trim(),
                date: this.editingIndex !== null
                ? (this.savedMeals[this.editingIndex].date || new Date().toISOString())
                : new Date().toISOString(),
                items: this.meal.map(item => ({ ...item })),
                totals: { ...this.SumPlate }
            }

            if (this.editingIndex !== null) {
                this.savedMeals.splice(this.editingIndex, 1, mealData)   
                this.editingIndex = null
                } else {
                    this.savedMeals.push(mealData)                           
                    }

                    this.mealName = ''
                    this.meal = []
                },
        removeIngredient(index) {
            const item = this.meal[index]
            if (!item) return
            this.confirmMessage = 'Vil du slette "' + item.name + '" fra tallerkenen?'
            this.pendingDelete = { type: 'ingredient', index: index }
            this.confirmShow = true
        },
        deleteSavedMeal(index) {
            const saved = this.savedMeals[index]
            if (!saved) return
            this.confirmMessage = 'Vil du slette måltidet "' + saved.name + '"?'
            this.pendingDelete = { type: 'meal', index: index }
            this.confirmShow = true
        },
        confirmDelete() {
            if (this.pendingDelete) {
                if (this.pendingDelete.type === 'ingredient') {
                    this.meal.splice(this.pendingDelete.index, 1)
                } else {
                    this.savedMeals.splice(this.pendingDelete.index, 1)
                }
            }
            this.cancelDelete()
        },
        cancelDelete() {
            this.confirmShow = false
            this.pendingDelete = null
            this.confirmMessage = ''
        },
        editSavedMeal(index) {
            const saved = this.savedMeals[index]
            if (!saved) return
            this.mealName = saved.name
            this.meal = saved.items.map(item => ({ ...item }))
            this.editingIndex = index
        },
        cancelEdit() {
            this.mealName = ''
            this.meal = []
            this.editingIndex = null
        }
    
    },
    computed: {
        myComputed() {
            return ''
        },
        SumPlate() {
            return this.meal.reduce((sum, item) => {
                return {
                    grams: sum.grams + item.grams,
                    kcal: sum.kcal + item.kcal,
                    fat: sum.fat + item.fat,
                    protein: sum.protein + item.protein,
                    carbs: sum.carbs + item.carbs
                }
            }, { grams: 0, kcal: 0, fat: 0, protein: 0, carbs: 0 })
        }
    },
        watch: {
        savedMeals: {
            deep: true,
            handler(value) {
                localStorage.setItem('savedMeals', JSON.stringify(value))
            }
        }
    },

    created() {
              const idx = localStorage.getItem('editMealIndex')
              if (idx !== null) {
                localStorage.removeItem('editMealIndex')
                this.editSavedMeal(Number(idx))
            }
        }
    }
);
app.config.globalProperties.$GoToPage = function (pagename) {
        return window.location.href=pagename
};
