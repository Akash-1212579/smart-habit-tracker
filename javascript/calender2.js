let btn = document.getElementById("add-btn");
let reminderInput = document.getElementById("task-input");
let reminderDate = document.getElementById("task-date");
let reminderContainer = document.querySelector(".task-list");
// console.log(reminderContainer);
reminderContainer.innerHTML = "";
btn.addEventListener("click", () => {
  // basic validation
  if (reminderInput.value.trim() === "" || reminderDate.value === "") {
    alert("Enter Reminder and Date Before Adding");
    return;
  }

  // safe parse from localStorage
  let reminders;
  try {
    reminders = JSON.parse(localStorage.getItem("reminders"));
  } catch (err) {
    console.warn("reminders in localStorage is malformed JSON. Resetting to []");
    reminders = null;
  }

  // If parsed value is not an array, replace with an array (handles old/corrupt data)
  if (!Array.isArray(reminders)) {
    if (reminders == null) {
      reminders = [];
    } else {
      // optional: wrap single object into array if it was accidentally saved as an object
      if (typeof reminders === "object") {
        reminders = [reminders];
      } else {
        // anything else (string/number) -> reset to empty array
        reminders = [];
      }
    }
  }

  const newReminder = {
    name: reminderInput.value.trim(),
    dueDate: reminderDate.value
  };

 
  reminders.push(newReminder);
  localStorage.setItem("reminders", JSON.stringify(reminders));

  reminderDate.value = "";
  reminderInput.value = "";

 

 
  if (typeof renderReminders === "function") renderReminders();
});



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
function clearReminder() {
 
  let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // 1–12
  const currentDay = today.getDate();

  // Filtering reminders that are Not expired
  reminders = reminders.filter((reminder) => {
    const [yearStr, monthStr, dayStr] = reminder.dueDate.split("-");
    const reminderYear = parseInt(yearStr, 10);
    const reminderMonth = parseInt(monthStr, 10);
    const reminderDay = parseInt(dayStr, 10);

    
    return (
      reminderYear > currentYear ||
      (reminderYear === currentYear &&
        (reminderMonth > currentMonth ||
          (reminderMonth === currentMonth && reminderDay >= currentDay)))
    );
  });

  // Save filtered reminders back to localStorage
  localStorage.setItem("reminders", JSON.stringify(reminders));
}




clearReminder();
renderReminders();
