// Welcome Message
window.addEventListener("load", () => {
    alert("Welcome to Ethiopian Airlines Reservation System!");
});

// Get Form
const form = document.querySelector("form");

// When Search Button is Clicked
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const from = form.querySelector('input[placeholder="From"]').value;
    const to = form.querySelector('input[placeholder="To"]').value;

    const departure = form.querySelectorAll("input")[2].value;
    const returnDate = form.querySelectorAll("input")[3].value;

    const passenger = form.querySelectorAll("select")[0].value;
    const travelClass = form.querySelectorAll("select")[1].value;

    if (
        from === "" ||
        to === "" ||
        departure === "" ||
        returnDate === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    alert(
`Flight Search Successful!

From: ${from}
To: ${to}

Departure: ${departure}
Return: ${returnDate}

Passengers: ${passenger}
Class: ${travelClass}`
    );

});

// Smooth Scroll
document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e) {

        if(this.getAttribute("href") === "#"){

            e.preventDefault();

            window.scrollTo({
                top:0,
                behavior:"smooth"
            });

        }

    });

});

// Hover Effect for Cards
const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.background="#0b7d3e";
        card.style.color="white";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="white";
        card.style.color="black";

    });

});