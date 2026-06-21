/* =========================
   AOS INITIALIZATION
========================= */

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

/* =========================
   PAGE FADE IN
========================= */

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
        "rgba(15,23,42,0.95)";

        navbar.style.boxShadow =
        "0 4px 20px rgba(0,229,255,.2)";

    }

    else {

        navbar.style.background =
        "rgba(255,255,255,.05)";

        navbar.style.boxShadow =
        "none";
    }

});

/* =========================
   BACK TO TOP BUTTON
========================= */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display =
        "block";

    }

    else {

        topBtn.style.display =
        "none";

    }

});

if(topBtn){

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll('a[href^="#"]')

.forEach(anchor => {

    anchor.addEventListener(
    "click",

    function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/* =========================
   FAQ ACCORDION
========================= */

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const answer =
    item.querySelector("p");

    if(answer){

        answer.style.display =
        "none";

    }

    item.addEventListener("click", () => {

        faqItems.forEach(other => {

            if(other !== item){

                const otherAnswer =
                other.querySelector("p");

                if(otherAnswer){

                    otherAnswer.style.display =
                    "none";

                }

            }

        });

        if(answer){

            answer.style.display =
            answer.style.display ===
            "block"
            ? "none"
            : "block";

        }

    });

});

/* =========================
   BUTTON HOVER EFFECT
========================= */

const buttons =
document.querySelectorAll(
".btn-primary, .btn-secondary, .btn-nav"
);

buttons.forEach(btn => {

    btn.addEventListener(
    "mouseenter",

    () => {

        btn.style.transform =
        "translateY(-5px) scale(1.05)";

    });

    btn.addEventListener(
    "mouseleave",

    () => {

        btn.style.transform =
        "translateY(0px) scale(1)";

    });

});

/* =========================
   ROUTE CARD EFFECT
========================= */

const routeCards =
document.querySelectorAll(
".route-card"
);

routeCards.forEach(card => {

    card.addEventListener(
    "mouseenter",

    () => {

        card.style.transform =
        "translateY(-10px) scale(1.03)";

    });

    card.addEventListener(
    "mouseleave",

    () => {

        card.style.transform =
        "translateY(0px) scale(1)";

    });

});

/* =========================
   BENEFIT CARD GLOW
========================= */

const benefitCards =
document.querySelectorAll(
".benefit-card"
);

benefitCards.forEach(card => {

    card.addEventListener(
    "mouseenter",

    () => {

        card.style.boxShadow =
        "0 0 25px #00e5ff";

    });

    card.addEventListener(
    "mouseleave",

    () => {

        card.style.boxShadow =
        "none";

    });

});

/* =========================
   SEARCH BUTTON
========================= */

const searchBtn =
document.querySelector(
".search-btn"
);

if(searchBtn){

    searchBtn.addEventListener(
    "click",

    () => {

        searchBtn.innerHTML =
        "Searching...";

        setTimeout(() => {

            alert(
            "Available rides found!"
            );

            searchBtn.innerHTML =
            "Search Available Rides";

        },1500);

    });

}

/* =========================
   JOIN RIDE BUTTON
========================= */

const joinButtons =
document.querySelectorAll(
".btn-primary"
);

joinButtons.forEach(btn => {

    if(
    btn.textContent
    .includes("Join Ride")
    ){

        btn.addEventListener(
        "click",

        () => {

            alert(
            "Ride request sent successfully!"
            );

        });

    }

});

/* =========================
   CONTACT FORM
========================= */

const forms =
document.querySelectorAll("form");

forms.forEach(form => {

    form.addEventListener(
    "submit",

    (e) => {

        e.preventDefault();

        alert(
        "Message submitted successfully!"
        );

        form.reset();

    });

});

/* =========================
   HERO TEXT ANIMATION
========================= */

const heroTitle =
document.querySelector(
".hero h1"
);

if(heroTitle){

    heroTitle.style.opacity = "0";

    setTimeout(() => {

        heroTitle.style.transition =
        "1.5s";

        heroTitle.style.opacity =
        "1";

    },300);

}

/* =========================
   DRIVER CARD CLICK
========================= */

const driverCards =
document.querySelectorAll(
".route-card"
);

driverCards.forEach(card => {

    card.addEventListener(
    "click",

    () => {

        card.style.border =
        "1px solid #00e5ff";

    });

});

/* =========================
   FLOATING EFFECT
========================= */

const cards =
document.querySelectorAll(
".step,.benefit-card,.route-card"
);

cards.forEach(card => {

    card.addEventListener(
    "mousemove",

    (e) => {

        const x =
        e.offsetX;

        const y =
        e.offsetY;

        card.style.transform =
        `rotateX(${y/30}deg)
         rotateY(${x/30}deg)`;

    });

    card.addEventListener(
    "mouseleave",

    () => {

        card.style.transform =
        "rotateX(0) rotateY(0)";

    });

});