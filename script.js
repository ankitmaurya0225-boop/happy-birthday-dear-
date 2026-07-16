// ==========================
// LOADING SCREEN
// ==========================

const loadingScreen = document.getElementById("loading-screen");

window.addEventListener("load", () => {

    setTimeout(() => {

        loadingScreen.style.opacity = "0";
        loadingScreen.style.transition = "1s";

        setTimeout(() => {
            loadingScreen.style.display = "none";
        }, 1000);

    }, 3000);

});


// ==========================
// FLOATING HEARTS
// ==========================

const hearts = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.bottom = "-50px";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    heart.style.animation = `heartFloat ${5 + Math.random() * 5}s linear`;

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 500);


// ==========================
// START BUTTON
// ==========================

const startBtn = document.getElementById("start-btn");
const welcome = document.getElementById("welcome-screen");
const question = document.getElementById("question-screen");

startBtn.addEventListener("click", () => {

    welcome.classList.add("fade-out");

    setTimeout(() => {

        welcome.style.display = "none";

        question.classList.remove("hidden");
        question.classList.add("fade-in");

    },600);

});
// ==========================
// RUNAWAY NO BUTTON
// ==========================

const noBtn = document.getElementById("no-btn");

noBtn.addEventListener("mouseover", moveButton);

noBtn.addEventListener("touchstart", moveButton);

function moveButton(){

    const x = Math.random() * 300 - 150;

    const y = Math.random() * 250 - 125;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

}
// ==========================
// YES BUTTON
// ==========================

const yesBtn = document.getElementById("yes-btn");
const giftRoom = document.getElementById("gift-room");

yesBtn.addEventListener("click", () => {

    question.style.display = "none";

    giftRoom.classList.remove("hidden");

});
// ==========================
// PROGRESS SYSTEM
// ==========================

let cakeDone = false;
let teddyDone = false;
let letterDone = false;
// ==========================
// CAKE SCREEN
// ==========================

const gift1 = document.getElementById("gift1");
const cakeScreen = document.getElementById("cake-screen");
const backGifts = document.getElementById("back-gifts");
const cake = document.getElementById("birthday-cake");

// Open Cake Screen

gift1.addEventListener("click",()=>{

    gift1.classList.add("opening");

    setTimeout(()=>{

        giftRoom.style.display="none";

        cakeScreen.classList.remove("hidden");

        gift1.classList.remove("opening");

    },600);

});

// Back Button

backGifts.addEventListener("click",()=>{

    cakeScreen.classList.add("hidden");

    giftRoom.style.display="flex";

});

// Cake Animation

const cakeText = document.getElementById("cake-text");

cake.addEventListener("click",()=>{

    cake.classList.add("cut");

    cakeText.innerHTML="🎉 Happy Birthday! Make a Wish! ❤️";
    cakeDone = true;
checkProgress();

    setTimeout(()=>{

        cake.classList.remove("cut");

    },700);

});
// ==========================
// TEDDY SCREEN
// ==========================

const gift2 = document.getElementById("gift2");

const teddyScreen = document.getElementById("teddy-screen");

const teddy = document.getElementById("birthday-teddy");

const teddyText = document.getElementById("teddy-text");

const back2 = document.getElementById("back-gifts-2");

// Open Teddy

gift2.addEventListener("click",()=>{

    gift2.classList.add("opening");

    setTimeout(()=>{

        giftRoom.style.display="none";

        teddyScreen.classList.remove("hidden");

        gift2.classList.remove("opening");

    },600);

});
// Back

back2.addEventListener("click",()=>{

    teddyScreen.classList.add("hidden");

    giftRoom.style.display="flex";

});

// Teddy Click

teddy.addEventListener("click",()=>{

    teddy.style.transform="scale(1.2) rotate(-10deg)";

    teddyText.innerHTML="🤗 Sending you the biggest birthday hug! ❤️";
    teddyDone = true;
checkProgress();

    setTimeout(()=>{

        teddy.style.transform="scale(1)";

    },500);

});
// ==========================
// LETTER SCREEN
// ==========================

const gift3 = document.getElementById("gift3");

const letterScreen = document.getElementById("letter-screen");

const envelope = document.getElementById("envelope");

const letterPaper = document.getElementById("letter-paper");

const letterMessage = document.getElementById("letter-message");

