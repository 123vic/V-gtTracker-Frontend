const MealStorage = {
    toBody(name, items) {
        return {
            name: name.trim(),
            date: new Date().toISOString(),
            items: items.map(i => ({
                name: i.name, grams: i.grams, kcal: i.kcal,
                protein: i.protein, carbs: i.carbs, fat: i.fat
            }))
        }
    },
    totals(meal) {
        return meal.items.reduce((s, i) => ({
            kcal: s.kcal + i.kcal, protein: s.protein + i.protein,
            carbs: s.carbs + i.carbs, fat: s.fat + i.fat
        }), { kcal: 0, protein: 0, carbs: 0, fat: 0 })
    }
}