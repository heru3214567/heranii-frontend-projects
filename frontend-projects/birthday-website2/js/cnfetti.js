// =========================
// CONFETTI SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const confettiContainer =
document.getElementById("confetti-container");






// =========================
// START CONFETTI
// =========================


function startConfetti(){



if(!confettiContainer){

return;

}





for(let i = 0; i < 150; i++){



const confetti =
document.createElement("div");



confetti.className =
"confetti";





// Random position

confetti.style.left =
Math.random()*100 + "%";





// Random size

const size =
Math.random()*10 + 5;


confetti.style.width =
size + "px";


confetti.style.height =
size + "px";





// Random rotation

confetti.style.transform =

`rotate(${Math.random()*360}deg)`;





// Random animation delay

confetti.style.animationDelay =

Math.random()*2 + "s";





confettiContainer.appendChild(confetti);






// Remove after animation


setTimeout(()=>{


confetti.remove();


},5000);



}



}







// =========================
// AUTO CLEAN
// =========================


window.addEventListener("beforeunload",()=>{


if(confettiContainer){


confettiContainer.innerHTML="";


}


});