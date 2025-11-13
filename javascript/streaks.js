// function getYesterdatDate(todayDate){
// const d =  new Date(todayDate);
// d.setDate(d.getDate()-1);
// return d.toDateString();
// }
// //localStorage.removeItem("streakData");
// //now calculating Streaks based on localStorages habits and tasks

// function calculateStreaks()
// {
//     let habits = JSON.parse(localStorage.getItem("habits"))||[];
//     let tasks = JSON.parse(localStorage.getItem("tasks"))||[];
//     let todayDate = new Date().toDateString();
//     let allHabitsDone = habits.length > 0 && habits.every(habit=>habit.completed==true);
    
//     let allTasksDone = tasks.length > 0 && tasks.every(task=>task.completedTask==true);
//     // console.log(allHabitsDone,allTasksDone);   //this works correctly
//     //creating a new localstorage item for streaks
//     let streakData = JSON.parse(localStorage.getItem("streakData")) || {
//     count: 0,
//     lastDate: null
//   };
// // console.log(todayDate!=getYesterdatDate(todayDate));
// //   console.log(streakData,typeof streakData);
// // console.log(streakData.count);

// //main logic of streak incr or decr
//   if(allHabitsDone && allTasksDone)
//   {
//     if(streakData.lastDate == getYesterdatDate(todayDate))
//     {
//          const updatedStreak = {
//     ...streakData,
//     count: streakData.count + 1,
//     lastDate: todayDate
//   };
//   localStorage.setItem("streakData", JSON.stringify(updatedStreak));
//     }
    
//   }

//  else if(!(allHabitsDone) && tasks==[] && streakData.lastDate == getYesterdatDate(todayDate))
//  {
//      const updatedStreak = {
//          ...streakData,
//          count :streakData.count,
//          lastDate:streakData.lastDate      
//      };
//      localStorage.setItem("streakData",JSON.stringify(updatedStreak));
//  }


//   else if (streakData.lastDate != getYesterdatDate(todayDate)) {
//   const updatedStreak = {
//     ...streakData,
//     count: 1,
//     lastDate: todayDate
//   };
//   localStorage.setItem("streakData", JSON.stringify(updatedStreak));

// } 
//   else {
//   const updatedStreak = {
//     ...streakData,
//     count: 0,
//     lastDate: todayDate
//   };
//   localStorage.setItem("streakData", JSON.stringify(updatedStreak));
// }
//   //localStorage.setItem("streakData", JSON.stringify(streakData));
//  // console.log(localStorage.getItem("streakData"));
// }
//  window.addEventListener("load", calculateStreaks);





// helper: local YYYY-MM-DD (uses local timezone)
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

/**
 * calculateStreaks()
 * Reads `habits` and `tasks` from localStorage (expected arrays of objects with completed/completedTask booleans),
 * updates streakData in localStorage and returns the current streak count.
 */
function calculateStreaks() {
  const today = localISODate();
  const yesterday = getYesterdayIso(today);

  // Load data safely
  const habits = JSON.parse(localStorage.getItem("habits")) || [];
  const tasks  = JSON.parse(localStorage.getItem("tasks"))  || [];

  // Consider "all done" only when there is at least one item and every item is marked complete
  const allHabitsDone = habits.length > 0 && habits.every(h => !!h.completed);
  const allTasksDone  = tasks.length  > 0 && tasks.every(t => !!t.completedTask);

  // Load or initialize streakData
  let streakData = JSON.parse(localStorage.getItem("streakData")) || { count: 0, lastDate: null };

  // CASE A: user has completed everything today
  if (allHabitsDone && allTasksDone) {
    if (streakData.lastDate === yesterday) {
      // Continue the streak
      streakData.count = (streakData.count || 0) + 1;
      streakData.lastDate = today;
    } else if (streakData.lastDate === today) {
      // Already counted today — do nothing
      // (Important to avoid double increment on repeated calls)
    } else {
      // New streak starts today (previous streak broken)
      streakData.count = 1;
      streakData.lastDate = today;
    }

    localStorage.setItem("streakData", JSON.stringify(streakData));
    return streakData.count;
  }

  // CASE B: not all done today
if (streakData.lastDate === today) {
  // user had already completed today but now unchecks something
//   streakData.count = Math.max((streakData.count || 0) - 1, 0);
streakData.count = streakData.count; // keep same streak count insteead of decementing by 1 

  streakData.lastDate = null; // today no longer completed
  localStorage.setItem("streakData", JSON.stringify(streakData));
  return streakData.count;
}

// NEW safeguard for new day start
// If it's a new day (yesterday == lastDate) and user hasn't completed yet,
// don't touch the streak — wait until they complete again
if (streakData.lastDate === yesterday) {
  // do nothing – keep streakData.count same
  return streakData.count;
}


  // CASE C: not completed today and streakData.lastDate is not today — nothing changes
  // We persist it (optional) to ensure shape exists
  localStorage.setItem("streakData", JSON.stringify(streakData));
  return streakData.count;
}

window.addEventListener("load",calculateStreaks);
