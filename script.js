// Preloader
window.onload = function(){
document.getElementById("preloader").style.display = "none";
};

// Scroll to section
function scrollToSection(id){
document.getElementById(id).scrollIntoView();
}

// Modal
function openModal(){
document.getElementById("bookingModal").style.display="flex";
}

function closeModal(){
document.getElementById("bookingModal").style.display="none";
}

function bookSuccess(){
alert("Booking Request Submitted Successfully!");
closeModal();
}

// Form Validation
function validateForm(){
alert("Message Sent Successfully!");
return false;
}

// Back To Top
window.onscroll=function(){
let btn=document.getElementById("topBtn");
if(document.body.scrollTop>200||document.documentElement.scrollTop>200){
btn.style.display="block";
}else{
btn.style.display="none";
}
}

function topFunction(){
document.body.scrollTop=0;
document.documentElement.scrollTop=0;
}

// Image Slider
const images=[
"https://source.unsplash.com/1200x600/?sigiriya",
"https://source.unsplash.com/1200x600/?ella,sri-lanka",
"https://source.unsplash.com/1200x600/?mirissa"
];

let index=0;
setInterval(()=>{
index++;
if(index>=images.length) index=0;
document.getElementById("slide").src=images[index];
},3000);