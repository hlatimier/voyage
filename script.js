
/* =====================================
   VOYAGE EXPLORER
   BASE DES DESTINATIONS FRANCAISES
===================================== */

// Liste des villes proposées sur le site

const destinations = [

    // BRETAGNE
    {nom:"Brest",region:"Bretagne",description:"Découvrez le port, Océanopolis et le château de Brest.",photo:"https://picsum.photos/800/500?random=1"},
    {nom:"Rennes",region:"Bretagne",description:"Une ville historique connue pour ses maisons à colombages et sa vie culturelle.",photo:"https://picsum.photos/800/500?random=2"},
    {nom:"Quimper",region:"Bretagne",description:"Découvrez sa cathédrale, ses ruelles et son patrimoine breton.",photo:"https://picsum.photos/800/500?random=3"},
    {nom:"Lorient",region:"Bretagne",description:"Une ville portuaire célèbre pour son histoire maritime et son festival interceltique.",photo:"https://picsum.photos/800/500?random=4"},
    {nom:"Vannes",region:"Bretagne",description:"Une magnifique ville médiévale située dans le golfe du Morbihan.",photo:"https://picsum.photos/800/500?random=5"},
    {nom:"Saint-Malo",region:"Bretagne",description:"Découvrez la cité corsaire et ses célèbres remparts.",photo:"https://picsum.photos/800/500?random=6"},

    // NORMANDIE
    {nom:"Caen",region:"Normandie",description:"Découvrez le château de Caen et les sites historiques de la ville.",photo:"https://picsum.photos/800/500?random=7"},
    {nom:"Rouen",region:"Normandie",description:"Une ville connue pour sa cathédrale et son centre historique.",photo:"https://picsum.photos/800/500?random=8"},
    {nom:"Le Havre",region:"Normandie",description:"Une ville portuaire à l'architecture moderne classée à l'UNESCO.",photo:"https://picsum.photos/800/500?random=9"},
    {nom:"Cherbourg",region:"Normandie",description:"Découvrez son port, la Cité de la Mer et le patrimoine maritime.",photo:"https://picsum.photos/800/500?random=10"},

    // PAYS DE LA LOIRE
    {nom:"Nantes",region:"Pays de la Loire",description:"Découvrez les Machines de l'île et le château des ducs de Bretagne.",photo:"https://picsum.photos/800/500?random=11"},
    {nom:"Angers",region:"Pays de la Loire",description:"Une ville historique connue pour son château et sa tapisserie de l'Apocalypse.",photo:"https://picsum.photos/800/500?random=12"},
    {nom:"Le Mans",region:"Pays de la Loire",description:"Découvrez la vieille ville et le célèbre circuit automobile.",photo:"https://picsum.photos/800/500?random=13"},
    {nom:"Saint-Nazaire",region:"Pays de la Loire",description:"Une ville maritime connue pour ses chantiers navals et son histoire.",photo:"https://picsum.photos/800/500?random=14"},

    // ÎLE-DE-FRANCE
    {nom:"Paris",region:"Île-de-France",description:"Découvrez la tour Eiffel, le Louvre et les monuments de la capitale.",photo:"https://picsum.photos/800/500?random=15"},
    {nom:"Versailles",region:"Île-de-France",description:"Visitez le célèbre château de Versailles et ses jardins.",photo:"https://picsum.photos/800/500?random=16"},
    {nom:"Boulogne-Billancourt",region:"Île-de-France",description:"Découvrez les musées et les espaces verts de cette ville proche de Paris.",photo:"https://picsum.photos/800/500?random=17"},

    // NOUVELLE-AQUITAINE
    {nom:"Bordeaux",region:"Nouvelle-Aquitaine",description:"Découvrez la place de la Bourse et les quais de la Garonne.",photo:"https://picsum.photos/800/500?random=18"},
    {nom:"Biarritz",region:"Nouvelle-Aquitaine",description:"Une station balnéaire réputée pour ses plages et son architecture.",photo:"https://picsum.photos/800/500?random=19"},
    {nom:"Bayonne",region:"Nouvelle-Aquitaine",description:"Découvrez son centre historique et ses traditions basques.",photo:"https://picsum.photos/800/500?random=20"},
    {nom:"La Rochelle",region:"Nouvelle-Aquitaine",description:"Une ville portuaire connue pour ses tours et son vieux port.",photo:"https://picsum.photos/800/500?random=21"},
    {nom:"Limoges",region:"Nouvelle-Aquitaine",description:"Découvrez la porcelaine, les musées et le patrimoine de la ville.",photo:"https://picsum.photos/800/500?random=22"},

    // OCCITANIE
    {nom:"Toulouse",region:"Occitanie",description:"Découvrez la place du Capitole et la ville rose.",photo:"https://picsum.photos/800/500?random=23"},
    {nom:"Montpellier",region:"Occitanie",description:"Une ville dynamique connue pour son centre historique et ses places.",photo:"https://picsum.photos/800/500?random=24"},
    {nom:"Nîmes",region:"Occitanie",description:"Découvrez les arènes romaines et la Maison Carrée.",photo:"https://picsum.photos/800/500?random=25"},
    {nom:"Perpignan",region:"Occitanie",description:"Une ville au patrimoine catalan située près de la Méditerranée.",photo:"https://picsum.photos/800/500?random=26"},
    {nom:"Carcassonne",region:"Occitanie",description:"Découvrez sa célèbre cité médiévale fortifiée.",photo:"https://picsum.photos/800/500?random=27"},

    // AUVERGNE-RHÔNE-ALPES
    {nom:"Lyon",region:"Auvergne-Rhône-Alpes",description:"Découvrez le Vieux Lyon, Fourvière et la gastronomie lyonnaise.",photo:"https://picsum.photos/800/500?random=28"},
    {nom:"Grenoble",region:"Auvergne-Rhône-Alpes",description:"Une ville entourée de montagnes et connue pour sa Bastille.",photo:"https://picsum.photos/800/500?random=29"},
    {nom:"Annecy",region:"Auvergne-Rhône-Alpes",description:"Découvrez son lac, ses canaux et sa vieille ville.",photo:"https://picsum.photos/800/500?random=30"},
    {nom:"Clermont-Ferrand",region:"Auvergne-Rhône-Alpes",description:"Une ville connue pour sa cathédrale en pierre volcanique.",photo:"https://picsum.photos/800/500?random=31"},

    // PROVENCE-ALPES-CÔTE D'AZUR
    {nom:"Marseille",region:"Provence-Alpes-Côte d'Azur",description:"Découvrez le Vieux-Port, Notre-Dame-de-la-Garde et les calanques.",photo:"https://picsum.photos/800/500?random=32"},
    {nom:"Nice",region:"Provence-Alpes-Côte d'Azur",description:"Découvrez la promenade des Anglais et le Vieux-Nice.",photo:"https://picsum.photos/800/500?random=33"},
    {nom:"Toulon",region:"Provence-Alpes-Côte d'Azur",description:"Une ville méditerranéenne connue pour son port et son mont Faron.",photo:"https://picsum.photos/800/500?random=34"},
    {nom:"Avignon",region:"Provence-Alpes-Côte d'Azur",description:"Découvrez le palais des Papes et le célèbre pont d'Avignon.",photo:"https://picsum.photos/800/500?random=35"},
    {nom:"Aix-en-Provence",region:"Provence-Alpes-Côte d'Azur",description:"Une ville provençale connue pour ses fontaines et ses marchés.",photo:"https://picsum.photos/800/500?random=36"},

    // GRAND EST
    {nom:"Strasbourg",region:"Grand Est",description:"Découvrez la cathédrale et le quartier de la Petite France.",photo:"https://picsum.photos/800/500?random=37"},
    {nom:"Reims",region:"Grand Est",description:"Découvrez sa cathédrale et son patrimoine historique.",photo:"https://picsum.photos/800/500?random=38"},
    {nom:"Metz",region:"Grand Est",description:"Une ville connue pour sa cathédrale et le Centre Pompidou-Metz.",photo:"https://picsum.photos/800/500?random=39"},
    {nom:"Nancy",region:"Grand Est",description:"Découvrez la célèbre place Stanislas.",photo:"https://picsum.photos/800/500?random=40"},
    {nom:"Mulhouse",region:"Grand Est",description:"Une ville connue pour ses musées techniques et industriels.",photo:"https://picsum.photos/800/500?random=41"},

    // BOURGOGNE-FRANCHE-COMTÉ
    {nom:"Dijon",region:"Bourgogne-Franche-Comté",description:"Découvrez le palais des ducs de Bourgogne et le centre historique.",photo:"https://picsum.photos/800/500?random=42"},
    {nom:"Besançon",region:"Bourgogne-Franche-Comté",description:"Découvrez sa citadelle et son patrimoine historique.",photo:"https://picsum.photos/800/500?random=43"},

    // CENTRE-VAL DE LOIRE
    {nom:"Tours",region:"Centre-Val de Loire",description:"Découvrez son vieux centre et les châteaux de la Loire à proximité.",photo:"https://picsum.photos/800/500?random=44"},
    {nom:"Orléans",region:"Centre-Val de Loire",description:"Une ville marquée par l'histoire de Jeanne d'Arc.",photo:"https://picsum.photos/800/500?random=45"},
    {nom:"Bourges",region:"Centre-Val de Loire",description:"Découvrez sa cathédrale et ses rues médiévales.",photo:"https://picsum.photos/800/500?random=46"},

    // HAUTS-DE-FRANCE
    {nom:"Lille",region:"Hauts-de-France",description:"Découvrez la Grand'Place et le Vieux-Lille.",photo:"https://picsum.photos/800/500?random=47"},
    {nom:"Amiens",region:"Hauts-de-France",description:"Découvrez sa cathédrale et les hortillonnages.",photo:"https://picsum.photos/800/500?random=48"},
    {nom:"Dunkerque",region:"Hauts-de-France",description:"Une ville portuaire connue pour ses plages et son carnaval.",photo:"https://picsum.photos/800/500?random=49"},

    // AUTRE GRANDE VILLE
    {nom:"Saint-Étienne",region:"Auvergne-Rhône-Alpes",description:"Découvrez son patrimoine industriel, ses musées et son design.",photo:"https://picsum.photos/800/500?random=50"}

];


