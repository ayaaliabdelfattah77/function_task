
setInterval(function updateClock(){
const date = new Date()
// document.write(date)
let hours = date.getHours() -12

let minutes = date.getMinutes()

let seconds = date.getSeconds()
let day = date.getDay()

minutes = minutes.toString().padStart(2, "0");
seconds = seconds.toString().padStart(2, "0");
hours = hours.toString().padStart(2, "0");


const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let dayName = days[day];

document.getElementById("clock").innerHTML = `${hours} : ${minutes} : ${seconds} <br> <span class="day">${dayName}</span>

`;


},1000)



