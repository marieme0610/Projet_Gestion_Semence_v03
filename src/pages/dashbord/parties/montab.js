import Bord from "../dashbord.js";
const monTab = ()=>{
    const paysans = [
    {
        id: 1,
        nom: "Samba DIOP",
        localite: "Saloum",
        culture: "Riz",
        semence: 210,
        fertilisant: 3540,
        date: "06/09/2026",
    },
      {
         id: 2,
        nom: "Aliou DIOP",
        localite: "Bakel",
        culture: "Riz",
        semence: 250,
        fertilisant: 340,
        date: "06/09/2026",
    },
    
      {
         id: 3,
        nom: "Joe DIOP",
        localite: "Thies",
        culture: "Riz",
        semence: 150,
        fertilisant: 40,
        date: "01/09/226",
    }
]
const tbody = document.querySelector("tbody");
const ide = document.querySelector("#ide");
const nom = document.querySelector("#nomm");
const nomP = document.querySelector("#nom");
const localite = document.querySelector("#localite");
const culture = document.querySelector("#culture");
const semence = document.querySelector("#semence");
const fertilisant = document.querySelector("#fertilisant");
const date = document.querySelector("#date");
let dateD = new Date();
let jour = dateD.getDate();
let mois = dateD.getMonth() + 1; 
let annee = dateD.getFullYear();
let dateFormat = `${jour}/${mois}/${annee}`;

function tabPaysan(tab){
    tab.forEach(element => {
    let tr = document.createElement("tr");    
    tr.innerHTML += `   <td>${element.id}</td>
                        <td>${element.nom}</td>
                        <td>${element.localite}</td>
                        <td>${element.culture}</td>
                        <td>${element.semence}</td>
                        <td>${element.fertilisant}</td>
                        <td>${dateFormat}</td>
                        
                        `
    tbody.append(tr);                    
    });
}

let sort = true;

nom.addEventListener("click", ()=>{
         paysans.sort((a,b)=>{
            return sort ?
            a.nom.localeCompare(b.nom) :
            b.nom.localeCompare(a.nom) ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     })
   
localite.addEventListener("click", ()=>{
         paysans.sort((a,b)=>{
            return sort ?
            a.localite.localeCompare(b.localite) :
            b.localite.localeCompare(a.localite) ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     })   
     
culture.addEventListener("click", ()=>{
         paysans.sort((a,b)=>{
            return sort ?
            a.culture.localeCompare(b.culture) :
            b.culture.localeCompare(a.culture) ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     }) 
     
semence.addEventListener("click", ()=>{
         paysans.sort((a, b)=>{            
            return sort ? a.semence - b.semence : b.semence - a.semence ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     }) 
     
fertilisant.addEventListener("click", ()=>{
         paysans.sort((a,b)=>{
            return sort ?
            a.fertilisant - b.fertilisant :
            b.fertilisant - a.fertilisant ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     }) 
     
date.addEventListener("click", ()=>{
         paysans.sort((a,b)=>{
            return sort ?
            a.date.localeCompare(b.date) :
            b.date.localeCompare(a.date) ;
        })
        sort = !sort;
        tbody.innerHTML = "";
        tabPaysan(paysans)
     })       

tabPaysan(paysans);


const card1 = document.querySelector(".card1 h1");
let n = (paysans.length);
card1.innerHTML = `${n}`;

const card2 = document.querySelector(".card2 h1");
let essai = paysans.reduce((somme, el) =>{
    return somme += (el.semence + el.fertilisant);
})

function lesCard(){
    const card1 = document.querySelector(".card1 h1");
let n = (paysans.length);
console.log(card1);

card1.innerHTML = `${n}`;

const card2 = document.querySelector(".card2 h1");
let dotation = paysans.reduce((somme, el) =>{
    return somme + el.semence + el.fertilisant ;
},0)
card2.innerHTML = `${dotation}`;

const card3 = document.querySelector(".card3 h1");
let semences = paysans.reduce((somme, el) =>{
    return somme + el.semence ;
},0)
card3.innerHTML = `${semences}`;

const card4 = document.querySelector(".card4 h1");
let fertilisants = paysans.reduce((somme, el) =>{
    return somme + el.fertilisant ;
},0)
card4.innerHTML = `${fertilisants}`;
}

lesCard();

const inputRecherche = document.querySelector(".inputRecherche");
    inputRecherche.addEventListener("input", ()=>{
        let inputValue = inputRecherche.value.trim().toLowerCase();
       let filtre = paysans.filter(el => (el.nom.toLowerCase().includes(inputValue)) || 
                                         el.localite.toLowerCase().includes(inputValue) ||
                                         el.semence.toString().includes(inputValue) ||
                                         el.fertilisant.toString().includes(inputValue) ||
                                         el.culture.toLowerCase().includes(inputValue));
        tbody.innerHTML = "";
        tabPaysan(filtre);
    })

const inputPayan = document.querySelector(".inputPayanBord");
inputPayan.addEventListener("input",()=>{
    let recup = inputPayan.value.trim().toLowerCase();
    let filtre = paysans.filter(el => el.nom.toLowerCase().includes(recup));
    tbody.innerHTML = "";
    tabPaysan(filtre);
})


}

export {monTab};