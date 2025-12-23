let taskNameInput = document.querySelector(".taskname")
const createTaskBtn = document.querySelector(".create-tasks")
let tasksContainer = document.querySelector(".tasks-container")
const formInput = document.querySelector("form")
const timeNow = new Date()
let updatedHours
let suffix
let hours = timeNow.getHours()
updatedHours = hours > 12 ? (hours - 12) : hours
suffix = hours > 12 ? "Pm" : "Am"
const tasks = []
//addtask operation
function addTask() {
    if (taskNameInput.value.trim() === "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: " Please Enter Task Name!",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }
    else {
        let newTask = {
            taskId: Date.now(),
            taskname: taskNameInput.value,
            taskDate: updatedHours.toString() + ":" + timeNow.getMinutes().toString() + ":" + timeNow.getSeconds().toString() + " " +
                suffix + "," + timeNow.getDate().toString() + "/" + (timeNow.getMonth() + 1).toString() + "/" + timeNow.getFullYear().toString(),
            taskStatus: false
        }
        tasks.push(newTask)
        Swal.fire({
            title: "Added Successfully!",
            icon: "success",
            draggable: true
        });
        displaytasks(tasks)
    }

}
//prevent form from reloading
formInput.addEventListener("submit", (e) => {
    e.preventDefault()
    addTask()
    taskNameInput.value = ""

})
//delete operation
function deleteTask(selectedIndex) {
    tasks.splice(selectedIndex, 1)
    Swal.fire({
        title: "Deleted Successfully!",
        icon: "success",
        draggable: true
    });
    displaytasks(tasks)
}


function displayFilteredTasks(taskStatus) {
    console.log(taskStatus)
    let filteredItems = tasks.filter(task => {
        return task.taskStatus === taskStatus;
    });
    displaytasks(filteredItems)
}

//change task status operation
function changeTaskStatus(taskId) {
    let index = tasks.findIndex(t => t.taskId === taskId);
    if (index !== -1) {
        tasks[index].taskStatus = !tasks[index].taskStatus;
        displaytasks(tasks);
        console.log(tasks[index].taskStatus);
    }

    // })
}
let taskToUpdateInput
let updatedIndex
function sendNameToModal(selectedIndex) {
    taskToUpdateInput = document.querySelector(".task-to-be-updated")
    taskToUpdateInput.value = tasks[selectedIndex].taskname
    updatedIndex = selectedIndex
}
//update operation
function updateByModal() {
    tasks[updatedIndex].taskname = taskToUpdateInput.value
    Swal.fire({
        title: "Updated Successfully!",
        icon: "success",
        draggable: true
    });
    displaytasks(tasks)
}
//display operation
function displaytasks(array) {
    tasksContainer.innerHTML = ""
    if (tasks.length === 0) {
        tasksContainer.innerHTML = `<p>There is no tasks</p>`
    }
    else {
        array.forEach((task, index) => {
            tasksContainer.innerHTML += `<div class="task d-flex justify-content-between border-3 bg-white p-2 shadow">
        <div class="task-info ">
                <div class="title ">${task.taskname}</div>
                <div class="date">${task.taskDate}</div>
                <div class="curd">
             <button onclick="deleteTask(${index})" class="delete-task border-0 bg-white"><?xml version="1.0" encoding="utf-8"?>
<!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="40px" height="40px" viewBox="0 0 1024 1024" class="icon"  version="1.1" xmlns="http://www.w3.org/2000/svg"><path d="M779.5 1002.7h-535c-64.3 0-116.5-52.3-116.5-116.5V170.7h768v715.5c0 64.2-52.3 116.5-116.5 116.5zM213.3 256v630.1c0 17.2 14 31.2 31.2 31.2h534.9c17.2 0 31.2-14 31.2-31.2V256H213.3z" fill="#3688FF" /><path d="M917.3 256H106.7C83.1 256 64 236.9 64 213.3s19.1-42.7 42.7-42.7h810.7c23.6 0 42.7 19.1 42.7 42.7S940.9 256 917.3 256zM618.7 128H405.3c-23.6 0-42.7-19.1-42.7-42.7s19.1-42.7 42.7-42.7h213.3c23.6 0 42.7 19.1 42.7 42.7S642.2 128 618.7 128zM405.3 725.3c-23.6 0-42.7-19.1-42.7-42.7v-256c0-23.6 19.1-42.7 42.7-42.7S448 403 448 426.6v256c0 23.6-19.1 42.7-42.7 42.7zM618.7 725.3c-23.6 0-42.7-19.1-42.7-42.7v-256c0-23.6 19.1-42.7 42.7-42.7s42.7 19.1 42.7 42.7v256c-0.1 23.6-19.2 42.7-42.7 42.7z" fill="#5F6379" /></svg>
</button>
<button class="update  border-0 bg-white" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="sendNameToModal(${index})">

<?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="40px" height="40px" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="48" height="48" fill="white" fill-opacity="0.01"/>
<path d="M48 0H0V48H48V0Z" fill="white" fill-opacity="0.01"/>
<path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" fill="#2F88FF" stroke="#000000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M33.5424 27C32.2681 31.0571 28.4778 34 24.0002 34C19.5226 34 15.7323 31.0571 14.458 27V33" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M33.5424 15V21C32.2681 16.9429 28.4778 14 24.0002 14C19.5226 14 15.7323 16.9429 14.458 21" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg></button>
        <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel"
                aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content ">
                        <div class="modal-header">
                            <h5 class="modal-title" id="exampleModalLabel">Update task name</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div class="modal-body">
                            <input type="text" class="task-to-be-updated form-control">
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" onclick="updateByModal()">Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
</div>
            </div>
            <div class="task-status d-flex gap-3">
            <input class="checkbox" type="checkbox" onclick="changeTaskStatus(${task.taskId})" ${task.taskStatus ? "checked" : ""}>
            <span>${task.taskStatus ? "Completed" : "To Do"}</span>   
            </div></div>`
        });
    }
}
