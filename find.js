const purchases = [
    { title: "Хлеб", price: 2, category: "еда" },
    { title: "Кроссовки", price: 80, category: "одежда" },
    { title: "Кофе", price: 4, category: "еда" },
    { title: "Куртка", price: 120, category: "одежда" },
    { title: "Билет в кино", price: 9, category: "развлечения" },
]

const bread = purchases.find(item => item.title === "Кофе");
console.log(bread)
const party = purchases.some(item => item.category === "развлечения");
console.log(party)
const less200 = purchases.every(item => item.price < 200);
console.log(less200)