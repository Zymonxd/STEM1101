// =========================
// STEM 1101 Website Script
// Part 1
// =========================

const CORRECT_ANSWER = "stem 1101";

const popupMessages = [
  "Section nyo walang bitaw.",
  "Duon ka sa far away.",
  "Kalaban 'to, wala wala.",
  "123... Kanya-kanya na."
];

// =========================
// STUDENTS
// =========================

const students = [
  { name: "Aishalhene Fortuito", position: "President" },
  { name: "Zymon Vincent C. Agulto", position: "Vice President" },
  { name: "Krisha Joy Madula", position: "Peace Officer" },
  { name: "Jaelyn Abal", position: "" },
  { name: "Shaine Ashlee Armada", position: "Secretary" },
  { name: "John Brixz Borton", position: "" },
  { name: "Ellron Brucal", position: "" },
  { name: "Charles Ivan Cabilao", position: "" },
  { name: "Henrene Louisse Ching", position: "" },
  { name: "Samantha Clariz Cunanan", position: "" },
  { name: "Arvin Dalogoc", position: "" },
  { name: "Jandie Dumrigue", position: "" },
  { name: "Katelyn Espinoza", position: "" },
  { name: "Erich Estrada", position: "" },
  { name: "Andrea Eileen Galias", position: "" },
  { name: "Charles William Geul", position: "" },
  { name: "Cedric Amiel Lumontod", position: "" },
  { name: "Kristal Joy Madula", position: "" },
  { name: "Jhazzerr Matthew Millan", position: "" },
  { name: "Mary Joyce Moraleja", position: "" },
  { name: "Daniela Rizzane Ontog", position: "" },
  { name: "Jerry Pagayunan", position: "" },
  { name: "Michelle Anne Rañola", position: "" },
  { name: "Euro Keix Reyes", position: "" },
  { name: "Khion Reyes", position: "" },
  { name: "Rich Angiela Reyes", position: "" },
  { name: "Precious San Antonio", position: "" },
  { name: "Robert Santia Jr.", position: "" },
  { name: "Jhenell Gavino Santos", position: "" },
  { name: "Zhanelle Usman", position: "" },
  { name: "Jhed F. Villanueva", position: "" },
  { name: "Ryle Watson", position: "" },
  { name: "Vhetiemay E. Zamora", position: "" }
];

let currentSlide = 1;

// =========================
// ELEMENTS
// =========================

const answerInput = document.getElementById("answer");
const wrongText = document.getElementById("wrong");
const login = document.getElementById("login");
const game = document.getElementById("game");
const popupContainer = document.getElementById("popupContainer");

const photo = document.getElementById("photo");
const number = document.getElementById("number");

// =========================
// LOGIN
// =========================

function checkAnswer() {
  
  const answer = answerInput.value.trim().toLowerCase();
  
  if (answer === CORRECT_ANSWER) {
    
    popupContainer.innerHTML = "";
    
    login.style.display = "none";
    game.style.display = "flex";
    
    loadSlide();
    
  } else {
    
    wrongText.textContent = "ACCESS DENIED";
    
    createPopup();
    
  }
  
}

answerInput.addEventListener("keydown", function(e) {
  
  if (e.key === "Enter") {
    
    checkAnswer();
    
  }
  
});

// =========================
// LOAD IMAGE
// =========================

function loadSlide() {
  
  photo.style.opacity = 0;
  
  setTimeout(function() {
    
    photo.src = currentSlide + ".png";
    
    let student = students[currentSlide - 1];
    
    if (student.position === "") {
      
      number.innerHTML =
        "<strong>" +
        student.name +
        "</strong>";
      
    } else {
      
      number.innerHTML =
        "<strong>" +
        student.name +
        "</strong><br><span style='font-size:14px;color:cyan;'>" +
        student.position +
        "</span>";
      
    }
    
    photo.style.opacity = 1;
    
  }, 200);
  
}
// =========================
// POPUP SYSTEM
// =========================

function createPopup() {

    const popup = document.createElement("div");

    popup.className = "popup";

    popup.style.left =
        Math.random() * (window.innerWidth - 280) + "px";

    popup.style.top =
        Math.random() * (window.innerHeight - 180) + "px";

    const message =
        popupMessages[
            Math.floor(Math.random() * popupMessages.length)
        ];

    popup.innerHTML = `
        <h3>${message}</h3>
        <button>Close</button>
    `;

    popupContainer.appendChild(popup);

    popup.querySelector("button").onclick = function () {

        popup.remove();

        if (document.querySelectorAll(".popup").length < 60) {

            const amount = Math.floor(Math.random() * 4) + 2;

            for (let i = 0; i < amount; i++) {

                setTimeout(function () {
                    createPopup();
                }, i * 100);

            }

        }

    };

}

// =========================
// NEXT BUTTON
// =========================

function nextSlide() {

    currentSlide++;

    if (currentSlide > students.length) {

        currentSlide = 1;

    }

    loadSlide();

}

// =========================
// PREVIOUS BUTTON
// =========================

function previousSlide() {

    currentSlide--;

    if (currentSlide < 1) {

        currentSlide = students.length;

    }

    loadSlide();

}

// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener("keydown", function (event) {

    if (game.style.display !== "flex") return;

    if (event.key === "ArrowRight") {

        nextSlide();

    }

    if (event.key === "ArrowLeft") {

        previousSlide();

    }

});

// =========================
// MOBILE SWIPE
// =========================

let touchStartX = 0;

document.addEventListener("touchstart", function (e) {

    touchStartX = e.touches[0].clientX;

});

document.addEventListener("touchend", function (e) {

    if (game.style.display !== "flex") return;

    let touchEndX = e.changedTouches[0].clientX;

    if (touchStartX - touchEndX > 60) {

        nextSlide();

    }

    if (touchEndX - touchStartX > 60) {

        previousSlide();

    }

});

// =========================
// PRELOAD IMAGES
// =========================

for (let i = 1; i <= students.length; i++) {

    const img = new Image();
    img.src = i + ".png";

}

// =========================
// START
// =========================

loadSlide();
