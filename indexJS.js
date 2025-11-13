// const menuIcon = document.querySelector(".menu-icon");
// const navLinks = document.querySelector(".navbar-right-section");

// menuIcon.addEventListener("click", () => {
//   navLinks.classList.toggle("active");


//   //console.log(navLinks);
//   // Change icon between ☰ and ✖
//   if (navLinks.classList.contains("active")) {
//     menuIcon.textContent = "✖";

//   } else {
//     menuIcon.textContent = "☰";
//   }
// });

let smallStreakMsg = document.getElementById("small-streak-msg");
let mainStreakMsg = document.getElementById("main-streak-msg");
let streaks =JSON.parse(localStorage.getItem("streakData"))||[];
let currentStreak = streaks.count;
smallStreakMsg.innerHTML = `${currentStreak}- Day Streak`;
mainStreakMsg.innerHTML = `${currentStreak} Days`;
//  console.log(currentStreak.count);

let finalHabitScore = document.getElementById("habits-score");
// console.log(finalHabitScore);
function showHabitScore(){
      const habits = JSON.parse(localStorage.getItem("habits")) || [];
     let completedHabits = 0;
      habits.forEach((habit,index)=>{
        if(habits[index].completed ==true){
            completedHabits++;
            
          
        }
      })
      finalHabitScore.innerHTML = `${completedHabits} / ${habits.length}`;
        
}

let finalTaskScore = document.getElementById("tasks-score");
// console.log(finalTaskScore);
function showTaskScore() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];


  let completedTasks = 0;

  tasks.forEach(task => {
    if (task.completedTask === true) {
      completedTasks++;
    }
  });

  finalTaskScore.textContent = `${completedTasks} / ${tasks.length}`;
}

showHabitScore();
showTaskScore();