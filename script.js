function actualiserHeure() {
  document.getElementById("horloge").textContent =
    new Date().toLocaleTimeString("fr-FR");
}

actualiserHeure();
setInterval(actualiserHeure, 1000);
