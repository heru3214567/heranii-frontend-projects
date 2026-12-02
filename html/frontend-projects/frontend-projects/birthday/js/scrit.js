// =========================
// MAIN SCRIPT
// COSMIC BIRTHDAY
// =========================


// Select Elements

const launchButton = document.getElementById("launch");

const hero = document.querySelector(".hero");

const journey = document.querySelector(".journey");

const clickSound = document.getElementById("clickSound");





// =========================
// LAUNCH JOURNEY
// =========================


launchButton.addEventListener("click",()=>{


// Play click sound

if(clickSound){

clickSound.play();

}



// Change button text

launchButton.innerHTML =
"Launching Universe 🚀";



// Add disappearing animation

hero.classList.add("hide");




// Wait and move to journey

setTimeout(()=>{


hero.style.display="none";


journey.classList.add("active");



window.scrollTo({

top:journey.offsetTop,

behavior:"smooth"

});



},2000);



});








// =========================
// REPLAY BUTTON
// =========================


const replay =
document.getElementById("replay");



if(replay){


replay.addEventListener("click",()=>{


location.reload();


});


}







// =========================
// CURSOR GLOW EFFECT
// =========================


const cursor =
document.createElement("div");


cursor.className="cursor";


document.body.appendChild(cursor);





document.addEventListener("mousemove",(e)=>{


cursor.style.left =
e.pageX+"px";


cursor.style.top =
e.pageY+"px";



});