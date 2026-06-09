function mostrarMensagem(){
    alert("O Agro Forte constrói um futuro sustentável com tecnologia e preservação ambiental!");
}

const numero = document.getElementById("numero");
let valor = 0;

const contador = setInterval(() => {

    valor += 50;
    numero.textContent = valor.toLocaleString();

    if(valor >= 5000){
        clearInterval(contador);
    }

}, 20);