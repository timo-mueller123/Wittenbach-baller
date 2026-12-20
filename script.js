// Wechselt zwischen den Seiten, wenn ein Button im Menüband geklickt wird.
const seiten = document.querySelectorAll(".seite");
const aufklapp = document.querySelector(".aufklapp");
const aufklappKnopf = document.querySelector(".aufklapp-knopf");

function zeigeSeite(id) {
  seiten.forEach((seite) => seite.classList.toggle("aktiv", seite.id === id));

  // Auf einem Steckbrief bleibt der Knopf "Spieler" hervorgehoben.
  const istSteckbrief = document.getElementById(id)?.classList.contains("profil-seite");
  const menueId = istSteckbrief ? "spieler" : id;

  // Den passenden Button im Menüband hervorheben.
  document.querySelectorAll(".menue-button").forEach((button) => {
    const gruppe = (button.dataset.gruppe || button.dataset.seite || "").split(" ");
    button.classList.toggle("aktiv", gruppe.includes(menueId));
  });
  document.querySelectorAll(".aufklapp-eintrag").forEach((eintrag) => {
    eintrag.classList.toggle("aktiv", eintrag.dataset.seite === menueId);
  });

  history.replaceState(null, "", "#" + id);
  window.scrollTo({ top: 0, behavior: "smooth" });
  schliesseMenue();
}

document.querySelectorAll("[data-seite]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    zeigeSeite(button.dataset.seite);
  });
});

// "Über uns" auf- und zuklappen.
function schliesseMenue() {
  aufklapp.classList.remove("offen");
  aufklappKnopf.setAttribute("aria-expanded", "false");
}

aufklappKnopf.addEventListener("click", (event) => {
  event.stopPropagation();
  const offen = aufklapp.classList.toggle("offen");
  aufklappKnopf.setAttribute("aria-expanded", String(offen));
});

// Klick daneben oder Escape klappt das Menü wieder zu.
document.addEventListener("click", (event) => {
  if (!aufklapp.contains(event.target)) schliesseMenue();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") schliesseMenue();
});

// Beim Laden die Seite aus der Adresse (#start / #ueber-uns / #spieler) öffnen.
const startSeite = location.hash.slice(1);
if (startSeite && document.getElementById(startSeite)?.classList.contains("seite")) {
  zeigeSeite(startSeite);
}

document.getElementById("jahr").textContent = new Date().getFullYear();
