const botao = document.getElementById("botao-dado");
const conselhoNumero = document.getElementById("numero");
const conselhoTexto = document.getElementById("conselho");

botao.addEventListener('click', () => {
    gerarUmConselhoAleatorio()
})

async function gerarUmConselhoAleatorio(){
    const url = "https://api.adviceslip.com/advice";
    const resposta = await fetch(url);
    const json = await resposta.json();
    const id = json.slip.id;
    const conselho = json.slip.advice;
    conselhoNumero.innerText = `ADVICE #${id}`;
    conselhoTexto.innerText = `"${conselho}"`;
}



