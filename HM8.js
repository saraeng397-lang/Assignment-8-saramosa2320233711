let screen = document.getElementById("screen");

let buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        let value = btn.innerText;

        
        if(!isNaN(value) || value === "."){
            if(screen.innerText === "0"){
                screen.innerText = value;
            } else {
                screen.innerText += value;
            }
        }

        
        else if(value === "C"){
            screen.innerText = "0";
        }
 
        else if(value === "⌫"){
            screen.innerText = screen.innerText.slice(0,-1) || "0";
        }

        
        else if(value === "="){
            try{
                screen.innerText = eval(screen.innerText.replace("×","*").replace("÷","/"));
            } catch{
                screen.innerText = "Error";
            }
        }

         
        else{
            screen.innerText += value;
        }

    });
});