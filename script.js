const Blogin = document.getElementById("Blogin");
Blogin.addEventListener("click",()=> {
    const box_login= document.getElementById("box-login");
    if (box_login.style.display==="none"){
        box_login.style.display="block";
    }else {
        box_login.style.display = "none";
    }
})
const itens = document.getElementById("itens");
function clickMenu(){
        if (itens.style.display == 'block'){
          itens.style.display = 'none'
        }else{
            itens.style.display = 'block'
        }
}
const box_sr= document.getElementById("box");
box_sr.addEventListener("click",()=> {
    const box_sr= document.getElementById("box-sr");
    if (box_sr.style.display==="none"){
        box_sr.style.display="block";
    }else {
        box_sr.style.display = "none";
    }
})