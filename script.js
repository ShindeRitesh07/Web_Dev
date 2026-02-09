document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    if (!name || !email || password.length < 6) {
        alert("Please fill all fields with valid data (password min 6 chars).");
        return;
    }
    let userData = { name, email, password };
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    alert("User registered successfully!");
    this.reset(); // Clear form
    window.open("list.html", "_blank"); // Open users list
});