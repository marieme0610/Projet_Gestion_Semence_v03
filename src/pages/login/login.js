import { navigation } from "../../route.js";
import { notify } from "../../utils/notifier.js";
const login = ()=> 
    ` <div class="loginPage">
         <div class="logLeft">
            <div class="nuit">
                <div class="vertNoir">
                    <div class="menthe">
                        <div class="nuitLast">
                            <img src="images/logo.png" alt="logo" style="width: 35rem; height: 15rem;">
                        </div>
                    </div>
                </div>
            </div>   
        </div>
        <div class="logRight">
            <div class="bloc1 insere";>
                <h1 style="margin: 5rem 0; font-size:52px ; color: #2AA170; text-align: center;">Se connecter</h1>
            
                <label for="" style="display: flex; flex-direction: column; margin-bottom: 2rem;">
                   <span style="color: #7e7d7d; margin-bottom: 1rem;">Login</span>
                   <div class="divInput">
                    <i class="fa-regular fa-envelope" style="color: #7e7d7d;"></i>
                    <input id="loginConnecter" type="text" placeholder="Entrer votre login" class="champLog" >
                   </div>
                </label>
                 <label for="" style="display: flex; flex-direction: column;">
                   <span style="color: #7e7d7d; margin-bottom: 1rem;">Mot de passe</span>
                    <div class="divInput">
                    <img src="images/mdp.png" alt="mdp">
                    <input id="mdpConnecter" type="password" placeholder="Entrer votre mot de passe" class="champLog" >
                   </div>
                     <span style="color: #2AA170; margin-bottom: 1rem; text-align: end; margin-top: 1rem;">Mot de passe oublié ?</span>
                </label>
                <button class="btnLogin bntLog " ><span>Se connecter</span></button>
                <button class="btnmdp bntLog sign"><span>S'inscrire</span></button>
            </div>
            <div class="bloc3">
            </div>
        </div>
       
    </div>
`;

login.apresPage = ()=>{
    let insere = document.querySelector(".insere");
    let btnLogin = document.querySelector(".btnLogin")
    btnLogin.addEventListener("click",async ()=>{
    let loginValue = loginConnecter.value;
    let mdpValue = mdpConnecter.value;
    
   
    if(loginValue === "" || mdpValue === ""){
        alert("Veuillez entrez vos identifiant !");
        return;
    }

    let bdFile = await fetch('http://localhost:3000/users');
    let verif = await bdFile.json();
    let recup = verif.find(user => (user.email == loginValue) && (user.mdp || user.insMdp === mdpValue));
        if(!recup){
                        notify.error("Identifiant incorrect !");

            return;
        }
        else{
            console.log("nouvSession");
           

            notify.success("Connexon réussi ! Redirection en cours...");

            let nouvSession = {
                "id" : "1",
                "nom" : recup.nom
            };

            console.log(nouvSession);

            console.log("nouv  vession");
            

        await fetch('http://localhost:3000/sessions/1',{
            method : 'PUT',
            headers : {'Content-Type': 'application/json'},
            body : JSON.stringify(nouvSession)
            
        })
            console.log("ans  Session");


      
        console.log("avant");
        
         navigation('/dashbord');
        console.log("apres");

       
        }
}) 

const sign = document.querySelector(".sign");
sign.addEventListener("click", ()=>{
    navigation('/register');
})



}
export default login;