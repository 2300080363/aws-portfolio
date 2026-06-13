// Smooth Navbar Shadow

window.addEventListener("scroll", function () {

const header = document.querySelector("header");

header.classList.toggle("sticky", window.scrollY > 50);

});

// Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

if (pageYOffset >= sectionTop) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") == "#" + current) {
link.classList.add("active");
}

});

});

// Typing Effect

const text = [
"Cloud Engineer",
"AWS Developer",
"AI Enthusiast",
"Full Stack Learner"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === text.length){

count = 0;

}

currentText = text[count];

letter = currentText.slice(0, ++index);

document.querySelector(".hero h2").textContent = letter;

if(letter.length === currentText.length){

count++;

index = 0;

setTimeout(type,1500);

}else{

setTimeout(type,120);

}

})();
const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.body.scrollTop>300 || document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

};

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};