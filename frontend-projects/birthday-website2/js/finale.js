// =========================
// FINALE SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const finaleSection =
document.querySelector(".finale");


const finalTitle =
document.getElementById("finalTitle");


const finalMessage =
document.getElementById("finalMessage");





// =========================
// FINAL TEXT
// =========================


const endingTitle =
"HAPPY BIRTHDAY 🎂✨";



const endingMessage =

`May your life always be filled with

beautiful memories,

endless dreams,

and countless reasons to smile🌌.
`









// =========================
// START FINALE
// =========================


function startFinale(){



if(!finaleSection){

return;

}





// Show finale

finaleSection.style.display =
"flex";



setTimeout(()=>{


finaleSection.classList.add("show");



},100);





// Add text

if(finalTitle){


typeWriter(

finalTitle,

endingTitle,

100

);


}





if(finalMessage){


setTimeout(()=>{


typeWriter(

finalMessage,

endingMessage,

50

);



},1500);



}






// Start fireworks

if(typeof startFireworks === "function"){


startFireworks();


}






// Change music

const finalMusic =
document.getElementById("birthdayMusic");



if(finalMusic){


finalMusic.play();



}




}








// =========================
// CONNECT TO CAKE ENDING
// =========================


const cakeMessage =
document.getElementById("cakeMessage");



if(cakeMessage){



cakeMessage.addEventListener("click",()=>{



startFinale();



});



}







// =========================
// REPLAY
// =========================


const replay =
document.getElementById("replay");



if(replay){



replay.addEventListener("click",()=>{


location.reload();



});


}