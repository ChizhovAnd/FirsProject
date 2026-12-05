const nums = [4, 9, 1, 7, 3]

const purchases = [
    { title: "Хлеб", price: 2, category: "еда" },
    { title: "Кроссовки", price: 80, category: "одежда" },
    { title: "Кофе", price: 4, category: "еда" },
    { title: "Куртка", price: 120, category: "одежда" },
    { title: "Билет в кино", price: 9, category: "развлечения" },
]
/*
const suma = nums.reduce((acc, num) => acc + num, 0)
console.log(suma)
const proizv = nums.reduce((acc, num) => acc * num, 1)
console.log(proizv)
const more3 = nums.reduce((acc, num) => {
    if (num > 3) {
        return acc += 1
    }
    return acc
},0)
console.log(more3)

const min = nums.reduce((acc, num) => {
    if (num < acc) {
        return num
    }
    return acc
}, nums[0])
console.log(min)
const max = nums.reduce((acc, num) => {
    if (num > acc) {
        return num
    }
    return acc
}, 0)
console.log(max)

const sr = nums.reduce((acc, num) => acc + num, 0)/nums.length
console.log(sr)
*/

const expens = purchases.reduce((acc, item) => {
    if (item.price > acc.price) {
        return item
    }
    return acc
}, purchases[0])
console.log(expens)

const len = purchases.reduce((acc, item) => acc + item.title.length, 0)
console.log(len)

const sumprice = purchases.reduce((acc, item) => {
    if (item.category === "еда") {
        return acc += item.price
    }
    return acc
}, 0)
console.log(sumprice)