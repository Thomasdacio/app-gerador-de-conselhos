const botao = document.getElementById("botao-dado");
const conselhoNumero = document.getElementById("numero");
const conselhoTexto = document.getElementById("conselho");



async function gerarUmConselhoAleatorio() {
    try {
        const url = "https://api.adviceslip.com/advice";
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Ocorreu um erro ao tentar buscar as informações da API");
        }

        const json = await resposta.json();
        const id = json.slip.id;
        const conselho = json.slip.advice;
        conselhoNumero.innerText = `ADVICE #${id}`;
        conselhoTexto.innerText = `"${conselho}"`;

    } catch (error) {
        console.error("Erro ao tentar buscar as informações da API", error);
    }
}

botao.addEventListener('click', () => {
    gerarUmConselhoAleatorio()
})
