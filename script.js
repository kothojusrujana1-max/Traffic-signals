let greenElem=document.getElementById("green");
let orangeELem=document.getElementById("orange");
let redElem=document.getElementById("red");

function greenFun(){
    greenElem.style.backgroundColor="green";
    orangeELem.style.backgroundColor="";
    redElem.style.backgroundColor="";
}
function orangeFun(){
    greenElem.style.backgroundColor="";
    orangeELem.style.backgroundColor="orange";
    redElem.style.backgroundColor="";
}
function redFun(){
    greenElem.style.backgroundColor="";
    orangeELem.style.backgroundColor="";
    redElem.style.backgroundColor="red";
}
function resetFun(){
    greenElem.style.backgroundColor="";
    orangeELem.style.backgroundColor="";
    redElem.style.backgroundColor="";
}