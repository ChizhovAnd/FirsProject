const list = document.getElementById("list")
const addbtn = document.getElementById("add-btn")
const input = document.getElementById("input")

let massive = []

function update(mass) {
    list.innerHTML = ""
    for (let i = 0; i< mass.length; i++) {
        list.innerHTML += `<li>${mass[i]}</li>`
    }

}

addbtn.addEventListener("click", () => {
    let task = input.value;
    if(task !== "") {
        massive.push(task) }
    input.value = ""
    update(massive)
})