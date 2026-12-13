const huidigJaar = new Date().getFullYear();

for (const plek of document.querySelectorAll("[jaar]")) {
    plek.textContent = huidigJaar;
}