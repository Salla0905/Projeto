const option1 = document.querySelector("#option1")
const option2 = document.querySelector("#option2")
const option3 = document.querySelector("#option3")
const option4 = document.querySelector("#option4")
const option5 = document.querySelector("#option5")
const option6 = document.querySelector("#option6")
const credits = document.querySelector("#credits")
credits.addEventListener("click", ()=>{
    window.location.href = "credits.html";
})
option1.addEventListener("click", ()=>{
    window.location.href = "incident.html"
})
option4.addEventListener("click", ()=>{
    window.location.href = "illness.html"
})
option5.addEventListener("click", ()=>{
    window.location.href = "memory.html"
})
option6.addEventListener("click", ()=>{
    window.location.href = "routine.html"
})
option2.addEventListener("click", ()=>{
    window.location.href = "agni.html"
})