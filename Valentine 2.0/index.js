const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const emojiRow = document.getElementById("emojiRow");
const gallery = document.getElementById("gallery");
const buttons = document.getElementById("buttons");
const mainImage = document.getElementById("mainImage");

let yesScale = 1;
let noOffset = 0;
let textIndex = 0;

const noTexts = [
    "Are you sure? 🤨",
    "Think again! 🧐",
    "Pshhh, wrong button! ❌",
    "You're joking, right? 😂",
    "Changed your mind? 😇",
    "Just click YES already! ❤️"
];


noBtn.addEventListener("click", () => {
    
    yesScale += 0.4;
    yesBtn.style.transform = `scale(${yesScale})`;

    
    noOffset += 60;
    noBtn.style.transform = `translateX(${noOffset}px)`;

   
    noBtn.innerText = noTexts[textIndex];
    textIndex = (textIndex + 1) % noTexts.length;
});


yesBtn.addEventListener("click", () => {
    message.style.display = "none";
    buttons.style.display = "none";
    mainImage.style.display = "none";

    emojiRow.style.display = "flex";
    gallery.style.display = "grid";
});