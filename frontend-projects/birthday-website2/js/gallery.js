// =========================
// MEMORY GALAXY SYSTEM
// COSMIC BIRTHDAY EXPERIENCE
// =========================



const memoryImages =
document.querySelectorAll(".memory-card img");



const imagePreview =
document.getElementById("imagePreview");


const previewImage =
document.getElementById("previewImage");


const closePreview =
document.getElementById("closePreview");







// =========================
// OPEN IMAGE
// =========================


memoryImages.forEach((image)=>{



image.addEventListener("click",()=>{



if(imagePreview && previewImage){



previewImage.src =
image.src;



imagePreview.style.display =
"flex";



}



});



});







// =========================
// CLOSE IMAGE
// =========================


if(closePreview){



closePreview.addEventListener("click",()=>{


imagePreview.style.display =
"none";


});



}







// =========================
// CLOSE BY CLICKING OUTSIDE
// =========================


if(imagePreview){



imagePreview.addEventListener("click",(event)=>{



if(event.target === imagePreview){



imagePreview.style.display =
"none";


}



});



}







// =========================
// FLOATING MEMORY EFFECT
// =========================


const cards =
document.querySelectorAll(".memory-card");



cards.forEach((card,index)=>{


card.style.animationDelay =
`${index * 0.8}s`;



});