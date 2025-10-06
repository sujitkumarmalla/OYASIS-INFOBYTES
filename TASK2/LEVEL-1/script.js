let buttons=document.querySelectorAll(".button");
let display=document.querySelector("#display")
let expression="";




buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        
    let x = button.innerText;
        console.log(x);

    if(x==="C"){
    expression=""
    display.value="";
    }else if(x === "="){
        if(expression !==""){
            display.value=eval(expression);
            expression=display.value;
        }
    }else{
        expression+=x
        display.value=expression;

    }
      
    });
});



