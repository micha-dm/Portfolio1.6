const plek = [51.177863, 4.352996];

const kaart = L.map("kaart").setView(plek, 12);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(kaart);

const logoIcoon = L.icon({
    iconUrl: "assets/images/logo_Licht_transparant.png",
    iconSize: [70, 70],
    iconAnchor: [37, 70],
    popupAnchor: [0, -50]
});

const hoboken = L.polygon([
    [51.156197, 4.352467],
    [51.155552, 4.349318],
    [51.161798, 4.331905],
    [51.181826, 4.331998],
    [51.194846, 4.341059],
    [51.193540, 4.342466],
    [51.195696, 4.352596],
    [51.188942, 4.361900],
    [51.191946, 4.369430],
    [51.184433, 4.378330],
    [51.156200, 4.352380]

], {
    color: "#333333",
    fillColor: "#b1a5a5",
    fillOpacity: 0.3
}).addTo(kaart);

hoboken.bindPopup("Hoboken");

L.marker(plek, { icon: logoIcoon })
    .addTo(kaart)
    .bindPopup("Hoboken")
    .openPopup();