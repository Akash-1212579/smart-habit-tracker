let taskInput = document.getElementById("task-input");
let categoryTags = document.querySelectorAll(".category");   /// All tag or categories
let addTaskButton = document.getElementById("add-task-btn");
let selectedCategory ="";
let finalHabitScore = document.getElementById("habit-final");
let reminderContainer = document.querySelector(".task-list");
let streak = document.getElementById("streak");
let streakData = JSON.parse(localStorage.getItem("streakData"));
// console.log(streakData.count);
streak.innerHTML = `${streakData.count} days`;

  categoryTags.forEach(tag=>{
        tag.addEventListener("click",()=>{
             categoryTags.forEach(t => t.classList.remove("active"));

    // add active class to the clicked tag
    tag.classList.add("active");
            selectedCategory = tag.textContent.trim();
        })
    })
addTaskButton.addEventListener("click",()=>{
    let task = taskInput.value;

    if(task =="" || selectedCategory =="")
    {
        alert("Please Select Task And Category!");
        return;
    }

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  
    let newTask = {
        taskName:task,
        category:selectedCategory,
        completedTask:false,
        taskDate:new Date().toDateString()
    }
    tasks.push(newTask);
   localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value="";
    selectedCategory="";
     categoryTags.forEach(t => t.classList.remove("active"));
    //console.log(task);
    //console.log(selectedCategory);
})
function renderTasks() {
  const taskContainer = document.getElementById("tasks-grid");
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskContainer.innerHTML = "";




  
  tasks.forEach((value, index) => {
    // Choose color based on category
    let colorClass = "blue";
    if (value.category === "Work") colorClass = "green";
    else if (value.category === "Study") colorClass = "orange";
    else if (value.category === "Personal") colorClass = "purple";

    // Create outer box
    const tasksBox = document.createElement("div");
    tasksBox.classList.add("task-box", colorClass);

    // Set content
    tasksBox.innerHTML = `
      <div class="task-top">
        <input type="checkbox" class="task-check" id="task-${index}" ${value.completedTask ? "checked" : ""}>
        <label for="task-${index}">
          <h4>${value.taskName} (${value.category})</h4>
        </label>
      </div>
      <p>${value.completedTask ? "✅ Completed" : "Progress: Not Completed"}</p>
    `;

    document.getElementById("tasks-grid").addEventListener("change", (e) => {
  if (e.target.classList.contains("task-check")) {
    const index = e.target.id.split("-")[1];
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks[index].completedTask = e.target.checked;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks(); // refresh UI
  }
});



    taskContainer.appendChild(tasksBox);
  });
}

let completedTasks = 0;
function showTaskScore() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const finalTaskScore = document.getElementById("final-task-score");

  let completedTasks = 0;

  tasks.forEach(task => {
    if (task.completedTask === true) {
      completedTasks++;
    }
  });

  finalTaskScore.textContent = `${completedTasks} / ${tasks.length}`;
}

// Call this function once page loads
document.addEventListener("DOMContentLoaded", showTaskScore);


renderTasks();
//showHabitScore();




// console.log(localStorage.getItem("taskDate"));   gives null so try different way to access
 function clearTasksOnNewDate(){
  const taskItem = JSON.parse(localStorage.getItem("tasks")) || [];

  let lastTaskDate ="";
   let todayDate = new Date().toDateString();
taskItem.forEach((task)=>{
  lastTaskDate = task.taskDate;
 // console.log(task.taskDate);
})
   
if(todayDate!=lastTaskDate)
{
  localStorage.removeItem("tasks");
  localStorage.setItem("tasks", JSON.stringify([])); 
  
}
 }


function renderReminders() {
 // const reminderContainer = document.getElementById("reminderContainer");
  reminderContainer.innerHTML = ""; // Clear old reminders

  // Get reminders from localStorage
const reminders = JSON.parse(localStorage.getItem("reminders")) || [];
    // console.log(reminders);
  // If no reminders found
  if (reminders.length == 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No reminders added yet.";
    emptyMsg.classList.add("empty-reminder");
    reminderContainer.appendChild(emptyMsg);
    return;
  }

  // Create reminder elements dynamically
  reminders.forEach((reminder) => {
    const newList = document.createElement("div");
    newList.classList.add("task");

    newList.innerHTML = `
      <span id="task-name">${reminder.name}</span>
      <span id="task-date">${reminder.dueDate}</span>
    `;

    reminderContainer.appendChild(newList);
  });

}
renderReminders();
 window.addEventListener("load", clearTasksOnNewDate);

