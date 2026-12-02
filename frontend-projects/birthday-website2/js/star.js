// =========================
// STAR SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const starContainer = document.getElementById("stars");





// =========================
// CREATE STARS
// =========================


function createStars(){



if(!starContainer) return;



for(let i = 0; i < 200; i++){



const star = document.createElement("div");



star.className = "star";





// Random position


star.style.left =
Math.random() * 100 + "%";



star.style.top =
Math.random() * 100 + "%";





// Random size


const size =
Math.random() * 3 + 1;



star.style.width =
size + "px";


star.style.height =
size + "px";





// Random animation delay


star.style.animationDelay =
Math.random() * 5 + "s";





starContainer.appendChild(star);



}


}





createStars();








// =========================
// SHOOTING STARS
// =========================



function createShootingStar(){



const space =
document.querySelector(".shooting-stars");



if(!space) return;



const shooting =
document.createElement("div");



shooting.className =
"shooting-star";





shooting.style.top =
Math.random()*50 + "%";



shooting.style.left =
Math.random()*100 + "%";





space.appendChild(shooting);





// Remove after animation


setTimeout(()=>{


shooting.remove();


},4000);



}







// Create shooting star every few seconds


setInterval(()=>{


createShootingStar();



},3000);