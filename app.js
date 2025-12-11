function loginUser() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("loggedIn", "true");

        Swal.fire({
            icon: "success",
            title: "Login Successful",
            timer: 1200,
            showConfirmButton: false
        });

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1300);

    } else {
        Swal.fire("Error", "Incorrect username or password!", "error");
    }
}
