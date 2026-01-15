const inputs = document.querySelectorAll(".input-box input");
const emailInput = document.querySelector("#email")
const next = document.querySelector(".btn");

inputs.forEach(input => {

    // when user clicks inside input
    input.addEventListener("focus", () => {
        input.parentElement.classList.add("active");
    });

    // when user clicks outside input
    input.addEventListener("blur", () => {
        if (input.value === "") {
            input.parentElement.classList.remove("active");
        }
    });

});

next.addEventListener("click", () => {
    localStorage.setItem("email", emailInput.value);

    if (emailInput.value === "") {
        alert("Please Enter Your Email before continue!")
    }
    else {
        window.location.href = "next.html";
    }
})
