// ===========================
// LOADING SCREEN
// ===========================

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loading-screen").style.opacity = "0";

setTimeout(() => {

document.getElementById("loading-screen").style.display = "none";

document.getElementById("app").style.display = "block";

},1000);

},4000);

});

// ===========================
// PAGE NAVIGATION
// ===========================

function nextPage(page){

document
.querySelectorAll(".page")
.forEach(p=>p.classList.remove("active"));

document
.getElementById("page"+page)
.classList.add("active");

}

function prevPage(page){

document
.querySelectorAll(".page")
.forEach(p=>p.classList.remove("active"));

document
.getElementById("page"+page)
.classList.add("active");

}

// ===========================
// TYPING EFFECT
// ===========================

const story = `

[ MEMORY DATABASE OPENED ]

Target :
KONITA

Status :
MOST IMPORTANT PERSON

-----------------------------------

Hai Konita...

Aku tidak tahu bagaimana semuanya
berawal.

Tetapi aku tahu satu hal.

Sejak kamu hadir,
banyak hari terasa lebih indah.

Banyak senyum yang muncul
karena kehadiranmu.

Banyak momen yang menjadi
lebih berwarna karena kamu.

-----------------------------------

Aku sayang Konita.

Aku sayang Konita karena
senyumnya.

Aku sayang Konita karena
perhatiannya.

Aku sayang Konita karena
kesabarannya.

Aku sayang Konita karena
dirinya sendiri.

-----------------------------------

Terima kasih
karena telah hadir.

Terima kasih
karena telah bertahan.

Terima kasih
karena menjadi Konita.

`;

const typingBox =
document.getElementById("typingBox");

let charIndex = 0;

function typeStory(){

if(!typingBox) return;

if(charIndex < story.length){

typingBox.innerHTML +=
story.charAt(charIndex);

charIndex++;

setTimeout(typeStory,25);

}

}

setTimeout(typeStory,4500);

// ===========================
// REASONS SYSTEM
// ===========================

const reasons = [

"💙 Aku sayang Konita karena senyumnya.",

"💙 Aku sayang Konita karena selalu membuat hari terasa lebih baik.",

"💙 Aku sayang Konita karena perhatian kecilnya selalu berarti.",

"💙 Aku sayang Konita karena bisa membuatku tersenyum.",

"💙 Aku sayang Konita karena selalu menjadi dirinya sendiri.",

"💙 Aku sayang Konita karena kesabarannya.",

"💙 Aku sayang Konita karena kebaikannya.",

"💙 Aku sayang Konita karena kehadirannya.",

"💙 Aku sayang Konita karena semua kenangan yang pernah ada.",

"💙 Aku sayang Konita karena semuanya."
];

let reasonIndex = 0;

const reasonBtn =
document.getElementById("reasonBtn");

const reasonBox =
document.getElementById("reason-box");

if(reasonBtn){

reasonBtn.addEventListener("click",()=>{

if(reasonIndex < reasons.length){

const p =
document.createElement("p");

p.innerText =
reasons[reasonIndex];

reasonBox.appendChild(p);

reasonIndex++;

}

else{

reasonBtn.innerText =
"💕 Semua Alasan Sudah Terbuka";

}

});

}

// ===========================
// FLOATING HEARTS
// ===========================

const heartsContainer =
document.querySelector(".hearts-container");

function createHeart(){

if(!heartsContainer) return;

const heart =
document.createElement("div");

heart.classList.add("heart");

const hearts = [

"💙",
"💜",
"💕",
"💖",
"💗"

];

heart.innerHTML =
hearts[Math.floor(Math.random()*hearts.length)];

heart.style.left =
Math.random()*100 + "%";

heart.style.animationDuration =
(5 + Math.random()*5) + "s";

heart.style.fontSize =
(18 + Math.random()*25) + "px";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,700);

// ===========================
// STARS CANVAS
// ===========================

const canvas =
document.getElementById("stars");

const ctx =
canvas.getContext("2d");

function resizeCanvas(){

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}

resizeCanvas();

window.addEventListener(
"resize",
resizeCanvas
);

const stars = [];

for(let i=0;i<250;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

size:Math.random()*2,

speed:Math.random()*0.6

});

}

function animateStars(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"white";

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(
star.x,
star.y,
star.size,
0,
Math.PI*2
);

ctx.fill();

star.y += star.speed;

if(star.y > canvas.height){

star.y = 0;

star.x =
Math.random()*canvas.width;

}

});

requestAnimationFrame(
animateStars
);

}

animateStars();

// ===========================
// CYBER GLITCH TITLE
// ===========================

const logo =
document.querySelector(".logo");

setInterval(()=>{

if(!logo) return;

logo.style.opacity = ".7";

setTimeout(()=>{

logo.style.opacity = "1";

},120);

},5000);

// ===========================
// SECRET LOVE MODE
// ===========================

let secretCount = 0;

document.addEventListener("click",()=>{

secretCount++;

if(secretCount === 20){

alert(
"💙 Secret Message Unlocked 💙\n\nKonita, terima kasih sudah hadir di hidupku."
);

}

});

// ===========================
// ENDING EFFECT
// ===========================

const finalPage =
document.getElementById("page5");

const observer =
new MutationObserver(()=>{

if(finalPage.classList.contains("active")){

document.body.style.background =
"#000814";

}

});

observer.observe(
finalPage,
{
attributes:true
}
);
window.addEventListener("scroll",()=>{

const scrollTop =
document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const progress =
(scrollTop / scrollHeight) * 100;

document.getElementById(
"scroll-progress"
).style.width =
progress + "%";

});