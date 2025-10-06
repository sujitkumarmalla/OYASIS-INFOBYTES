let inputs=document.getElementById("inp");
let text=document.querySelector(".text");
function Add(){
    if(inputs.value==""){
   alert("plese enter task")
    }else{
        let newEl=document.createElement("ul");
        newEl.innerHTML=`${inputs.value} <span class="material-symbols-outlined">delete</span>`
        text.appendChild(newEl)
        inputs.value="";
     newEl.querySelector("span").addEventListener("click",remove);
     function remove(){
        newEl.remove();
     }
    }
}