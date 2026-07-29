window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1800);

});

// =============================
// THEME SWITCHER
// =============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("dark")){

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        localStorage.setItem("theme","dark");

    }

    else{

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        localStorage.setItem("theme","light");

    }

});

// Load saved theme

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

// =============================
// SCROLL PROGRESS BAR
// =============================

window.onscroll=function(){

    let scrollTop=document.documentElement.scrollTop;

    let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

    let progress=(scrollTop/height)*100;

    document.getElementById("progress-bar").style.width=progress+"%";

}

// =============================
// BACK TO TOP BUTTON
// =============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

// =============================
// ANIMATED COUNTERS
// =============================

function counter(id,end,speed){

    let count=0;

    let increase=end/100;

    let timer=setInterval(()=>{

        count+=increase;

        if(count>=end){

            count=end;

            clearInterval(timer);

        }

        document.getElementById(id).innerHTML=Math.floor(count);

    },speed);

}

counter("reports",250,20);

counter("trees",150,25);

counter("recycled",1250,15);

counter("carbon",600,18);

// =============================
// REPORT FORM
// =============================

const reportForm=document.getElementById("reportForm");

let reports=JSON.parse(localStorage.getItem("reports")) || [];

reportForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const report={

        name:document.getElementById("name").value,

        phone:document.getElementById("phone").value,

        waste:document.getElementById("waste").value,

        kg:document.getElementById("kg").value,

        description:document.getElementById("description").value,

        date:new Date().toLocaleDateString()

    };

    reports.push(report);

    localStorage.setItem("reports",JSON.stringify(reports));

    alert("✅ Waste report submitted successfully!");

    reportForm.reset();

});

// =============================
// WASTE DIVERSION TRACKER
// =============================

let totalKg=0;

reports.forEach(item=>{

    totalKg+=Number(item.kg);

});

document.getElementById("progressText").innerHTML=totalKg+" KG Diverted";

let percentage=Math.min((totalKg/5000)*100,100);

document.getElementById("progressFill").style.width=percentage+"%";

// =============================
// SCROLL ANIMATIONS
// =============================

const hiddenElements=document.querySelectorAll(".card,.tip,.centre-card,.weather-card,.quote");

function reveal(){

    hiddenElements.forEach((el)=>{

        const top=el.getBoundingClientRect().top;

        const visible=window.innerHeight-100;

        if(top<visible){

            el.classList.add("fade-up");

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();
/*========================================
        JAVASCRIPT PART 2
     APIs, Map & Live Features
=========================================*/

// ===============================
// GEOLOCATION API
// ===============================

const city = document.getElementById("city");

if(navigator.geolocation){

    navigator.geolocation.getCurrentPosition(success,error);

}else{

    city.innerHTML="Location not supported";

}

function success(position){

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    city.innerHTML="Location Detected";

    loadMap(lat,lon);

    getWeather(lat,lon);

}

function error(){

    city.innerHTML="Location Permission Denied";

}

// ===============================
// LEAFLET MAP
// ===============================

function loadMap(lat,lon){

    const map=L.map("mapContainer").setView([lat,lon],13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{

        attribution:"© OpenStreetMap"

    }).addTo(map);

    // User Location

    L.marker([lat,lon])

    .addTo(map)

    .bindPopup("📍 Your Current Location")

    .openPopup();

    // Recycling Centre 1

    L.marker([lat+0.01,lon+0.01])

    .addTo(map)

    .bindPopup("♻ Tamale Recycling Centre");

    // Recycling Centre 2

    L.marker([lat-0.01,lon])

    .addTo(map)

    .bindPopup("🗑 Plastic Collection Point");

    // Recycling Centre 3

    L.marker([lat,lon-0.015])

    .addTo(map)

    .bindPopup("🌱 Organic Waste Centre");

}

// ===============================
// WEATHER API
// ===============================

// Replace with your own OpenWeather API key

const API_KEY="YOUR_OPENWEATHER_API_KEY";

function getWeather(lat,lon){

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)

.then(response=>response.json())

.then(data=>{

document.getElementById("city").innerHTML=data.name;

document.getElementById("temp").innerHTML=Math.round(data.main.temp)+"°C";

document.getElementById("condition").innerHTML=data.weather[0].description;

})

.catch(()=>{

document.getElementById("condition").innerHTML="Unable to load weather.";

});

}

// ===============================
// RANDOM ECO QUOTE
// ===============================

fetch("https://dummyjson.com/quotes/random")

.then(response=>response.json())

.then(data=>{

document.getElementById("quote").innerHTML=

`"${data.quote}"<br><br><strong>- ${data.author}</strong>`;

})

// ===============================
// TOAST NOTIFICATION
// ===============================

function showToast(message){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},500);

},3000);

}

// ===============================
// FORM SUCCESS MESSAGE
// ===============================

reportForm.addEventListener("submit",()=>{

showToast("♻ Waste Report Submitted Successfully!");

});

// ===============================
// ACHIEVEMENT BADGE
// ===============================

function checkBadges(){

if(reports.length>=5){

showToast("🏅 Congratulations! Eco Hero Badge Unlocked");

}

if(reports.length>=10){

showToast("🌍 Climate Champion Badge Unlocked");

}

}

checkBadges();

// ===============================
// LIVE CLOCK
// ===============================

const clock=document.createElement("h3");

clock.style.textAlign="center";

clock.style.margin="20px";

document.body.insertBefore(clock,document.body.firstChild);

