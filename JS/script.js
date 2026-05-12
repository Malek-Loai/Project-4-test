

let BtnsDiv = document.querySelector("#BtnsDiv")
let userInfo = document.querySelector("#user_info")
let name = document.querySelector("#Name")

if(localStorage.getItem("username")){

    function LogIn(){

        BtnsDiv.style.display = "none"

        userInfo.style.display = "block"
    
        name.innerHTML = localStorage.getItem("username")
        name.style.color = "#c8a97e"
    }
    LogIn()
}

// let LogOutBtn = document.getElementById("logout_Btn")

// LogOutBtn.addEventListener("click" , function LogOut(){

//     BtnsDiv.style.display = "block"

//     userInfo.style.display = "none"

//     // مؤقت
//     localStorage.removeItem("username")
// })

// ------------------------------------------------------------

let menuBtn = document.getElementById("menuBtn")
let list = document.querySelector("#menu")

menuBtn.addEventListener("click" , function(){
    list.classList.toggle("hidden")
})

// ------------------------------------------------------------

// حدد العناصر اللي بدك عليها التأثير
const items = document.querySelectorAll('.item');

// أنشئ الـ Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // العنصر صار بالنص → أضف الكلاس
            entry.target.classList.add('active');
        } else {
            // إذا طلع من النص → شيل الكلاس (اختياري)
            entry.target.classList.remove('active');
        }
    });
}, 
{
    root: null, // يعني الشاشة نفسها
    threshold: 0.8 // العنصر لازم يكون 50% ظاهر بالنص
});

// اربط العناصر بالـ Observer
if (window.innerWidth < 1199){
    items.forEach(item => observer.observe(item));
}

// --------------------------------------------------------------

