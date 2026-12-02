// =========================
// LOADER SCRIPT
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const loader = document.querySelector(".loader");

const progressBar = document.querySelector(".progress-bar");





window.addEventListener("load",()=>{



// Make progress complete

if(progressBar){

progressBar.style.width="100%";

}





// Wait before hiding loader

setTimeout(()=>{



loader.style.opacity="0";

loader.style.transition="1.5s";





// Remove loader completely

setTimeout(()=>{


loader.style.display="none";


},1500);





},3000);



});