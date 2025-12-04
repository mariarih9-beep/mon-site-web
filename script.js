// Bouton COMMENCER → language.html
const startBtn = document.getElementById("btnStart");
if (startBtn) {
    startBtn.addEventListener("click", function () {
        window.location.href = "language.html";
    });
}

// BOUTONS NIVEAUX → ouvrir la bonne langue
if (window.location.pathname.includes("levels.html")) {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get("lang");

    document.querySelectorAll(".level-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            if (lang === "fr") window.location.href = "francais.html";
            if (lang === "en") window.location.href = "anglais.html";
            if (lang === "es") window.location.href = "espagnol.html";
            if (lang === "tr") window.location.href = "turc.html";
        });
    });
}
