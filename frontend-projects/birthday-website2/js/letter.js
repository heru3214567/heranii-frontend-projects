// =========================
// LETTER SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const envelope =
document.getElementById("envelope");


const letterText =
document.getElementById("letterText");





// =========================
// LETTER MESSAGE
// =========================


const message = `

Happy Birthday Dagi 🎂✨


Today is not just another day.

It is a reminder of how special
and valuable you are.


May your dreams become bigger,
your happiness become endless,
and your journey be filled with
beautiful moments.


Keep shining Enjoy every second 
of your amazing life.


With love ❤️

`;







// =========================
// OPEN LETTER
// =========================


if(envelope){


envelope.addEventListener("click",()=>{



// Prevent opening twice

if(envelope.classList.contains("open")){

return;

}





// Add opening animation

envelope.classList.add("open");





// Start typing after paper moves

setTimeout(()=>{


typeLetter();



},1500);



});



}








// =========================
// TYPEWRITER EFFECT
// =========================


let letterIndex = 0;



function typeLetter(){



if(!letterText){

return;

}





letterText.innerHTML = "";

letterIndex = 0;





const typing = setInterval(()=>{



if(letterIndex < message.length){



letterText.innerHTML +=

message.charAt(letterIndex);



letterIndex++;



}

else{


clearInterval(typing);



}



},50);



}