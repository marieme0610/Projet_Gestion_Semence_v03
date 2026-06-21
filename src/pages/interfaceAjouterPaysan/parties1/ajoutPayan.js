import interfaceAjouterPaysan from "../interfaceAjouterPaysan.js";
import { tabPaysans } from "./tabPaysan.js";
import { ajoutPyasanBD, recupPyasanBD } from "../../../../server.js";
const ajoutPaysans = ()=>{
    const tbody = document.querySelector("tbody");
    const central = document.querySelector(".central");
    const dashboard = document.querySelector(".dashboard");
    const addBtn = document.querySelector(".addBtn");
    addBtn.addEventListener("click", ()=>{

    let div = document.createElement("div");
    div.innerHTML =`
        <div class="flou cache" >
        <div class="ajoutPaysan">

        <h1>Ajouter un paysan</h1>
        <form action="">
            <div class="nomComplet">
                <label for="">Nom complet</label>
            <input type="text" id="nameP" placeholder="Entrer le nom complet">
            </div>
            <div class="nomComplet">
                <label for="">Numéro de téléphone</label>
            <input type="text" id="telP" placeholder="Entrer le numéro de téléphone">
            </div>
            <div class="nomComplet">
                <label for="">Localité</label>
            <input type="text" id="locP" placeholder="Entrer la localité">
            </div>
            <div class="nomComplet">
                <label for="">Sexe</label>
            <input type="text" id="sexP" placeholder="Entrer le sexe">
            </div>
            <div class="nomComplet">
                <label for="">Surface</label>
            <input type="text" id="surP" placeholder="Entrer la surface en hectar">
            </div>
             <div class="nomComplet">
                <label for="">Culture</label>
            <input type="text" id="cultP" placeholder="Entrer le type de culture">
            </div>
             <div class="nomComplet inAdd">
                <button class="ajouPys">Ajouter</button>
            </div>

        </form>

    </div>
    </div>`

central.append(div);
  const flou = document.querySelector(".flou");
  const nameP = document.querySelector("#nameP");
  const telP = document.querySelector("#telP");
  const locP = document.querySelector("#locP");
  const sexP = document.querySelector("#sexP");
  const surP = document.querySelector("#surP");
  const cultP = document.querySelector("#cultP");
  flou.classList.toggle("cache");

  const buttonAjout = document.querySelector(".ajouPys");
  buttonAjout.addEventListener("click",async (e)=>{
    e.preventDefault();
    
    
    let namePvalue = nameP.value;
    let telPvalue = telP.value;
    let locPvalue = locP.value;
    let sexPvalue = sexP.value;
    let surPvalue = surP.value;
    let cultPvalue = cultP.value;


   let  newPaysan = {
        id: 1,
        nomComplet: `${namePvalue}`,
        telephone:`${telPvalue}` ,
        localite: `${locPvalue}`,
        sexe: `${sexPvalue}`,
        surface: `${surPvalue}`,
        culture: `${cultPvalue}`
   }

   flou.classList.add("cache");
    div.remove();
    ajoutPyasanBD(newPaysan);

 
  })


    
})


    
}
export {ajoutPaysans};