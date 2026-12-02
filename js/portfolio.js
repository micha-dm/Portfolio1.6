const melding = document.querySelector("#melding");
const lijst = document.querySelector("#projecten");
const sjabloon = document.querySelector("#sjabloon-project");

fetch("json/projecten.json")
    .then(function (response) {
        if (!response.ok) {
            throw new Error("HTTP-fout " + response.status);
        }
        return response.json();
    })
    .then(function (data) {
        const projecten = data.projecten;

        if (projecten.length === 0) {
            melding.textContent = "Er staan nog geen projecten online.";
            return;
        }

        for (const project of projecten) {
            const kaartje = sjabloon.content.cloneNode(true);

            const afbeelding = kaartje.querySelector('[data-veld="afbeelding"]');
            afbeelding.src = project.afbeelding;
            afbeelding.alt = project.alt;

            kaartje.querySelector('[data-veld="titel"]').textContent = project.titel;
            kaartje.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
            kaartje.querySelector('[data-veld="link"]').href = project.link;

            lijst.append(kaartje);
        }

        melding.textContent = "";
    })
    .catch(function (fout) {
        melding.textContent = "De projecten konden niet geladen worden. Probeer het later opnieuw.";
        console.error(fout);
    });