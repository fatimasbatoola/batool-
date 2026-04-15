var list = document.getElementById("list");


window.onload = function() {
    renderList();
};


function saveTasks(tasksArray) {
    localStorage.setItem("sharedTasks", JSON.stringify(tasksArray));
}

function addTodo() {
    var todo_item = document.getElementById("todo-item");
    var todo_date = document.getElementById("todo-date"); 

  
    if (todo_item.value.trim() === "" || todo_date.value === "") {
        alert("Please enter a valid task and select a date.");
        return;
    }

  
    var newTask = {
        text: todo_item.value,
        date: todo_date.value, 
        id: Date.now()
    };

   
    var tasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];
    tasks.push(newTask);
    saveTasks(tasks);

  
    renderList();

    
    todo_item.value = "";
    todo_date.value = "";
}


function renderList() {
    list.innerHTML = "";
    var tasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];

    tasks.forEach(function(task) {
        var li = document.createElement('li');
 
        var liText = document.createTextNode(task.text + " (Due: " + task.date + ")");
        li.appendChild(liText);

        // Delete Button
        var delBtn = document.createElement("button");
        delBtn.innerHTML = "DELETE";
        delBtn.setAttribute("class", "delete-btn");
        delBtn.onclick = function() { deleteItem(task.id); };
        
        // Edit Button
        var editBtn = document.createElement("button");
        editBtn.innerHTML = "EDIT";
        editBtn.setAttribute("class", "edit-btn");
        editBtn.onclick = function() { editItem(task.id); };

        li.appendChild(delBtn);
        li.appendChild(editBtn);
        list.appendChild(li);
    });
}

function deleteItem(id) {
    var tasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];
    var filteredTasks = tasks.filter(t => t.id !== id);
    saveTasks(filteredTasks);
    renderList();
}

function editItem(id) {
    var tasks = JSON.parse(localStorage.getItem("sharedTasks")) || [];
    var taskIndex = tasks.findIndex(t => t.id === id);
    
    var editValue = prompt("Edit your task:", tasks[taskIndex].text);

    if (editValue !== null && editValue.trim() !== "") {
        tasks[taskIndex].text = editValue;
        saveTasks(tasks);
        renderList();
    }
}

function deleteAll() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        localStorage.removeItem("sharedTasks");
        renderList();
    }
}