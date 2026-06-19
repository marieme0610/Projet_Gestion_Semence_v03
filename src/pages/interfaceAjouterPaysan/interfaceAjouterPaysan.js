import { tabPaysans } from "./parties1/tabPaysan.js";
import { navigation } from "../../route.js";
import { ajoutPaysans } from "./parties1/ajoutPayan.js";

const interfaceAjouterPaysan = () => `<div class="dashboard">
    <div class="sidebar">
        <div class="logo">
            <img src="images/logo.png" alt="">
        </div>
        <div class="menu">
            <div class="memeTaille dash onglet"><img src="images/home.svg" alt=""><span class="ongletA">Tableau de
                    bord</span></div>
            <div class="memeTaille onglet ongletPaysan" style="background-color: rgba(44, 58, 71, 1);"><img
                    src="images/users.svg" alt=""><span class="ongletA">Paysans</span></div>
            <div class="memeTaille onglet ongletStock"><img src="images/stock.svg" alt=""><span
                    class="ongletA">Stocks</span></div>
            <div class="memeTaille onglet ongletDist"> <img src="images/distribution.svg" alt=""><span
                    class="ongletA">Distributions</span></div>
            <div class="memeTaille onglet ongletSuivie"><img src="images/suivie.svg" alt=""><span
                    class="ongletA">Suivie</span></div>
            <div class="autreTaille"></div>
        </div>
    </div>
    <div class="central">
        <div class="navBarre" style="position : relative" ;>

            <div class="recherche">
                <div class="reFamille">
                    <i class="fa-solid fa-magnifying-glass monInput" style="color:#7e7d7d"></i>
                    <input type="text" placeholder="Rechercher ..." class="inputRecherche rechercheOngletPaysan" style="color:#d6d8d8">
                </div>
            </div>
            <div class="infoUser">
                <div class="userAdmin">
                    <h2 style="padding-left: 20px; font-size: 25px;">Samba DIOP</h2>
                    <small style="padding-left: 20px;">User</small>
                </div>
                <div>
                    <i class="fa-solid fa-angle-down"
                        style="color: #c1c0c0; padding-right: 30px; padding-top: 20px;"></i>
                </div>
            </div>

        </div>
        <div class="droite">
            <div class="cards">
                <div style="display:flex; justify-content: space-between" ;>
                    <span class="welcom" style="color: #d6d8d8; font-size: 28px; ">Paysans</span>
                </div>
                <div class="card1234">
                    <div class="card card1">
                        <h1></h1>
                        <p class="soustitre">Total paysan</p>
                    </div>
                    <div class="card card2">
                        <h1></h1>
                        <p class="soustitre1">Hommes</p>
                    </div>
                    <div class="card card3">
                        <h1></h1>
                        <p class="soustitre2">Femmes</p>
                    </div>
                    <div class="card card4">
                        <h1></h1>
                        <p class="soustitre3">Types de culture</p>
                    </div>
                </div>
            </div>
            <div class="tab">
                <div style=" margin: 2rem 3rem; display:flex; justify-content: space-between";>
                    <div style="display:flex";>
                        <div style= "margin-right:2rem";>
                            <i class="fa-solid fa-magnifying-glass icone" style="color:#7e7d7d;"></i>
                            <input class="inputPayan mini" type="text" placeholder="Recherche surface minimum">
                        </div>
                        <div>
                            <i class="fa-solid fa-magnifying-glass icone icony" style="color:#7e7d7d "></i>
                            <input class="inputPayan maxi" type="text" placeholder="Recherche surface maximum">
                        </div>
                    </div>
                    <div>
                        <button class="addBtn"><i class="fa-solid fa-plus"
                        style="color: rgb(239, 235, 235);padding-right:2rem;">
                        </i>Nouveau paysan</button>
                    </div>
            </div>
                <table style="width: 100%; color: rgb(225, 225, 225);">
                    <thead>
                        <th id="identifiant">ID</th>
                        <th id="nomC">Nom complet</th>
                        <th id="tel">Téléphone</th>
                        <th id="local">Localité</th>
                        <th id="sexe">Sexe</th>
                        <th id="surface">Surface en hectar</th>
                        <th id="culture">Culture</th>
                        <th id="action">Action</th>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
        </div>



    </div>
</div>

`;
interfaceAjouterPaysan.apresPage = async () => {
   
const ongletPaysan = document.querySelector(".ongletPaysan");
    const ongletStock = document.querySelector(".ongletStock");
    const ongletDist = document.querySelector(".ongletDist");
    const ongletSuivie = document.querySelector(".ongletSuivie");
    const addBtn = document.querySelector(".addBtn");
    const central = document.querySelector(".central");
    const dashboard = document.querySelector(".dashboard");


    const username = document.querySelector(".userAdmin h2");
    const welcome = document.querySelector(".welcom");
        let bD = await fetch('http://localhost:3000/sessions/1');
        let conv = await bD.json();
        
        username.innerHTML = conv.nom;
        welcome.innerHTML = ` Bienvenue  ${conv.nom} !`;
         tabPaysans();
        let etat = true;
        const navBarre = document.querySelector(".navBarre");
        const infoUser = document.querySelector(".infoUser");
        let div = document.createElement("div");
        div.className = "userInfo";
        div.innerHTML = `<div>${conv.nom}</div>                       
                         <div><i class="fa-solid fa-circle" style="color: rgb(12, 150, 13); font-size: 10px;margin-right : 10px;"></i>En ligne</div>`
        div.style.display = "none";
        navBarre.append(div);
        infoUser.addEventListener("click", ()=>{ 
    if(etat){
    div.style.display = "flex";
    div.style.flexDirection = "column";
    etat = !etat;
    }
    else{
        div.style.display = "none";
        etat = true;
    }
    
})
    
ajoutPaysans();
    
}
export default interfaceAjouterPaysan;


    