const input=document.getElementById("temperature-input");
const radio1=document.getElementById("f-to-c");
const radio2=document.getElementById("c-to-f");
const submit=document.getElementById("convert-button");

submit.addEventListener("click", () => conversion())

document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        conversion();
    }
});

function conversion(){
    let temperature=input.value;
    temperature=Number(temperature);

    if(isNaN(temperature)){
        window.alert("Please Enter A Valid Input");
        return;
    }

    let result;
    if (radio1.checked) {
        console.log("Fahrenheit to Celsius selected");
        result = (temperature - 32) * 5 / 9;
    }
    else{
        console.log("Celsius to Fahrenheit selected");
        result = (temperature * 9 / 5) + 32;
    }
    result=Math.round(result*100)/100
    window.alert(`The Value of the Conversion is ${result}`);
}