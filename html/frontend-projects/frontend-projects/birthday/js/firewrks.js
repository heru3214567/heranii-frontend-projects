// =========================
// FIREWORKS SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const fireworksContainer =
document.getElementById("fireworks");





// =========================
// CREATE FIREWORK
// =========================


function createFirework(){



if(!fireworksContainer){

return;

}





const firework =
document.createElement("div");



firework.className =
"firework";





// Random position

firework.style.left =
Math.random()*100 + "%";


firework.style.top =
Math.random()*70 + "%";





fireworksContainer.appendChild(firework);





// Create particles

for(let i = 0; i < 25; i++){



createParticle(firework);



}






// Remove firework


setTimeout(()=>{


firework.remove();


},2000);



}








// =========================
// PARTICLE CREATOR
// =========================


function createParticle(parent){



const particle =
document.createElement("span");



particle.className =
"firework-particle";





const angle =
Math.random()*360;



const distance =
Math.random()*120 + 50;





particle.style.setProperty(
"--x",
Math.cos(angle * Math.PI / 180)
*
distance
+
"px"
);



particle.style.setProperty(
"--y",
Math.sin(angle * Math.PI / 180)
*
distance
+
"px"
);






parent.appendChild(particle);






setTimeout(()=>{


particle.remove();


},2000);



}








// =========================
// START FIREWORKS
// =========================


function startFireworks(){



setInterval(()=>{


createFirework();



},800);



}