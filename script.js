const display = document.getElementById("display");

function appendToDisplay(number){
    display.value += number
}
function deleteLastCharacter(){
    display.value = display.value.slice(0,-1)
}

function clearAll(){
    display.value = ""
}
function calculateResult(){
    let expression = display.value
    display.value = eval(expression)
}



