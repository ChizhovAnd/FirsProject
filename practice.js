const purchases = [
    { title: "Хлеб", price: 2, category: "еда" },
    { title: "Кроссовки", price: 80, category: "одежда" },
    { title: "Кофе", price: 4, category: "еда" },
    { title: "Куртка", price: 120, category: "одежда" },
    { title: "Билет в кино", price: 9, category: "развлечения" },
]
const numbers = [3, 8, 12, 5, 7, 20, 1]
/* 
console.log(purchases)
const cheap = purchases.filter(item => item.price < 10)
console.log(cheap)
const food = purchases.filter(item => item.category === "еда")
console.log(food)
const clothes100 = purchases.filter(item => (item.price > 100) && (item.category === "одежда"))
console.log(clothes100)

const or = purchases.filter(item => item.category === "еда" || item.category === "развлечения")
console.log(or)
const kol = purchases.filter(item => item.price > 50).length
console.log(kol)
const notclothes = purchases.filter(item => item.category !== "одежда")
console.log(notclothes)

const inc = purchases.filter(item => item.title.toLowerCase().includes("к"))
console.log(inc)
const doble = numbers.filter(item => item%2==0)
console.log(doble)
function cheaperThan(sum) {
    let filtered = purchases.filter(item => item.price < sum)
    return filtered
}
console.log(cheaperThan(100))
console.log(cheaperThan(5))

const price = purchases.map(item => item.price)
console.log(price)
const sale = price.map(item => item *0.9)
console.log(sale)
const simplePurchases = purchases.map(item => `${item.title} - ${item.price} евро`)
console.log(simplePurchases)


const more50 = purchases
    .filter(item => item.price > 50)
    .map(item => item.title)
console.log(more50)
const saleclothes = purchases
    .filter(item => item.category === "одежда")
    .map(item => item.price *0.8)
console.log(saleclothes)
const notfood =purchases
    .filter(item => item.category !== "еда")
    .map(item => `${item.title.toUpperCase()}: ${item.price} евро`)
console.log(notfood)


const summa = purchases.reduce((acc, item)=> acc+ item.price, 0)
console.log(summa)
const clothes = purchases
    .filter(item => item.category === "одежда")
    .reduce((acc, item)=> acc + item.price, 0)
console.log(clothes)

function findMax(mass) {
    let max = mass[0].price
    for (let i = 1; i < mass.length; i++) {
        if (mass[i].price > max) {
            max = mass[i].price
        }
    }
    return max
}
console.log(findMax(purchases));

const findM = purchases.reduce((acc, item) => {
    if (item.price > acc) {
        return item.price
    }
    return acc
}, 0)
console.log(findM)
*/

const products = [
    { name: "Ноутбук", price: 900, stock: 3 },
    { name: "Мышь", price: 25, stock: 40 },
    { name: "Клавиатура", price: 60, stock: 0 },
    { name: "Монитор", price: 250, stock: 7 },
    { name: "Наушники", price: 80, stock: 0 },
]

const onstock = products.filter(item => item.stock > 0);
console.log(onstock);
const less100 = products.filter(item => (item.price < 100) && (item.stock > 10));
console.log(less100);

const title = products.map(item => item.name);
console.log(title);
const string = products.map(item => `${item.name}: ${item.price} евро`);
console.log(string);

const instock = products.reduce((acc, item) => acc + item.stock, 0);
console.log(instock);
const fullprice = products.reduce((acc, item) => acc + item.price * item.stock, 0);
console.log(fullprice);