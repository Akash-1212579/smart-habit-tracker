// const monthView = document.getElementById("monthView");
// const monthYear = document.getElementById("monthYear");
// const prevMonthBtn = document.getElementById("prevMonth");
// const nextMonthBtn = document.getElementById("nextMonth");
// let day = document.querySelectorAll(".day");
// let currentDate = new Date();

// function renderCalendar(date) {
//   monthView.innerHTML = ""; // Clear previous days

//   const year = date.getFullYear();
//   const month = date.getMonth();

//   // Get month name and number of days
//   const monthName = date.toLocaleString("default", { month: "long" });
//   const daysInMonth = new Date(year, month + 1, 0).getDate();

//   // Get first day of the month (0 = Sunday, 1 = Monday, ...)
//   const firstDay = new Date(year, month, 1).getDay();

//   // Display month and year
//   monthYear.textContent = `${monthName} ${year}`;

//   // Add empty boxes before the first day
//   for (let i = 0; i < firstDay; i++) {
//     const emptyDiv = document.createElement("div");
//     emptyDiv.classList.add("day", "empty");
//     monthView.appendChild(emptyDiv);
//   }

//   // Add actual days
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dayDiv = document.createElement("div");
//     dayDiv.classList.add("day");
//     dayDiv.textContent = day;
//     monthView.appendChild(dayDiv);
//   }
// //let date = new Date();
//   const today = new Date();
//   const todayDate = today.getDate();
//   const todayMonth = today.getMonth();
//   const todayYear = today.getFullYear();

//   if (month == todayMonth && year == todayYear) {
//     highlightToday(todayDate);
//   }
// // console.log(todayDate);
// }

// // Buttons for navigation
// prevMonthBtn.addEventListener("click", () => {
//   currentDate.setMonth(currentDate.getMonth() - 1);
//   renderCalendar(currentDate);
// });

// nextMonthBtn.addEventListener("click", () => {
//   currentDate.setMonth(currentDate.getMonth() + 1);
//   renderCalendar(currentDate);
  
// });

// // Initial render

// renderCalendar(currentDate);


// //now here adding a visual of colours for days
// function highlightToday(todayDate)
// {
// let habits = JSON.parse(localStorage.getItem("habits")) || [];
//  let tasks = JSON.parse(localStorage.getItem("tasks")) ||[];
//  let isAllHabitsDone = checkHabits(habits);
//  let isAllTasksDone = checkTasks(tasks);
// // console.log(habits,tasks);
// let date = new Date();
// //let todayDate = date.getDate();
// const todayMonth = date.getMonth();
// const todayYear = date.getFullYear();
// let currentMonth = todayMonth;
// let currentYear = todayYear;
// // console.log(todayDate);
// let activeDays = document.querySelectorAll(".day");
// activeDays.forEach((day)=>{
//     const dayNum = parseInt(day.textContent);
//     //  if (currentMonth === todayMonth && currentYear === todayYear && dayNum === todayDate)
//     // {
//         if(day.textContent == todayDate)
//          {  
//         // day.classList.remove("day");
//         // day.classList.add("fill-green");
//         if(isAllHabitsDone && isAllTasksDone)
//         {
//             day.classList.remove("day");
//             day.classList.add("fill-green");
//         }
//         else if(isAllHabitsDone || isAllTasksDone && tasks.length>=1)
//         {
//             day.classList.remove("day");
//             day.classList.add("fill-orange");
//         }
//         else{
//             day.classList.remove("day");
//             day.classList.add("fill-red");
//         }
//     }
// });
// }

// function checkHabits(habits)
// {   
//     for(let habit of habits)
//     {
//         if(habit.completed == false)
//         {
//             return false;
//         }
//     }
//     return true;
// }

// function checkTasks(tasks)
// {
//     for(let task of tasks)
//     {
//         if(task.completedTask == false)
//         {
//             return false;
//         }
//     }
//     return true;
// }








const monthView = document.getElementById("monthView");
const monthYear = document.getElementById("monthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
let currentDate = new Date();

// ✅ Main render function
function renderCalendar(date) {
  monthView.innerHTML = "";

  const year = date.getFullYear();
  const month = date.getMonth();

  const monthName = date.toLocaleString("default", { month: "long" });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  monthYear.textContent = `${monthName} ${year}`;

  // Empty boxes for alignment
  for (let i = 0; i < firstDay; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.classList.add("day", "empty");
    monthView.appendChild(emptyDiv);
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDiv = document.createElement("div");
    dayDiv.classList.add("day");
    dayDiv.textContent = day;

    // ✅ Restore color from localStorage (if exists)
    const key = `${year}-${month + 1}-${day}`;
    const calendarData = JSON.parse(localStorage.getItem("calendarData")) || {};
    if (calendarData[key]) {
      dayDiv.classList.add(calendarData[key]);
    }

    monthView.appendChild(dayDiv);
  }

  const today = new Date();
  const todayDate = today.getDate();
  const todayMonth = today.getMonth();
  const todayYear = today.getFullYear();

  //  Highlight only when rendering current month
  if (month === todayMonth && year === todayYear) {
    highlightToday(todayDate);
  }
}

// ✅ Navigation Buttons
prevMonthBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

nextMonthBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

// ✅ Initial render
renderCalendar(currentDate);

// ✅ Highlight today's day and save color persistently
function highlightToday(todayDate) {
  const habits = JSON.parse(localStorage.getItem("habits")) || [];
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const isAllHabitsDone = checkHabits(habits);
  const isAllTasksDone = checkTasks(tasks);

  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const key = `${year}-${month + 1}-${todayDate}`;

  let colorClass = "fill-red";
  if (isAllHabitsDone && isAllTasksDone) {
    colorClass = "fill-green";
  } else if (isAllHabitsDone || (isAllTasksDone && tasks.length >= 1)) {
    colorClass = "fill-orange";
  }

  // ✅ Save color for this date
  const calendarData = JSON.parse(localStorage.getItem("calendarData")) || {};
  calendarData[key] = colorClass;
  localStorage.setItem("calendarData", JSON.stringify(calendarData));
// console.log(calendarData[key]);
// console.log(JSON.parse(localStorage.getItem("calendarData")));
  // ✅ Apply style to today
  document.querySelectorAll(".day").forEach((dayDiv) => {
    const dayNum = parseInt(dayDiv.textContent);
    if (dayNum === todayDate) {
      dayDiv.classList.remove("day");
      dayDiv.classList.add(colorClass);
    }
    
  });
}

// ✅ Check helper functions
function checkHabits(habits) {
  for (let habit of habits) {
    if (!habit.completed) return false;
  }
  return true;
}

function checkTasks(tasks) {
  for (let task of tasks) {
    if (!task.completedTask) return false;
  }
  return true;
}
