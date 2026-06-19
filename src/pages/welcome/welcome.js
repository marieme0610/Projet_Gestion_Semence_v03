import { navigation } from "../../route.js";
const welcome = () =>
    `

<div class="Acceuil" style="display: flex; flex-direction: column; height: 100vh; width: 100%;">
 <div class="logoo" style="display: flex; justify-content: center; align-items: center; flex: 8; flex-direction: column;">
        <img src="images/logo.png" alt="">
    </div>
     <div style="display: flex; justify-content: center; align-items: center; flex: 1; gap: 2rem; padding-right: 3rem ;">
        <button class = "pur"; id="log">Se connecter</button>
        <button id="reg">S'inscrire</button>
    </div>
   
   
</div>`

welcome.apresPage = () =>{
    const log = document.querySelector("#log");
    log.addEventListener("click", ()=>{
        navigation('/login');
    })

     const reg = document.querySelector("#reg");
    reg.addEventListener("click", ()=>{
        navigation('/register');
    })

}

export default welcome;