const main = document.getElementById("main");
const menu = document.getElementById("menu");
const runBtn = document.getElementById("runBtn");

const blowSection = document.getElementById("blow");
const blowBtn = document.getElementById("blowBtn");
const blowImg = blowSection.querySelector("img");
const blowTitle = blowSection.querySelector("h1");
const footer = document.querySelector("footer");

runBtn.onclick = () => {
    menu.style.display = "none";
    main.style.display = "flex";
    footer.style.display = "block";
};

blowBtn.onclick = () => {
    blowImg.src = "img/candle2.jpg";
    blowTitle.textContent = "✨ Świeczki zdmuchnięte! Niech marzenia się spełnią ✨";

    blowBtn.disabled = true;
    blowBtn.style.opacity = "0.6";
    blowBtn.textContent = "Zdmuchnięte 🎉";
};
