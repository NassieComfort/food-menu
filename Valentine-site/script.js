const yesBtn =document.getElementById("yesBtn");
const noBtn =document.getElementById("noBtn");
const response= document.getElementById("response");

yesBtn.addEventListener("click", function() {
    response.innerText = "Yayyyyy 💞 I knew it! You're stuck with me forever ❤️";
});

noBtn.addEventListener("click", function() {
    response.innerText = "Oh no! Don't worry, I won't let you go that easily😏 "
    const randomX = Math.floor(Math.random() * 350);
    const randomY = Math.floor(Math.random() *350);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});