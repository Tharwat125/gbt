// =========================
// Tharwat GPT - Script
// =========================

function generateIdea() {

    const brand = document.getElementById("brand").value;
    const type = document.getElementById("type").value;

    if (!ideas[brand] || !ideas[brand][type]) {

        document.getElementById("headline").innerText = "لا توجد بيانات";
        document.getElementById("idea").innerText = "أضف أفكار داخل ملف ideas.js";
        document.getElementById("colors").innerText = "---";
        document.getElementById("layout").innerText = "---";
        document.getElementById("prompt").innerText = "---";

        return;
    }

    const selectedIdeas = ideas[brand][type];

    const randomIdea =
        selectedIdeas[Math.floor(Math.random() * selectedIdeas.length)];

    document.getElementById("headline").innerText =
        randomIdea.headline;

    document.getElementById("idea").innerText =
        randomIdea.idea;

    document.getElementById("colors").innerText =
        randomIdea.colors;

    document.getElementById("layout").innerText =
        randomIdea.layout;

    document.getElementById("prompt").innerText =
        randomIdea.prompt;
}