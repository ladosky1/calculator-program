const display = document.getElementById("display");

function attachToDisplay(input){
    display.value += input;
}
function clearDisplay(){
    display.value = "";
}
function calculate(){
    try{
        let result = (Function("return " + display.value))();
        display.value = result;
    }
    catch(error){
        display.value = "error";
        console.error(error);
    }
}
document.addEventListener("keydown", (event) =>{
    if((event.key >= "0" && event.key <= "9") || "+-*/.%".includes(event.key)){
        attachToDisplay(event.key);
    } 
    else if (event.key === "Enter") {
        calculate();
    }
    else if(event.key === "Backspace"){
        display.value = display.value.slice(0, -1);
    }
})