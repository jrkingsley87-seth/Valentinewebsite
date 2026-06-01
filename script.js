const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const continueBtn = document.getElementById("continueBtn");

let scale = 1;

const noMessages = [
    "NO 😒",
    "Are you sure? 🥺",
    "Think again 😭",
    "Joylette what? 💔",
    "Don't do this 😢",
    "Last chance, 😭 am kingsley your hubby😒"
];

let currentMessage = 0;

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 80);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    if(currentMessage < noMessages.length - 1){
        currentMessage++;
        noBtn.textContent = noMessages[currentMessage];
    }

    if(scale > 0.3){
        scale -= 0.1;
        noBtn.style.transform = `scale(${scale})`;
    }
});

yesBtn.addEventListener("click", () => {
    page1.classList.add("hidden");
    page2.classList.remove("hidden");
});

continueBtn.addEventListener("click", () => {
    page2.classList.add("hidden");
    page3.classList.remove("hidden");
});