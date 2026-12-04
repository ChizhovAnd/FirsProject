const purchases = [
    { title: "Хлеб", price: 2, category: "еда" },
    { title: "Кроссовки", price: 80, category: "одежда" },
    { title: "Кофе", price: 4, category: "еда" },
    { title: "Куртка", price: 120, category: "одежда" },
    { title: "Билет в кино", price: 9, category: "развлечения" },
]

console.log(purchases)
const cheap = purchases.filter(item => item.price < 10)
console.log(cheap)
const food = purchases.filter(item => item.category === "еда")
console.log(food)
const clothes100 = purchases.filter(item => (item.price > 100) && (item.category === "одежда"))
console.log(clothes100)