const back3 = document.getElementById("back-gifts-3");

// Open Letter Screen

gift3.addEventListener("click",()=>{

    gift3.classList.add("opening");

    setTimeout(()=>{

        giftRoom.style.display="none";

        letterScreen.classList.remove("hidden");

        gift3.classList.remove("opening");

    },600);

});

// Open Envelope

envelope.addEventListener("click",()=>{

    envelope.style.display="none";

    letterPaper.classList.remove("hidden");

    typeLetter();

});

// Back

back3.addEventListener("click",()=>{

    letterScreen.classList.add("hidden");

    giftRoom.style.display="flex";

    envelope.style.display="block";

    letterPaper.classList.add("hidden");

    letterMessage.innerHTML="";

});


// Typing Effect

const text =
`Happy Birthday ❤️

I hope this day brings lots of happiness,
beautiful memories,
and endless smiles.

Thank you for being such a wonderful person.

May all your dreams come true.

Enjoy your special day! 🎂🎉❤️`;

let index = 0;

function typeLetter(){

    index = 0;

    letterMessage.innerHTML="";

    typing();

}

function typing(){

    if(index < text.length){

        letterMessage.innerHTML += text.charAt(index);

        index++;

        setTimeout(typing,35);

    }else{

        letterDone = true;

        checkProgress();

    }

}
// ==========================
// GALLERY
// ==========================

const galleryScreen = document.getElementById("gallery-screen");
const galleryNext = document.getElementById("gallery-next");

// Letter se Gallery

back3.insertAdjacentHTML("beforebegin","");

const oldBack3 = back3.onclick;

back3.addEventListener("click",()=>{

    // Back button ka behaviour waise hi rahega

});

function checkProgress(){

    if(cakeDone && teddyDone && letterDone){

        setTimeout(()=>{

            alert("🎉 All gifts opened!\nMemory Gallery Unlocked ❤️");

            giftRoom.style.display="none";

            cakeScreen.classList.add("hidden");
            teddyScreen.classList.add("hidden");
            letterScreen.classList.add("hidden");

            galleryScreen.classList.remove("hidden");

        },500);

    }

}
// ==========================
// IMAGE VIEWER
// ==========================

const photos = document.querySelectorAll(".photo");
const viewer = document.getElementById("image-viewer");
const fullImage = document.getElementById("full-image");
const closeImage = document.getElementById("close-image");

photos.forEach(photo => {

    photo.addEventListener("click",()=>{

        fullImage.src = photo.src;

        viewer.classList.remove("hidden");

    });

});

closeImage.addEventListener("click",()=>{

    viewer.classList.add("hidden");

});
// ==========================
// BACKGROUND MUSIC
// ==========================

const music = document.getElementById("bg-music");
console.log(music);
const musicBtn = document.getElementById("music-btn");

let musicPlaying = false;

// Music start after first user interaction
document.addEventListener("click", () => {

    if(!musicPlaying){

        music.play().catch(() => {});

        musicPlaying = true;

        musicBtn.innerHTML = "🔊";

    }

}, { once:true });

// Toggle Music

musicBtn.addEventListener("click", () => {

    if(music.paused){

        music.play();

        musicBtn.innerHTML = "🔊";

    }else{

        music.pause();

        musicBtn.innerHTML = "🔇";

    }

});
// ==========================
// FINAL SCREEN
// ==========================

const finalScreen = document.getElementById("final-screen");
const restartBtn = document.getElementById("restart-btn");

// Gallery button

galleryNext.addEventListener("click",()=>{

    galleryScreen.classList.add("hidden");

    finalScreen.classList.remove("hidden");
    launchConfetti();

});

// Restart

restartBtn.addEventListener("click",()=>{

    location.reload();

});
// ==========================
// CONFETTI
// ==========================

const confettiContainer = document.getElementById("confetti-container");

function launchConfetti(){

    const colors = [
        "#ff4d88",
        "#ffd93d",
        "#6bcBef",
        "#b983ff",
        "#6ee7b7",
        "#ff914d"
    ];

    for(let i=0;i<120;i++){

        const piece=document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left=Math.random()*100+"%";

        piece.style.background=colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDuration=(3+Math.random()*3)+"s";

        piece.style.animationDelay=(Math.random()*2)+"s";

        confettiContainer.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },6000);

    }

}