/* =====================================
   FONCTION DE RECHERCHE
===================================== */

function rechercherDestination(event) {

    event.preventDefault();

    const champ = document.getElementById("destinationSearch");

    const destination = champ.value.trim();

    if (destination === "") {
        return;
    }

    // Redirection vers les résultats

    window.location.href =
        "resultats.html?destination=" +
        encodeURIComponent(destination);
}


/* =====================================
   AFFICHAGE DES RÉSULTATS
===================================== */

function afficherResultats() {

    const params = new URLSearchParams(window.location.search);

    const recherche = (params.get("destination") || "")
        .trim()
        .toLocaleLowerCase("fr");

    const zone = document.getElementById("resultats");

    const titre = document.getElementById("titreResultats");

    if (!zone || !titre) {
        return;
    }

    titre.textContent = recherche
        ? "Résultats pour : " + params.get("destination")
        : "Nos destinations françaises";

    // Recherche sans tenir compte des majuscules et accents

    const normaliser = texte =>
        texte.normalize("NFD")
             .replace(/[\u0300-\u036f]/g, "")
             .toLocaleLowerCase("fr");

    const resultats = destinations.filter(ville =>
        normaliser(ville.nom).includes(normaliser(recherche))
    );

    zone.innerHTML = "";

    if (resultats.length === 0) {

        zone.textContent = "";

        const message = document.createElement("p");
        message.className = "no-result";
        message.textContent =
            "Désolé ! Nous ne proposons pas encore de voyage pour cette destination.";

        zone.appendChild(message);

        return;
    }

    resultats.forEach(ville => {

        const carte = document.createElement("a");

        carte.className = "result-card";

        // La destination est transmise à la page ville.html

        carte.href = "ville.html?ville=" +
            encodeURIComponent(ville.nom);

        const image = document.createElement("img");
        image.src = ville.photo;
        image.alt = "Découvrir " + ville.nom;

        const informations = document.createElement("div");
        informations.className = "result-info";

        const nom = document.createElement("h3");
        nom.textContent = ville.nom;

        const region = document.createElement("p");
        region.textContent = ville.region;

        const description = document.createElement("p");
        description.textContent = ville.description;

        informations.appendChild(nom);
        informations.appendChild(region);
        informations.appendChild(description);

        carte.appendChild(image);
        carte.appendChild(informations);

        zone.appendChild(carte);

    });

}


