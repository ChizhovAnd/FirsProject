const nums = [4, 9, 1, 7, 3]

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
*/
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