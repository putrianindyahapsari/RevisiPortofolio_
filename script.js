// ======================================
// SMOOTH SCROLL CENTER
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            // HOME KEMBALI KE ATAS
            if(target.id === "home"){

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            } else {

                // SECTION LAIN KE TENGAH
                const targetPosition =
                target.offsetTop -
                (window.innerHeight / 2) +
                (target.offsetHeight / 2);

                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });

            }

        }

    });

});

// ======================================
// NAVBAR EFFECT
// ======================================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add(
            "bg-black/60",
            "shadow-2xl",
            "shadow-purple-500/20",
            "backdrop-blur-2xl"
        );

    } else {

        navbar.classList.remove(
            "bg-black/60",
            "shadow-2xl",
            "shadow-purple-500/20",
            "backdrop-blur-2xl"
        );

    }

});


// ======================================
// TYPING EFFECT
// ======================================

const texts = [
    "Frontend Developer",
    "UI Designer",
    "Creative Coder",
    "Web Creator"
];

const textElement = document.querySelector(".text-purple-300");

let textIndex = 0;
let charIndex = 0;

function typeEffect(){

    if(charIndex < texts[textIndex].length){

        textElement.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        textElement.textContent = texts[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        textIndex++;

        if(textIndex >= texts.length){
            textIndex = 0;
        }

        setTimeout(typeEffect, 500);

    }

}

if(textElement){

    textElement.textContent = "";
    typeEffect();

}


// ======================================
// UNIVERSAL SCROLL ANIMATION
// ======================================

const animatedElements = document.querySelectorAll(`
section,
.glass-card,
.about-image,
.about-text,
.about-card,
.skill-icon
`);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show-animation");

        } else {

            // replay animation
            entry.target.classList.remove("show-animation");

        }

    });

},{
    threshold: 0.15
});

animatedElements.forEach((el) => {
    observer.observe(el);
});


// ======================================
// HERO IMAGE PARALLAX
// ======================================

const heroImage = document.querySelector(".hero-image");

if(heroImage){

    window.addEventListener("mousemove", (e) => {

        let x =
        (window.innerWidth / 2 - e.pageX) / 35;

        let y =
        (window.innerHeight / 2 - e.pageY) / 35;

        heroImage.style.transform = `
            perspective(1000px)
            rotateY(${x}deg)
            rotateX(${-y}deg)
            scale(1.04)
        `;

    });

}


// ======================================
// FLOATING SKILL ICONS
// ======================================

const skillIcons = document.querySelectorAll(".skill-icon");

skillIcons.forEach((icon, index) => {

    icon.style.animation = `
        floating 3s ease-in-out infinite
    `;

    icon.style.animationDelay = `${index * 0.3}s`;

});


// ======================================
// ICON 3D MOUSE EFFECT
// ======================================

skillIcons.forEach((icon) => {

    icon.addEventListener("mousemove", (e) => {

        const rect = icon.getBoundingClientRect();

        const x =
        e.clientX - rect.left - rect.width / 2;

        const y =
        e.clientY - rect.top - rect.height / 2;

        icon.style.transform = `
            perspective(1000px)
            rotateY(${x / 8}deg)
            rotateX(${-y / 8}deg)
            translateY(-10px)
            scale(1.08)
        `;

    });

    icon.addEventListener("mouseleave", () => {

        icon.style.transform = `
            perspective(1000px)
            rotateY(0deg)
            rotateX(0deg)
            translateY(0px)
            scale(1)
        `;

    });

});


// ======================================
// SKILLS PROGRESS ANIMATION
// ======================================

const progressBars =
document.querySelectorAll(".skill-progress");

const progressObserver =
new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        const bar = entry.target;

        if(entry.isIntersecting){

            const width =
            bar.getAttribute("data-width");

            bar.style.width = "0";

            setTimeout(() => {

                bar.style.width = width;

            }, 200);

        }

    });

},{
    threshold: 0.5
});

progressBars.forEach((bar) => {

    progressObserver.observe(bar);

});


// ======================================
// RIPPLE EFFECT
// ======================================

const buttons = document.querySelectorAll(`
button,
.btn-gradient,
a
`);

buttons.forEach((btn) => {

    btn.addEventListener("click", function(e){

        const ripple =
        document.createElement("span");

        ripple.classList.add("ripple");

        ripple.style.left = `${e.offsetX}px`;
        ripple.style.top = `${e.offsetY}px`;

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 700);

    });

});