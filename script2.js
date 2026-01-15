const inputs = document.querySelectorAll(".input-box input");
const password = document.querySelector(".pass");
const check = document.querySelector(".check");
const para = document.querySelector(".email")
const email = localStorage.getItem("email");

para.innerText = email;
inputs.forEach(input => {
    input.addEventListener("focus", () => {
        input.parentElement.classList.add("active");
    });

    input.addEventListener("blur", () => {
        if (input.value === "") {
            input.parentElement.classList.remove("active");
        }
    });

});

check.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
    }
    else {
        password.type = "password";
    }
})