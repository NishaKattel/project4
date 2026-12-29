document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (role === "") {
        alert("Please select your role.");
        return;
    }

    if (username === "") {
        alert("Please enter your username.");
        return;
    }

    if (password === "") {
        alert("Please enter your password.");
        return;
    }

    if (role === "user") {
        window.location.href = "/home/";
    } else {
        alert("This section is not available yet.");
    }

});