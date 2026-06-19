import { navigation } from "../../route.js";
import dashbord from "../dashbord/dashbord.js";
const Register = ()=> `
<div class="inscrire">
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
            <div class="bloc1">
                <h1 style="margin: 5rem 0; font-size:52px ; color: #2AA170; text-align: center;">S'inscrire</h1>
             <label for="" style="display: flex; flex-direction: column; margin-bottom: 2rem;">
                   <span style="color: #7e7d7d; margin-bottom: 1rem;">Nom d'utilisateur</span>
                   <div class="divInput">
                    <img src="images/user.svg" alt="">
                    <input id="nom" type="text" placeholder="Entrer votre nom d'utilisateur" class="champLog" >
                   </div>
                </label>
                <label  for="login" style="display: flex; flex-direction: column; margin-bottom: 2rem;">
                   <span style="color: #7e7d7d; margin-bottom: 1rem;">Login</span>
                   <div class="divInput">
                    <i class="fa-regular fa-envelope" style="color: #7e7d7d;"></i>
                    <input id="login" type="text" placeholder="Entrer votre login" class="champLog" >
                   </div>
                </label>
                 <label for="login" style="display: flex; flex-direction: column;">
                   <span style="color: #7e7d7d; margin-bottom: 1rem;">Mot de passe</span>
                    <div class="divInput">
                    <img src="images/mdp.png" alt="mdp">
                    <input id="mdp" type="password" placeholder="Entrer votre mot de passe" class="champLog" >
                   </div>
                </label>
                <button class="btnmdp bntLog insriReussi"><span>Passer mon inscription</span></button>
                <span class="reconnect" style="color: #2AA170; margin-bottom: 1rem; text-align: end; margin-top: 1rem; cursor: pointer;">J'ai deja un compte me connecter. </span>

            </div>
        </div>
       
    </div> `;

Register.apresPage = ()=>{
    const username = document.querySelector(".userAdmin h2");
const welcome = document.querySelector(".welcom");
    const nomP = document.querySelector("#nom");
    const login = document.querySelector("#login");
    const mdp = document.querySelector("#mdp");
    const insriReussi = document.querySelector(".insriReussi");
    const reconnect = document.querySelector(".reconnect");

    reconnect.addEventListener("click", ()=>{
        navigation('/login');
    })

    insriReussi.addEventListener("click", async () => {

    let insNom = nomP.value;
    let insEmail = login.value;
    let insMdp = mdp.value;

    let bD = await fetch('http://localhost:3000/users');
    let conv = await bD.json();
    console.log(conv);
    
    let verif = conv.find(user => user.email == insEmail);
    if(verif){
        alert("Vous avez deja un compte");
        return;
    }
    else{
        let enregistre = {
            nom : `${insNom}`,
            email : `${insEmail}`,
            insMdp : `${insMdp}`
        }
        await fetch('http://localhost:3000/users',{
            method : 'POST',
            headers : {
                'Content-type' : 'application/json'
            },
            body : JSON.stringify(enregistre)
        });
        navigation('/login');
    };

    
    
   
});

  reconnect.addEventListener("click", ()=>{
               navigation('/login');
            })


}



    export default Register;