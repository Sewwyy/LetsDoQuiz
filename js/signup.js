let register = document.querySelector("#register");
//let register = document.getElementById("register");

register.addEventListener("submit", (e) => {
    e.preventDefault();

    let username = document.getElementById('username');
    let email = document.getElementById('email');
    let pw = document.getElementById("password");
    let confirmPw = document.getElementById("confirmPassword");

    let lowerCaseLetter = /[a-z]/;
    let upperCaseLetter = /[A-Z]/;
    let numbers = /[0-9]/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // kiểm tra email hợp lệ


    if (username.value.trim().length === 0) {
        alert("Please input your username");
        return;
    }
    if (email.value.trim().length === 0) {
        alert("Please input your email");
        return;
    }
    if (!email.value.match(emailPattern)) {
        alert("Please enter a valid email address");
        return;
    }
    if (pw.value.trim().length === 0) {
        alert("Please input your password");
        return;
    }
    if (confirmPw.value.trim().length === 0) {
        alert("Please confirm your password");
        return;
    }

    // Kiểm tra password
    if (pw.value.trim().length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }
    if (!pw.value.match(lowerCaseLetter)) {
        alert("Password must contain a lowercase letter");
        return;
    }
    if (!pw.value.match(upperCaseLetter)) {
        alert("Password must contain an uppercase letter");
        return;
    }
    if (!pw.value.match(numbers)) {
        alert("Password must contain a number");
        return;
    }

    // Kiểm tra confirm password
    if (pw.value !== confirmPw.value) {
        alert("Passwords do not match");
        return;
    }

    // Kiểm tra email đã tồn tại trong localStorage hay chưa
    let users = localStorage.users ? JSON.parse(localStorage.users) : [];
    // if (users.some(user => user.email === email.value.trim())) {
    //     alert("This email is already registered");
    //     return;
    // }

    for (let i=0;i < users.length;i++) {
        if (users[i].email === email.value.trim()) {
            alert("This email is already registered");
            return;
        }
    }


    users.push({
        username: username.value.trim(),
        email: email.value.trim(),
        pw: pw.value.trim()
    });
    localStorage.setItem("users", JSON.stringify(users));


    location.replace("login.html");
});