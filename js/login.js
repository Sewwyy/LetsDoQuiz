let login = document.getElementById('login');

login.addEventListener("submit", (e) => {
    e.preventDefault();

     if (localStorage.user) {
       let users = JSON.parse(localStorage.users);
    } else {
       let users = [];
     }

    let users = localStorage.users ? JSON.parse(localStorage.users) : [];
    let email = document.getElementById("username").value.trim();
    let pw = document.getElementById("password").value.trim();

    console.log(users);

    let user = users.find(u => u.email === email && u.pw === pw);
    console.log(user);
    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        window.location.href = "index.html";
    } else {
        alert("Email or password is incorrect. Please try again.");
    }
});