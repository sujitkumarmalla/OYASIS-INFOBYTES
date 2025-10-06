
function register() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Please enter both username and password.");
    return;
  }

  
  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  alert("Registration successful! Now login.");
}


function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    document.getElementById("authBox").style.display = "none";
    document.getElementById("secureBox").style.display = "block";
    document.getElementById("userDisplay").innerText = username;


    setTimeout(() => {
      document.querySelector(".lock").classList.add("unlocked");
    }, 500);

  } else {
    alert("Invalid username or password!");
  }
}


function logout() {
  document.getElementById("secureBox").style.display = "none";
  document.getElementById("authBox").style.display = "block";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";

  
  document.querySelector(".lock").classList.remove("unlocked");
}
