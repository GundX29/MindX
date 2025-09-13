const registerForm = document.getElementById("register-form")

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let gender = document.querySelector('input[name="gender"]:checked')

    const user = {
        fullname: registerForm.fullName.value.trim(),
        username: registerForm.username.value.trim(),
        email: registerForm.email.value.trim(),
        phoneNumber: registerForm.phoneNumber.value.trim(),
        password: registerForm.password.value.trim(),
        confirmPassword: registerForm.confirmPassword.value.trim(),
        gender: gender?gender.value:"No gender selected",
    }

    console.log(user)
})