setInterval(()=>{

const now=new Date();

clock.innerHTML=

now.toLocaleTimeString();

},1000);

// ===============================
// AUTO UPDATE STATS
// ===============================

document.getElementById("reports").innerHTML=reports.length;

let recycled=0;

reports.forEach(item=>{

recycled+=Number(item.kg);

});

document.getElementById("recycled").innerHTML=recycled;

document.getElementById("trees").innerHTML=Math.floor(recycled/8);

document.getElementById("carbon").innerHTML=Math.floor(recycled*0.5);

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});


const searchBox = document.createElement("input");

searchBox.placeholder = "Search Recycling Centre...";

searchBox.style.width = "80%";
searchBox.style.maxWidth = "500px";
searchBox.style.display = "block";
searchBox.style.margin = "20px auto";
searchBox.style.padding = "15px";
searchBox.style.borderRadius = "10px";
searchBox.style.border = "2px solid #1abc9c";

const centresSection = document.querySelector(".centres");

centresSection.parentElement.insertBefore(searchBox, centresSection);

searchBox.addEventListener("keyup", () => {

    const value = searchBox.value.toLowerCase();

    document.querySelectorAll(".centre-card").forEach(card => {

        if(card.innerText.toLowerCase().includes(value)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

});

// =============================
// IMAGE PREVIEW
// =============================

const imageInput = document.createElement("input");

imageInput.type = "file";

imageInput.accept = "image/*";

imageInput.style.marginTop = "20px";

reportForm.appendChild(imageInput);

const preview = document.createElement("img");

preview.style.width = "200px";
preview.style.marginTop = "20px";
preview.style.display = "none";
preview.style.borderRadius = "10px";

reportForm.appendChild(preview);

imageInput.addEventListener("change", function(){

    const file = this.files[0];

    if(file){

        preview.src = URL.createObjectURL(file);

        preview.style.display = "block";

    }

});

// =============================
// ENVIRONMENTAL IMPACT
// =============================

const impact = document.createElement("div");
impact.style.textAlign = "center";
impact.style.padding = "40px";
	
impact.innerHTML = `
<h2>Environmental Impact</h2>
<h3 id="impactText">Calculating...</h3>
`;

document.body.appendChild(impact);

let plasticSaved = recycled * 2;

document.getElementById("impactText").innerHTML =

`
🌱 ${plasticSaved} Plastic Bottles Diverted<br><br>

🌍 ${Math.floor(recycled*0.75)}kg CO₂ Prevented<br><br>

♻ ${recycled}kg Successfully Recycled
`;

// =============================
// COLLECTION COUNTDOWN
// =============================

const countdown = document.createElement("div");

countdown.style.textAlign = "center";

countdown.style.padding = "30px";

document.body.appendChild(countdown);

let collection = new Date();

collection.setDate(collection.getDate()+7);

function updateCountdown(){

const now = new Date();

const diff = collection-now;

const days = Math.floor(diff/(1000*60*60*24));

countdown.innerHTML =

`🗑 Next Waste Collection: <strong>${days} Days Remaining</strong>`;

}

setInterval(updateCountdown,1000);

// =============================
// ECO SCORE
// =============================

let ecoScore = reports.length*10 + recycled;

const scoreCard = document.createElement("div");

scoreCard.className="card";

scoreCard.style.margin="40px auto";

scoreCard.style.maxWidth="350px";

scoreCard.innerHTML=`

<h2>Eco Score</h2>

<h1>${ecoScore}</h1>

<p>Keep reporting waste to increase your score.</p>

`;

document.body.appendChild(scoreCard);

// =============================
// RANDOM ECO FACTS
// =============================

const facts=[

"Recycling one aluminium can saves enough energy to run a TV for 3 hours.",

"Plastic can take over 400 years to decompose.",

"Glass is 100% recyclable forever.",

"Paper recycling reduces air pollution by around 70%.",

"Organic waste can become valuable compost."

];

const fact=document.createElement("div");

fact.className="quote";

document.body.appendChild(fact);

setInterval(()=>{

let random=Math.floor(Math.random()*facts.length);

fact.innerHTML=`<h2>Eco Fact</h2><p>${facts[random]}</p>`;

},5000);

// =============================
// DAILY CHALLENGE
// =============================

const challenge=document.createElement("div");

challenge.className="card";

challenge.innerHTML=`

<h2>Today's Challenge</h2>

<p>Collect and recycle at least 5 plastic bottles today.</p>

`;

document.body.appendChild(challenge);

// =============================
// VISITOR COUNTER
// =============================

let visitors=localStorage.getItem("visitors");

if(!visitors){

visitors=1;

}else{

visitors++;

}

localStorage.setItem("visitors",visitors);

const visitorCard=document.createElement("div");

visitorCard.className="card";

visitorCard.innerHTML=`

<h2>Visitors</h2>

<h1>${visitors}</h1>

`;

document.body.appendChild(visitorCard);

// =============================
// WELCOME MESSAGE
// =============================

setTimeout(()=>{

showToast("🌿 Welcome to Waste-To-Wealth Hub");

},1500);

// =============================
// SUCCESS SOUND
// =============================

const audio=new Audio(

"https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3"

);

reportForm.addEventListener("submit",()=>{

audio.play();

});

// =============================
// AUTO SAVE
// =============================

setInterval(()=>{

localStorage.setItem("reports",JSON.stringify(reports));

},5000);

// =============================
// FINISH
// =============================

console.log("Waste-To-Wealth Hub Loaded Successfully!");
