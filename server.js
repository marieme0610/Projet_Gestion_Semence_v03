export async function ajoutPyasanBD (tab){
     await fetch('http://localhost:3000/addPaysan',{
        method : 'POST',
        headers : {'Content-type' :  'application/json'},
        body : JSON.stringify(tab)
    });
}

export async function recupPyasanBD (){
    let recP = await fetch('http://localhost:3000/addPaysan');
    let reConv = await recP.json();    
    return reConv;
}


  