/* =====================================
   AFFICHAGE DE LA FICHE D'UNE VILLE
===================================== */

function afficherVille() {

    const params = new URLSearchParams(window.location.search);

    const recherche = params.get("ville") || "";

    const ville = destinations.find(v =>
        v.nom.toLocaleLowerCase("fr") ===
        recherche.trim().toLocaleLowerCase("fr")
    );

    const contenu = document.getElementById("contenuVille");

    if (!contenu) {
        return;
    }

    contenu.innerHTML = "";

    if (!ville) {

        const message = document.createElement("h2");
        message.textContent = "Cette destination n'est pas disponible.";

        contenu.appendChild(message);

        return;
    }

    document.title = ville.nom + " - Voyage Explorer";

    const image = document.createElement("img");
    image.src = ville.photo;
    image.alt = "Photo de " + ville.nom;
    image.className = "ville-image";

    const titre = document.createElement("h1");
    titre.textContent = "Découvrez " + ville.nom;

    const region = document.createElement("p");
    region.textContent = "Région : " + ville.region;

    const description = document.createElement("p");
    description.textContent = ville.description;

    const retour = document.createElement("a");
    retour.href = "index.html";
    retour.textContent = "Retour à l'accueil";
    retour.className = "retour";

    contenu.appendChild(image);
    contenu.appendChild(titre);
    contenu.appendChild(region);
    contenu.appendChild(description);
    contenu.appendChild(retour);

}
