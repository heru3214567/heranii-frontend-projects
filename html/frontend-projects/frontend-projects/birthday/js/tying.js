// =========================
// TYPING EFFECT SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



// =========================
// TYPE FUNCTION
// =========================


function typeWriter(element, text, speed = 50){



if(!element){

return;

}





element.innerHTML = "";



let index = 0;





const typing = setInterval(()=>{



if(index < text.length){



element.innerHTML += text.charAt(index);



index++;


}

else{


clearInterval(typing);


}



}, speed);



}








// =========================
// DELETE TEXT EFFECT
// =========================


function deleteText(element, speed = 50){



if(!element){

return;

}





let text =
element.innerHTML;



let index =
text.length;





const deleting =
setInterval(()=>{



if(index > 0){



element.innerHTML =

text.substring(0,index);



index--;


}

else{


clearInterval(deleting);


}



},speed);



}








// =========================
// AUTO HERO TYPING
// =========================


window.addEventListener("load",()=>{



const heroTitle =
document.querySelector(".description");



if(heroTitle){


const originalText =
heroTitle.innerHTML;



typeWriter(
heroTitle,
originalText,
40
);



}



});