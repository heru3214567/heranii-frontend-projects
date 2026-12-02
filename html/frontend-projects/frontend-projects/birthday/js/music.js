// =========================
// MUSIC SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const spaceMusic =
document.getElementById("spaceMusic");

const launchButton =
document.getElementById("launch");





// Default volume

if(spaceMusic){

spaceMusic.volume = 0.4;

}







// =========================
// START MUSIC AFTER CLICK
// =========================



if(launchButton){


launchButton.addEventListener("click",()=>{


if(spaceMusic){


spaceMusic.play()
.catch(error=>{


console.log("Music waiting for user interaction");


});


}


});


}







// =========================
// FADE IN MUSIC
// =========================


function fadeInMusic(){



if(!spaceMusic) return;



spaceMusic.volume = 0;



spaceMusic.play();





let volume = 0;



const fade = setInterval(()=>{



if(volume < 0.4){


volume += 0.02;


spaceMusic.volume = volume;


}

else{


clearInterval(fade);


}



},100);



}








// =========================
// FADE OUT MUSIC
// =========================


function fadeOutMusic(){



if(!spaceMusic) return;



let volume =
spaceMusic.volume;



const fade =
setInterval(()=>{



if(volume > 0){


volume -= 0.02;


spaceMusic.volume =
volume;


}


else{


spaceMusic.pause();


clearInterval(fade);


}



},100);



}








// =========================
// OPTIONAL MUSIC BUTTON
// =========================



const musicButton =
document.getElementById("musicControl");



if(musicButton){



musicButton.addEventListener("click",()=>{



if(spaceMusic.paused){


spaceMusic.play();


musicButton.innerHTML="🔊";


}

else{


spaceMusic.pause();


musicButton.innerHTML="🔇";


}



});



}