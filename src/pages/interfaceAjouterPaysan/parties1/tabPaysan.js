import interfaceAjouterPaysan from "../interfaceAjouterPaysan.js";
import { recupPyasanBD } from "../../../../server.js";

const tabPaysans = async () => {
    let tabOngletPaysan = [];
    
    console.log("aaaaa");
    tabOngletPaysan = await recupPyasanBD();
    console.log(tabOngletPaysan);
    
    const tbody = document.querySelector("tbody");

    // ==========================================
    // 1. FONCTION D'AFFICHAGE DU TABLEAU
    // ==========================================
    function lesPaysans(tab) {
        // IMPORTANT : On vide le tbody avant d'injecter pour éviter les doublons
        tbody.innerHTML = ""; 

        tab.forEach(element => {
            let tr = document.createElement("tr");    
            
            // CRUCIAL : On injecte l'ID bizarre de json-server dans un attribut data-id
            tr.setAttribute("data-id", element.id);

            // On utilise "=" au lieu de "+=" ici
            tr.innerHTML = `   
                <td>${element.id}</td>
                <td>${element.nomComplet}</td>
                <td>${element.telephone}</td>
                <td>${element.localite}</td>
                <td>${element.sexe}</td>
                <td>${element.surface}</td>
                <td>${element.culture}</td>
                <td><button class="btnSup">Supprimer</button></td>
            `;
            tbody.append(tr);                    
        });
    }

    // On affiche les paysans initialement
    lesPaysans(tabOngletPaysan);

    // ==========================================
    // 2. GESTION DE LA SUPPRESSION (DÉLÉGATION)
    // ==========================================
    tbody.addEventListener("click", async (event) => {
        // On vérifie si l'élément cliqué possède la classe 'btnSup'
        if (event.target.classList.contains("btnSup")) {
            
            // On remonte jusqu'au TR parent pour récupérer l'ID et la ligne
            const ligneACorrespondre = event.target.closest("tr");
            const idPaysan = ligneACorrespondre.getAttribute("data-id");

            // Demande de confirmation à l'utilisateur (optionnel mais recommandé)
            if (confirm("Voulez-vous vraiment supprimer ce paysan ?")) {
                try {
                    // Envoi de la requête DELETE à json-server
                    const reponse = await fetch(`http://localhost:3000/addPaysan/${idPaysan}`, {
                        method: "DELETE"
                    });

                    if (reponse.ok) {
                        // 1. Supprimer la ligne du HTML visuellement
                        ligneACorrespondre.remove();

                        // 2. Mettre à jour notre tableau local (tabOngletPaysan) pour que les filtres restent justes
                        tabOngletPaysan = tabOngletPaysan.filter(p => p.id !== idPaysan);

                        // 3. Recalculer les statistiques des cartes (optionnel, selon tes besoins)
                        mettreAJourCartes(tabOngletPaysan);

                        console.log("Paysan supprimé avec succès !");
                    } else {
                        alert("Erreur lors de la suppression sur le serveur.");
                    }
                } catch (erreur) {
                    console.error("Erreur réseau :", erreur);
                }
            }
        }
    });

    // ==========================================
    // 3. STATISTIQUES DES CARTES
    // ==========================================
    function mettreAJourCartes(donnees) {
        const card1 = document.querySelector(".card1 h1");
        const card2 = document.querySelector(".card2 h1");
        const card3 = document.querySelector(".card3 h1");
        const card4 = document.querySelector(".card4 h1");

        let nbrPayasan = donnees.length;
        let nbrHomme = donnees.filter(el => el.sexe === "Homme").length;
        let nbrFemme = donnees.filter(el => el.sexe === "Femme").length;
        let filtreCulture = [...new Set(donnees.map(el => el.culture))];
        let typeCulture = filtreCulture.length;

        card1.innerHTML = `${nbrPayasan}`;
        card2.innerHTML = `${nbrHomme}`;
        card3.innerHTML = `${nbrFemme}`;
        card4.innerHTML = `${typeCulture}`;
    }

    // Premier calcul des cartes au chargement
    mettreAJourCartes(tabOngletPaysan);

    // ==========================================
    // 4. BARRE DE RECHERCHE (CORRIGÉE)
    // ==========================================
    const rechercheInputPaysan = document.querySelector(".rechercheOngletPaysan");
    rechercheInputPaysan.addEventListener("input", () => {
        let inputValue = rechercheInputPaysan.value.trim().toLowerCase();
        
        // Correction ici : Utilisation des bonnes clés (nomComplet, localite, telephone)
        let filtre = tabOngletPaysan.filter(el => 
            (el.nomComplet && el.nomComplet.toLowerCase().includes(inputValue)) || 
            (el.localite && el.localite.toLowerCase().includes(inputValue)) ||
            (el.sexe && el.sexe.toLowerCase().includes(inputValue)) ||
            (el.telephone && el.telephone.toString().includes(inputValue)) ||
            (el.surface && el.surface.toString().includes(inputValue)) ||
            (el.culture && el.culture.toLowerCase().includes(inputValue))
        );
        
        lesPaysans(filtre);
    });

    // ==========================================
    // 5. FILTRES DES SURFACES
    // ==========================================
    const miniSurface = document.querySelector(".mini");
    const maxiSurface = document.querySelector(".maxi");

    miniSurface.addEventListener("input", () => {
        let recup = parseInt(miniSurface.value);
        if (isNaN(recup)) {
            lesPaysans(tabOngletPaysan);
            return;
        }
        let filtreMini = tabOngletPaysan.filter(el => el.surface >= recup); // Note : >= est souvent plus logique pour un minimum
        lesPaysans(filtreMini);
    });

    maxiSurface.addEventListener("input", () => {
        let recup = parseInt(maxiSurface.value);
        if (isNaN(recup)) {
            lesPaysans(tabOngletPaysan);
            return;
        }
        let filtreMaxi = tabOngletPaysan.filter(el => el.surface <= recup); // Note : <= est souvent plus logique pour un maximum
        lesPaysans(filtreMaxi);
    });
}

export { tabPaysans };