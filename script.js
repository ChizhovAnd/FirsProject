const list = document.getElementById("list")
const addbtn = document.getElementById("add-btn")
const input = document.getElementById("input")

let massive = []

function update(mass) {
    list.innerHTML = ""
    for (let i = 0; i< mass.length; i++) {
        list.innerHTML += `<li>${mass[i].task}<button onclick="deleteTask(${mass[i].id})">Удалить</button></li>`
    }
}
function deleteTask(id) {
    massive = massive.filter(task => task.id !== id)
    update(massive)
}

addbtn.addEventListener("click", () => {
    let task = input.value;
    if(task !== "") {
        massive.push({task: task, id: Date.now()}) 
    }
    input.value = ""
    update(massive)
})