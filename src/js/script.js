const button = document.querySelector('.button-add-task')
const input = document.querySelector('.input-task')
const completeList = document.querySelector('.list-tasks')
const buttonDeleteAll = document.querySelector('.button-delete-all')

let list = []

function addNewTask() {
    if (!input.value){
        alert('Defina um nome para sua tarefa!')
        return
    }

    list.push({
        task: input.value,
        status: false
    })
    input.value = ''
    showNewTask()
}

function showNewTask() {

    let newLi = ''
    list.forEach((task, index) => {
        newLi = newLi + `<li class="task ${task.status && "done"}">
                <img src="./src/img/check.png" alt="check" onclick="completeTask(${index})">
                <p>${task.task}</p>
                <img src="./src/img/delete.png" alt="delete" onclick="deleteTask(${index})">
            </li>`
    })

    completeList.innerHTML = newLi

    localStorage.setItem('list', JSON.stringify(list))
    
}

function completeTask(index) {
    list[index].status = !list[index].status
    showNewTask()
}

function deleteTask(index) {
    list.splice(index, 1)
    showNewTask()
}

function deleteAllTasks() {
    list = []
    showNewTask()
}

function SaveTasks() {
    const tasksOfLocalStorage = localStorage.getItem('list')
    if(tasksOfLocalStorage){
    list = JSON.parse(tasksOfLocalStorage)
    }
    console.log(tasksOfLocalStorage);
    showNewTask()
}

 SaveTasks()
button.addEventListener('click', addNewTask)
buttonDeleteAll.addEventListener('click', deleteAllTasks)