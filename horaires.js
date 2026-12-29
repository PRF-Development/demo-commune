// Affiche si la mairie est ouverte, à l'heure de Paris. Jours : 0 = dimanche. Heures en minutes.
// Les jours fériés ne sont pas pris en compte dans cette démonstration.
(function () {
    const box = document.getElementById("etat");
    if (!box) return;
    const am = [540, 720], pm = [840, 1080];
    const week = [[], [am], [am, pm], [am], [pm], [am], []];
    const names = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Paris" }));
    const day = now.getDay(), minutes = now.getHours() * 60 + now.getMinutes();
    const current = week[day].find(([from, to]) => minutes >= from && minutes < to);
    if (current) {
        box.textContent = "Mairie ouverte jusqu'à " + current[1] / 60 + " h";
        box.classList.add("open");
    } else {
        for (let i = 0; i < 8; i++) {
            const next = week[(day + i) % 7].find(([from]) => i > 0 || from > minutes);
            if (!next) continue;
            const when = i === 0 ? "aujourd'hui" : i === 1 ? "demain" : names[(day + i) % 7];
            box.textContent = "Mairie fermée, ouvre " + when + " à " + next[0] / 60 + " h";
            break;
        }
    }
    box.hidden = false;
})();
