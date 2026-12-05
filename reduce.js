const nums = [4, 9, 1, 7, 3]

const suma = nums.reduce((acc, nums) => acc + nums, 0)
console.log(suma)
const proizv = nums.reduce((acc, nums) => acc * nums, 1)
console.log(proizv)
const more3 = nums.reduce((acc, num) => {
    if (num > 3) {
        return acc += 1
    }
    return acc
},0)
console.log(more3)