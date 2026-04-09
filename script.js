// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let studentClass = document.getElementById("class").value;
  let message = document.getElementById("message").value;

  if (name === "" || studentClass === "" || message === "") {
    alert("Please fill all fields!");
  } else {
    alert("Welcome, " + name + "!");
  }
});

// Dark Mode Toggle
document.getElementById("themeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});