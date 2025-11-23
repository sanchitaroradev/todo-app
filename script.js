const addTaskBtn = document.getElementById("add-task-btn")
const inputTag = document.getElementById("todo-input")
const todoListUl = document.getElementById("todoList")
const remainingCount = document.getElementById("remaining-count")

let todoText
let todos = []
let todosString = localStorage.getItem("todos")
if (todosString) {
    todos = JSON.parse(todosString)
}

function populateTodos(list = todos) {
    let string = ""
    for (const todo of list) {
        string += ` <li id = "todo-${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-check" ${todo.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-todo">x</button>
                </li>`
    }

    todoListUl.innerHTML = string
}

// Updating todos 
function updateRemainingCount() {
    const activeTodos = todos.filter(todo => !todo.isCompleted).length
    remainingCount.textContent = activeTodos
}


// Add Todos
addTaskBtn.addEventListener("click", () => {
    todoText = inputTag.value
    // For Valid input
    if (todoText.trim() === "" || todoText.trim().length < 3) {
        alert("Please enter a valid task")
        return
    }
    inputTag.value = ""
    let todo = {
        id: todos.length,
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
    updateRemainingCount()
})

populateTodos()
updateRemainingCount()

// Todo checkbox event
todoListUl.addEventListener("click", (e) => {
    if (e.target.classList.contains("todo-check")) {
        const checkbox = e.target
        const li = checkbox.parentNode

        if (checkbox.checked) {
            li.classList.add("completed")
        }
        else {
            li.classList.remove("completed")
        }

        todos = todos.map(todo => {
            if (("todo-" + todo.id) === li.id) {
                return { ...todo, isCompleted: checkbox.checked }
            }
            return todo
        })
        localStorage.setItem("todos", JSON.stringify(todos))
        updateRemainingCount()
    }
})

// Deleting Todo
todoListUl.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-todo")) {
        const confirmation = confirm("Do you want to delete this task?")

        if (confirmation) {
            const li = e.target.parentNode
            const id = li.id

            todos = todos.filter(todo => "todo-" + todo.id !== id)
            localStorage.setItem("todos", JSON.stringify(todos))
            li.remove()
            updateRemainingCount()
        }
    }
})

// Clear Completed todos button
const clearCompletebtn = document.getElementById("clearCompleted")

clearCompletebtn.addEventListener("click", () => {
    const confirmation = confirm("Do you want to clear all completed tasks?")
    if (!confirmation) return

    todos = todos.filter(todo => !todo.isCompleted)

    localStorage.setItem("todos", JSON.stringify(todos))

    populateTodos()
    updateRemainingCount()
})

// Filter buttons 
const filterDiv = document.getElementById("filter-box")

filterDiv.addEventListener("click", (e) => {
    const filterType = e.target.dataset.filter

    if (!filterType) return

    // Removed selected class 
    document.querySelectorAll(".filter-btn").forEach(btn=>{
        btn.classList.remove("selected")
    })

    // Added selected class 
    e.target.classList.add("selected")

    // All Todos
    if (filterType === "all") {
        populateTodos()
    }

    // Active Todos only
    else if (filterType === "active") {
        const active = todos.filter(todo => !todo.isCompleted)
        populateTodos(active)
    }

    // Completed Todos only
    else if (filterType === "completed") {
        const completed = todos.filter(todo => todo.isCompleted)
        populateTodos(completed)
    }
})


