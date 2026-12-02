// =========================
// GIFT BOX SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================


const giftBox = document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");

const clickSoundGift = document.getElementById("clickSound");





// =========================
// OPEN GIFT
// =========================


if(giftBox){


giftBox.addEventListener("click",()=>{



// Prevent double opening

if(giftBox.classList.contains("open")){

return;

}





// Add open animation

giftBox.classList.add("open");





// Play sound

if(clickSoundGift){

clickSoundGift.currentTime = 0;

clickSoundGift.play();

}





// Change message

if(giftMessage){


giftMessage.innerHTML =
"✨ A beautiful surprise is waiting for you 💙";


}





// Create sparkles

createSparkles();



});



}








// =========================
// SPARKLE CREATOR
// =========================


function createSparkles(){



for(let i = 0; i < 30; i++){



const sparkle =
document.createElement("div");



sparkle.className =
"sparkle";





// Random position

sparkle.style.left =
Math.random()*200 + "px";


sparkle.style.top =
Math.random()*150 + "px";





giftBox.appendChild(sparkle);





// Remove after animation

setTimeout(()=>{


sparkle.remove();


},2000);



}


}