const openBtn =
document.getElementById("openBtn");

const page1 =
document.getElementById("page1");

const page2 =
document.getElementById("page2");

openBtn.addEventListener("click", () => {

page1.classList.remove("active");

setTimeout(() => {

page2.classList.add("active");

startConfetti();

}, 500);

});

function startConfetti(){

const container =
document.getElementById("confetti");

const items = [

"🎊",
"🎓",
"🏎️",
"⚗️",
"🧪",
"⚛️",
"✨",
"⭐",
"💛",
"🏁"

];

for(let i=0;i<220;i++){

const el =
document.createElement("div");

el.classList.add("confetti");

el.innerHTML =
items[
Math.floor(
Math.random()*items.length
)
];

el.style.left =
Math.random()*100 + "vw";

el.style.animationDuration =
(Math.random()*4+3)+"s";

el.style.animationDelay =
(Math.random()*2)+"s";

container.appendChild(el);

}

}