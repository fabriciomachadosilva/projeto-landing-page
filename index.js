var rightArrow = document.getElementById("right-arrow");
var leftArrow = document.getElementById("left-arrow");
var Leonardo = document.getElementById("leonardo");
var Bruna = document.getElementById("bruna");
var Samantha = document.getElementById("samantha");

function RolarParaDireita() {
    Leonardo.style.display = "none";
    Samantha.style.display = "flex";
    leftArrow.style.display = "flex";
    rightArrow.style.display = "none";
}

function RolarParaEsquerda() {
    Leonardo.style.display = "flex";
    Samantha.style.display = "none";
    leftArrow.style.display = "none";
    rightArrow.style.display = "flex"; 
}