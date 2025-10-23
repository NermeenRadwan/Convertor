function convertDollar (){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");
if (dollar == ""  || dollar== NaN ){
    alert ("Please enter a valid number");
    return false;

} 
else if( dollar <= 0){
    alert ("Please enter a Postive number");
    return false;
 
}
else{
    result.innerHTML = dollar * 55;
    return false;
}
}

function convertEuro (){
    var euro = document.getElementById("Euro").value;
    var resultEuro = document.getElementById("resultEuro");
if (euro == ""  || euro== NaN ){
    alert ("Please enter a valid number");
    return false;

}
else if( euro <= 0){
    alert ("Please enter a Postive number");
    return false;
 
}
else{
    resultEuro.innerHTML = euro * 60;
    return false;
}
}

function convertGold24(){
    var gold = document.getElementById("gold").value;
    var resultGold = document.getElementById("resultGold");

    if (gold == "" || gold == NaN){
        alert("Please Enter a valid Value ");
        return false;
    }
    else if (gold <= 0 ){
        alert("Please Enter a Postive Value ");
        return false;
    }
    else{
        resultGold.innerHTML= gold * 6389;
        return false;
    }
}
