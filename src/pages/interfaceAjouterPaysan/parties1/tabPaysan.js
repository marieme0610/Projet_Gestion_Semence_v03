import interfaceAjouterPaysan from "../interfaceAjouterPaysan.js";
const tabPaysans = async ()=>{
    const tabOngletPaysan = [
    {
        id: 1,
        nom: "Samba DIOP",
        tel: 775689877,
        local: "Linguere",
        sexe: "Homme",
        surface: 40,
        culture: "Mil"
    },
      {
        id: 2,
        nom: "Fatou BAL",
        tel: 775089877,
        local: "Poute",
        sexe: "Femme",
        surface: 3540,
        culture: "Riz"
    }
];




const tbody = document.querySelector("tbody");
const identifiant = document.querySelector("#identifiant");
const nomC = document.querySelector("#nomC");
const tel = document.querySelector("#tel");
const local = document.querySelector("#local");
const sexe = document.querySelector("#sexe");
const surface = document.querySelector("#surface");
const culture = document.querySelector("#culture");
const action = document.querySelector("#action");

function lesPaysans(tab){
    tab.forEach(element => {
    let tr = document.createElement("tr");    
    tr.innerHTML += `   <td>${element.id}</td>
                        <td>${element.nom}</td>
                        <td>${element.tel}</td>
                        <td>${element.local}</td>
                        <td>${element.sexe}</td>
                        <td>${element.surface}</td>
                        <td>${element.culture}</td>
                        <td><button>Supprimer</button></td>
                        
                        
                        `
    tbody.append(tr);                    
    });
}

lesPaysans(tabOngletPaysan);

 const card1 = document.querySelector(".card1 h1");
 const card2 = document.querySelector(".card2 h1");
 const card3 = document.querySelector(".card3 h1");
 const card4 = document.querySelector(".card4 h1");
    let nbrPayasan = tabOngletPaysan.length;
    let sex = tabOngletPaysan.filter(el=> el.sexe == "Homme");
    let nbrHomme = sex.length;
    let sexf = tabOngletPaysan.filter(el=> el.sexe == "Femme");
    let nbrFemme = sexf.length;
    let type = tabOngletPaysan.map(el => el.culture)
    let filtre = [...new Set(type)];
    let typeCulture = filtre.length;
        card1.innerHTML = `${nbrPayasan}`;
        card2.innerHTML = `${nbrHomme}`;
        card3.innerHTML = `${nbrFemme}`;
        card4.innerHTML = `${typeCulture}`;
    

    const rechercheInputPaysan = document.querySelector(".rechercheOngletPaysan");
    rechercheInputPaysan.addEventListener("input", ()=>{
        let inputValue = rechercheInputPaysan.value.trim().toLowerCase();
       let filtre = tabOngletPaysan.filter(el => (el.nom.toLowerCase().includes(inputValue)) || 
                                         el.local.toLowerCase().includes(inputValue) ||
                                         el.sexe.toLowerCase().includes(inputValue) ||
                                         el.tel.toString().includes(inputValue) ||
                                         el.surface.toString().includes(inputValue) ||
                                         el.culture.toLowerCase().includes(inputValue));
        tbody.innerHTML = "";
        lesPaysans(filtre);
    })

const miniSurface = document.querySelector(".mini");
const maxiSurface = document.querySelector(".maxi");
miniSurface.addEventListener("input",()=>{
    let recup = parseInt(miniSurface.value);
    let filtreMini = tabOngletPaysan.filter(el => el.surface < recup);
    tbody.innerHTML = "";
    lesPaysans(filtreMini);
    if(filtreMini == ""){
        lesPaysans(tabOngletPaysan);
    }
})


maxiSurface.addEventListener("input",()=>{
    let recup = parseInt(maxiSurface.value);
    console.log(recup);
         let filtreMaxi = tabOngletPaysan.filter(el => el.surface > recup);
     console.log(filtreMaxi);
    tbody.innerHTML = "";
    lesPaysans(filtreMaxi);
     if(filtreMaxi == ""){
         lesPaysans(tabOngletPaysan);
     }
})

let mmm = await fetch('http://localhost:3000/addPaysan');
let nnn = await mmm.json();

// tabOngletPaysan.unshift(nnn);
console.log(nnn);
// console.log(tabOngletPaysan);

let zzz = nnn.filter(el=>{
    el.nomComplet || el.id || el.culture || el.localite
})






}

 export {tabPaysans};