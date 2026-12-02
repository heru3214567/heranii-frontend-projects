// =============================
// LOADING SCREEN
// =============================

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.style.display = "none";
        }, 3000);
    }
});




// =============================
// TYPING EFFECT
// =============================

const words = [

    "Explore Africa 🌍",
    "Travel Around The World ✈",
    "Experience Premium Comfort 💺",
    "Discover New Destinations 🌎"

];


let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");


function typeEffect(){

     if (typing) {
        typeEffect();
     }
    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }

    else{

        setTimeout(eraseEffect,1500);

    }


}



function eraseEffect(){


    if(charIndex > 0){

        typing.textContent =
        words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,50);

    }

    else{

        wordIndex++;

        if(wordIndex >= words.length){

            wordIndex = 0;

        }

        setTimeout(typeEffect,500);

    }

}


typeEffect();







// =============================
// FLIGHT SEARCH FORM
// =============================


const flightForm = document.getElementById("flightForm");

if (flightForm) {
    flightForm.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "flights.html";
    });
}




// =============================
// NAVBAR EFFECT ON SCROLL
// =============================


const navbar =
document.querySelector(".navbar");

if (navbar) {

window.addEventListener("scroll",()=>{


    if(window.scrollY > 100){

        navbar.style.background =
        "white";

        navbar.style.boxShadow =
        "0 5px 20px #0002";

    }


    else{


        navbar.style.background =
        "rgba(255,255,255,0.15)";


        navbar.style.boxShadow =
        "none";

    }


});
}







// =============================
// COUNTER ANIMATION
// =============================


const counters =
document.querySelectorAll(".counter");



counters.forEach(counter=>{


    counter.innerText="0";


    const updateCounter = ()=>{


        const target =
        +counter.getAttribute("data-target");


        const current =
        +counter.innerText;


        const increment =
        target / 100;



        if(current < target){


            counter.innerText =
            Math.ceil(current + increment);


            setTimeout(updateCounter,20);


        }

        else{


            counter.innerText = target;


        }


    };


    updateCounter();


});







// =============================
// CUSTOMER REVIEWS SLIDER
// =============================


const reviews=[


{
text:"Amazing service and very comfortable flights.",
name:"- Sarah"
},


{
text:"Ethiopian Airlines gave me the best travel experience.",
name:"- Michael"
},


{
text:"Professional staff and excellent hospitality.",
name:"- Hana"
},


{
text:"The best airline in Africa.",
name:"- Daniel"
}


];



let reviewIndex=0;



setInterval(()=>{


    reviewIndex++;


    if(reviewIndex >= reviews.length){

        reviewIndex=0;

    }



    document.getElementById("reviewText")
    .textContent =
    reviews[reviewIndex].text;



    document.getElementById("reviewName")
    .textContent =
    reviews[reviewIndex].name;



},3000);







// =============================
// BACK TO TOP BUTTON
// =============================


const topBtn =
document.getElementById("topBtn");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }


});



topBtn.addEventListener("click",()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});
// =============================
// SEAT SELECTION
// =============================


const seats =
document.querySelectorAll(".seat");


let selectedSeat = "";



seats.forEach(seat=>{


seat.addEventListener("click",()=>{


if(seat.classList.contains("booked")){

return;

}



seats.forEach(s=>{

s.classList.remove("selected");

});



seat.classList.add("selected");


selectedSeat = seat.innerText;



const text =
document.getElementById("selectedSeat");


if(text){

text.innerText =
"Selected Seat: " + selectedSeat;

}



});


});





const continueBtn =
document.getElementById("continueBtn");



if(continueBtn){


continueBtn.addEventListener("click",()=>{


if(selectedSeat===""){


alert("Please select a seat");

return;

}



localStorage.setItem(
"seat",
selectedSeat
);



window.location.href=
"payment.html";



});


}
// =============================
// SAVE PASSENGER DATA
// =============================


function savePassenger(){


let name =
document.querySelector(
'input[placeholder="Full Name"]'
).value;


let email =
document.querySelector(
'input[placeholder="Email"]'
).value;



if(name==="" || email===""){

alert("Please fill all information");

return;

}



localStorage.setItem(
"passengerName",
name
);


localStorage.setItem(
"email",
email
);



window.location.href =
"seat.html";


}
// =============================
// REGISTER SYSTEM
// =============================


const registerForm =
document.getElementById("registerForm");


if(registerForm){


registerForm.addEventListener("submit",(e)=>{


e.preventDefault();


localStorage.setItem(
"userName",
document.getElementById("regName").value
);


localStorage.setItem(
"userEmail",
document.getElementById("regEmail").value
);


localStorage.setItem(
"userPassword",
document.getElementById("regPassword").value
);



alert("Account created successfully!");



window.location.href="login.html";


});


}





// =============================
// LOGIN SYSTEM
// =============================


const loginForm =
document.getElementById("loginForm");



if(loginForm){


loginForm.addEventListener("submit",(e)=>{


e.preventDefault();



let email =
document.getElementById("loginEmail").value;


let password =
document.getElementById("loginPassword").value;



if(

email === localStorage.getItem("userEmail")

&&

password === localStorage.getItem("userPassword")

){


localStorage.setItem(
"loggedIn",
"true"
);



alert("Login successful!");

window.location.href="mybooking.html";


}

else{


alert("Wrong email or password");


}



});


}





// =============================
// SHOW BOOKING DATA
// =============================


const userName =
document.getElementById("userName");


const userSeat =
document.getElementById("userSeat");



if(userName){


userName.innerText =
localStorage.getItem("userName");


userSeat.innerText =
localStorage.getItem("seat");


}





// =============================
// LOGOUT
// =============================


function logout(){


localStorage.removeItem("loggedIn");


window.location.href="index.html";


}
// =============================
// PAYMENT SYSTEM
// =============================


const paymentForm =
document.getElementById("paymentForm");


if(paymentForm){


paymentForm.addEventListener("submit",(e)=>{


e.preventDefault();



localStorage.setItem(
"bookingStatus",
"Confirmed"
);



alert(
"Payment Successful! Your ticket is ready."
);



window.location.href=
"confirmation.html";


});


}
// =============================
// DOWNLOAD TICKET
// =============================


function downloadTicket(){


let ticket = `

ETHIOPIAN AIRLINES

Passenger:
${localStorage.getItem("userName")}


Flight:
ET101


Route:
Addis Ababa → Dubai


Seat:
${localStorage.getItem("seat")}


Status:
Confirmed


Thank you for choosing Ethiopian Airlines ✈

`;



let file =
new Blob([ticket], 
{type:"text/plain"});



let link =
document.createElement("a");


link.href =
URL.createObjectURL(file);



link.download =
"Ethiopian_Ticket.txt";



link.click();



}
// =====================
// DARK MODE
// =====================


const darkBtn =
document.getElementById("darkBtn");


if(darkBtn){


darkBtn.addEventListener("click",()=>{


document.body.classList.toggle("dark");



if(document.body.classList.contains("dark")){


darkBtn.innerHTML="☀️";


}

else{


darkBtn.innerHTML="🌙";


}



});


}
// =====================
// MOBILE MENU
// =====================


const menuBtn =
document.getElementById("menuBtn");


const nav =
document.querySelector(".nav-links");



if(menuBtn){


menuBtn.onclick=()=>{


nav.classList.toggle("active");


};


}
// =====================
// SCROLL ANIMATION
// =====================


const hiddenElements =
document.querySelectorAll(".hidden");



const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


});



hiddenElements.forEach(el=>{

observer.observe(el);

});