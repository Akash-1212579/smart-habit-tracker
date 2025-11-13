

fetch("header.html")
  .then((res) => res.text())
  .then((data) => {
    document.getElementById("header").innerHTML = data;
    //console.log(data);
    initHeaderLogic();
    renderDate();
  });

function initHeaderLogic() {
  const menuIcon = document.querySelector(".menu-icon");
  const navLinks = document.querySelector(".navbar-right-section");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    //console.log(navLinks);
    // Change icon between ☰ and ✖
    if (navLinks.classList.contains("active")) {
      menuIcon.textContent = "✖";
    } else {
      menuIcon.textContent = "☰";
    }
  });
}
function renderDate(){
const dateElement = document.querySelector(".navbar-left-date");
const today = new Date();
const options = {
  weekday: "long",   
  month: "short",    
  day: "numeric",    
  year: "numeric"    
};

const formattedDate = today.toLocaleDateString("en-US", options);
// console.log(formattedDate);
// console.log(dateElement);
dateElement.innerHTML = formattedDate;
}