const purchases = [
    { title: "Хлеб", price: 2, category: "еда" },
    { title: "Кроссовки", price: 80, category: "одежда" },
    { title: "Кофе", price: 4, category: "еда" },
    { title: "Куртка", price: 120, category: "одежда" },
    { title: "Билет в кино", price: 9, category: "развлечения" },
]
/*
const coffe = purchases.find(item => item.title === "Кофе");
console.log(coffe)
const party = purchases.some(item => item.category === "развлечения");
console.log(party)
const less200 = purchases.every(item => item.price < 200);
console.log(less200)

const newpurchases = [...purchases]
console.log(newpurchases.sort((a, b) => a.price - b.price))
console.log(newpurchases.sort((a, b) => b.price - a.price))
console.log(newpurchases.sort((a, b) => a.title.localeCompare(b.title))) */
/*Названия покупок дороже 5 евро, расставленные от дешёвых к дорогим.
Названия трёх самых дорогих покупок. Подсказка: отсортируй от дорогих к дешёвым и возьми первые три.
Строки вида "Хлеб - 2 евро" только для еды, по алфавиту. */

const more5 = purchases
    .filter(item => item.price > 5)
    .map(item => item.title)
    .sort((a,b) => a.localeCompare(b))
console.log(more5)