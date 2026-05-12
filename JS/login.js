

let username = document.getElementById("username")
let password = document.getElementById("password")

let loginBtn = document.getElementById("sign_in")

let getuser = localStorage.getItem("username")
let getpass = localStorage.getItem("password")
let getemail = localStorage.getItem("email")

loginBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(username.value == "" || password.value == ""){
        alert("Fill All Data Pls")
    }
    else{
        if(username.value !== getuser || password.value !== getpass){
            alert("Wrong Data Please Try Again")
        }
        else{
            setTimeout(() => {
                window.location = "index.html"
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