// COUNTDOWN ELEMENTS

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");


// LAUNCH DATE
// 7 DAYS FROM NOW

const launchDate = new Date();

launchDate.setDate(
  launchDate.getDate() + 2
);


// COUNTDOWN FUNCTION

function updateCountdown(){

  const now = new Date();

  const distance = launchDate - now;


  // DAYS

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );


  // HOURS

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) /
    (1000 * 60 * 60)
  );


  // MINUTES

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) /
    (1000 * 60)
  );


  // SECONDS

  const seconds = Math.floor(
    (distance % (1000 * 60)) /
    1000
  );


  // INSERT INTO HTML

  daysEl.textContent =
    String(days).padStart(2, "0");

  hoursEl.textContent =
    String(hours).padStart(2, "0");

  minutesEl.textContent =
    String(minutes).padStart(2, "0");

  secondsEl.textContent =
    String(seconds).padStart(2, "0");
}


// RUN

updateCountdown();

setInterval(updateCountdown, 1000);




// MUSIC BUTTON

const musicBtn = document.getElementById("musicBtn");

const audio = new Audio("music.mp3");

audio.loop = true;

let playing = false;


// MUSIC CLICK

musicBtn.addEventListener("click", () => {

  if(!playing){

    audio.play();

    musicBtn.innerHTML = "Ⅱ";

    musicBtn.style.transform =
      "scale(1.06) rotate(8deg)";

    playing = true;

  } else {

    audio.pause();

    musicBtn.innerHTML = "♫";

    musicBtn.style.transform =
      "scale(1) rotate(0deg)";

    playing = false;
  }

});




// SOFT PARALLAX EFFECT

document.addEventListener("mousemove", (e) => {

  const hero = document.querySelector(".hero");

  const x =
    (window.innerWidth / 2 - e.pageX) / 90;

  const y =
    (window.innerHeight / 2 - e.pageY) / 90;

  hero.style.backgroundPosition =
    `${50 + x}% ${50 + y}%`;

});