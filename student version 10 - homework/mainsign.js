let id = (id) => document.getElementById(id);
let classes = (classes) => document.getElementsByClassName(classes);

let username = id("username"),
  email = id("email"),
  password = id("password"),
  form = id("form"),
  errorMsg = classes("error"),
  successIcon = classes("success-icon"),
  failureIcon = classes("failure-icon");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  example(username, 0, "Username can't be blank");
  example(email, 1, "Email cant be blank");
  example(password, 2, "Password cant be blank");

  
  if (
    username.value.trim() !== "" &&
    email.value.trim() !== "" &&
    password.value.trim() !== ""
  ) {
    window.location.href = "index.html"; 
  }
});

let example = (id, serial, message) => {
  if (id.value.trim() === "") {
    errorMsg[serial].innerHTML = message;
    successIcon[serial].style.opacity = "0";
    failureIcon[serial].style.opacity = "1";
    id.style.border = "red solid 2px";
  } else {
    errorMsg[serial].innerHTML = "";
    successIcon[serial].style.opacity = "1";
    failureIcon[serial].style.opacity = "0";
    id.style.border = "green 2px solid";
  }
};