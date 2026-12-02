// =========================
// CAKE SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const candle = document.querySelector(".candle");

const flame = document.querySelector(".flame");

const cakeMessage = document.getElementById("cakeMessage");





// =========================
// BLOW CANDLE
// =========================


if(candle){


candle.addEventListener("click",()=>{



// Prevent clicking twice

if(flame.classList.contains("blown")){

return;

}





// Turn off flame

flame.classList.add("blown");





// Create smoke

createSmoke();





// Change message

if(cakeMessage){


cakeMessage.innerHTML =
"🎉 Wish completed! Let the celebration begin!";


}





// Start confetti if available

if(typeof startConfetti === "function"){


startConfetti();


}



});



}








// =========================
// CREATE SMOKE
// =========================


function createSmoke(){



const smoke =
document.createElement("div");



smoke.className =
"smoke";





candle.appendChild(smoke);





setTimeout(()=>{


smoke.remove();


},2000);



}