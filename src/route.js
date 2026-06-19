

const mesRoutes = {
    '/' : 'welcome',
    '/login' : 'login',
    '/register' : 'register',
    '/dashbord' : 'dashbord',
    '/interfaceAjouterPaysan' : 'interfaceAjouterPaysan',
    '/interfaceStocks' : 'interfaceStocks',
    '/interfaceDistributions' : 'interfaceDistributions',
    '/inyterfaceSuivie' : 'inyterfaceSuivie',
                  }

async function affichage(route){
    const app = document.querySelector("#app");
    const page = mesRoutes[route];    
    let monInterface;

    try {
        if(!page){
            
         return;
        } 
        monInterface = await import(`/src/pages/${page}/${page}.js`);
        console.log("Mon interface avec success");
        console.log(monInterface);
        
        let look = monInterface.default();
        app.innerHTML = look;
        console.log(look);
        
        console.log("bien jouer");

        if(monInterface.default.apresPage){
            monInterface.default.apresPage();
        }
        
        
    } catch (error) {
        console.error("mon erreur signalé",error); 
         app.innerHTML = `error` 
    }
    
}

function navigation(route){
    window.location.hash = route;
    
}

function nouveauHash(){
    const nouveau = window.location.hash.replace('#', '') || '/';
    return nouveau;
    
}

function exec(){
    const nouv = nouveauHash();
    affichage(nouv);
}

function initialize(){
    window.addEventListener("hashchange", exec);
    exec();
}

export { initialize, navigation};

