function bob() {
let nom = prompt ("Com vols dir-te?")
document.getElementById ("NomPrincipal").innerHTML = ""+nom;

}

function bob1() {

let foto = prompt("Que vols ser?");
document.getElementById("foto").src = foto 

}

function bob4() {

if(document.getElementById("foto").hidden == true){
document.getElementById("foto").hidden = false 
}
else{

document.getElementById("foto").hidden = true 


}

}