
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("appointmentForm");
    const phone = document.getElementById("phone");
    const name = document.getElementById("name");
    const date = document.getElementById("preferredDate");

    const serialPopup = document.getElementById("serialPopup");
    const successMessage = document.getElementById("successMessage");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const loginError = document.getElementById("loginError");
    const signupError = document.getElementById("signupError");

    function getTodayDate() {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    date.min = getTodayDate();

    phone.addEventListener("input", function () {
        phone.value = phone.value.replace(/\D/g, "").slice(0, 10);
    });

    name.addEventListener("input", function () {
        name.value = name.value.replace(/[^a-zA-Z ]/g, "");
    });

    document.getElementById("serialHelp").onclick = function () {
        serialPopup.style.display = "flex";
    };

    document.getElementById("closePopup").onclick = function () {
        serialPopup.style.display = "none";
    };

    document.getElementById("closeSuccess").onclick = function () {
        successMessage.style.display = "none";
    };

    form.onsubmit = function (event) {
        event.preventDefault();

        let valid = true;
        const today = getTodayDate();

        document.querySelectorAll("#appointmentForm small").forEach(function (error) {
            error.textContent = "";
        });

        if (name.value.trim().length < 3) {
            document.getElementById("nameError").textContent =
                "Enter a valid name with at least 3 characters.";
            valid = false;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone.value)) {
            document.getElementById("phoneError").textContent =
                "Enter a valid 10 digit mobile number.";
            valid = false;
        }

        if (!document.getElementById("watchModel").value) {
            document.getElementById("watchError").textContent =
                "Please select a watch model.";
            valid = false;
        }

        const serialNumber = document.getElementById("serialNumber").value.trim();

        if (!/^[a-zA-Z0-9-]{4,30}$/.test(serialNumber)) {
            document.getElementById("serialError").textContent =
                "Enter a valid serial number.";
            valid = false;
        }

        if (!document.getElementById("serviceType").value) {
            document.getElementById("serviceError").textContent =
                "Please select a service.";
            valid = false;
        }

        if (!date.value) {
            document.getElementById("dateError").textContent =
                "Please select a date.";
            valid = false;
        } else if (date.value < today) {
            document.getElementById("dateError").textContent =
                "Please select today or a future date.";
            valid = false;
        }

        if (valid) {
            form.reset();
            date.min = getTodayDate();
            successMessage.style.display = "flex";
        }
    };

    document.getElementById("showSignup").onclick = function () {
        loginForm.style.display = "none";
        signupForm.style.display = "flex";

        document.getElementById("loginTitle").innerHTML = "CREATE<br>ACCOUNT.";
        document.getElementById("loginText").textContent =
            "Create your AURELIS account.";
    };

    document.getElementById("showLogin").onclick = function () {
        signupForm.style.display = "none";
        loginForm.style.display = "flex";

        document.getElementById("loginTitle").innerHTML = "WELCOME<br>BACK.";
        document.getElementById("loginText").textContent =
            "Login to your AURELIS account.";
    };

    signupForm.onsubmit = function (event) {
        event.preventDefault();

        const username = document.getElementById("signupUsername").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        signupError.textContent = "";

        if (username.length < 3) {
            signupError.textContent = "Username must have at least 3 characters.";
            return;
        }

        if (password.length < 6) {
            signupError.textContent = "Password must have at least 6 characters.";
            return;
        }

        if (password !== confirm) {
            signupError.textContent = "Passwords do not match.";
            return;
        }

        localStorage.setItem("aurelisUsername", username);
        localStorage.setItem("aurelisPassword", password);

        signupForm.reset();

        alert("Account created successfully. Please login.");

        document.getElementById("showLogin").click();
    };

    loginForm.onsubmit = function (event) {
        event.preventDefault();

        const username = document.getElementById("loginUsername").value.trim();
        const password = document.getElementById("loginPassword").value;

        const savedUsername = localStorage.getItem("aurelisUsername");
        const savedPassword = localStorage.getItem("aurelisPassword");

        loginError.textContent = "";

        if (!savedUsername) {
            loginError.textContent = "Please create an account first.";
        } else if (
            username === savedUsername &&
            password === savedPassword
        ) {
            alert("Login successful. Welcome to AURELIS.");
            loginForm.reset();
        } else {
            loginError.textContent = "Invalid username or password.";
        }
    };

});
