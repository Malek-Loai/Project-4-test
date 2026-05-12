

let username = document.querySelector("#username")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let confirmPass = document.querySelector("#confirm_pass")

let registerBtn = document.querySelector("#sign_up")

registerBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if (username.value === "" || email.value === "" || password.value === "" || confirmPass.value === ""){
        alert("Fill All Data PLS !")
    }
    else{
        if (password.value !== confirmPass.value){
            alert("Confirm Password Is Wrong")
            let check = document.getElementById("check_i")
            check.style.color = "red"
        }
        else{
            localStorage.setItem("username" , username.value)
            localStorage.setItem("email" , email.value)
            localStorage.setItem("password" , password.value)

            setTimeout(() => {
                window.location = "login.html"
            } , 2000)
        }
    }
})

let showpass = document.querySelector("#eye")
let hidepass = document.querySelector("#closed_eye")

hidepass.addEventListener("click" , function(){
    hidepass.style.display = "none"
    showpass.style.display = "block"

    password.type = "text"
})

showpass.addEventListener("click" , function(){
    showpass.style.display = "none"
    hidepass.style.display = "block"

    password.type = "password"
})

let showpass1 = document.querySelector("#eye1")
let hidepass1 = document.querySelector("#closed_eye1")

hidepass1.addEventListener("click" , function(){
    hidepass1.style.display = "none"
    showpass1.style.display = "block"

    confirmPass.type = "text"
})

showpass1.addEventListener("click" , function(){
    showpass1.style.display = "none"
    hidepass1.style.display = "block"

    confirmPass.type = "password"
})