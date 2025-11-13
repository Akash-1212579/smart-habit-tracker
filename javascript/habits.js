
let habitInput = document.getElementById("habit-input");
let categoryTags = document.querySelectorAll(".tag");
let addHabitButton = document.getElementById("add-habit");
let finalHabitScore = document.getElementById("habit-final");
let streak = document.getElementById("streak");
let streakData = JSON.parse(localStorage.getItem("streakData"));
// console.log(streakData.count);
streak.innerHTML = `${streakData.count} days`;
// store which category user clicked
let selectedCategory = "";

// category click logic
categoryTags.forEach(tag => {
  tag.addEventListener("click", () => {
    // remove 'active' class from all tags
    categoryTags.forEach(t => t.classList.remove("active"));

    // add active class to the clicked tag
    tag.classList.add("active");

    // store selected category
    selectedCategory = tag.textContent.trim();
  });
});

// add habit logic
addHabitButton.addEventListener("click", () => {
  let habitName = habitInput.value.trim();

  if (habitName === "" || selectedCategory === "") {
    alert("Please enter a habit and select a category.");
    return;
  }

  // fetch all existing habits and we are adding whole json in localstorage 
  let habits = JSON.parse(localStorage.getItem("habits")) || [];

  // created new habit object
  let newHabit = {
    habit: habitName,
    category: selectedCategory,
    completed: false
  };

  // push new habit into array
  habits.push(newHabit);

  // store updated habits in localStorage
  localStorage.setItem("habits", JSON.stringify(habits));

  //console.log(" Habit Added:", newHabit);

  
  habitInput.value = "";
  categoryTags.forEach(t => t.classList.remove("active"));
  selectedCategory = "";
});

        
function renderHabits() {
  const habitsGrid = document.getElementById("habitsGrid");
  habitsGrid.innerHTML = ""; // clear grid

  const habits = JSON.parse(localStorage.getItem("habits")) || [];

  habits.forEach((habit, index) => {
    // choose color based on category
    let colorClass = "blue";
    if (habit.category === "Health") colorClass = "green";
    else if (habit.category === "Study") colorClass = "orange";
    else if (habit.category === "Fitness") colorClass = "purple";

    // create habit box
    const habitBox = document.createElement("div");
    habitBox.classList.add("habit-box", colorClass);

    habitBox.innerHTML = `
      <div class="habit-top">
        <input type="checkbox" class="habit-check" id="habit-${index}" ${habit.completed ? "checked" : ""}>
        <label for="habit-${index}">
          <h4>${habit.habit} (${habit.category})</h4>
        </label>
      </div>
      <p>${habit.completed ? "✅ Completed" : "Progress: Not Completed"}</p>
    `;

    // add checkbox logic
    const checkbox = habitBox.querySelector(".habit-check");
    checkbox.addEventListener("change", () => {
      habits[index].completed = checkbox.checked;
      localStorage.setItem("habits", JSON.stringify(habits));
      renderHabits(); // refresh
    });

    // append to grid
    habitsGrid.appendChild(habitBox);
  });
}
 let completedHabits = 0;
function showHabitScore(){
      const habits = JSON.parse(localStorage.getItem("habits")) || [];
     
      habits.forEach((habit,index)=>{
        if(habits[index].completed ==true){
            completedHabits++;
            
          
        }
      })
      finalHabitScore.innerHTML = `${completedHabits} / ${habits.length}`;
        
}

//resetting or unchecking habits

function localISODate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getYesterdayIso(todayIso) {
  const dt = new Date(todayIso + "T00:00:00"); // local midnight
  dt.setDate(dt.getDate() - 1);
  return localISODate(dt);
}
// let todayDate = localISODate();
// let yesterdayDate = getYesterdayIso(todayDate);   //this works neatly
// console.log(todayDate,yesterdayDate);
// console.log(todayDate!=yesterdayDate);
function resetHabits() {
  const todayDate = localISODate();

  // Load last saved reset date
  const lastResetDate = localStorage.getItem("lastResetDate");

  // If not reset today
  if (lastResetDate !== todayDate) {
    const habits = JSON.parse(localStorage.getItem("habits")) || [];

    // Uncheck all habits
    habits.forEach(habit => {
      habit.completed = false;
    });

    // Save back to localStorage
    localStorage.setItem("habits", JSON.stringify(habits));

    // Update reset date
    localStorage.setItem("lastResetDate", todayDate);
  }
}


renderHabits();
showHabitScore();
resetHabits();

