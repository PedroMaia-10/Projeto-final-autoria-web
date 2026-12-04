document.querySelectorAll(".btn-analises").forEach((botao) => {
    botao.addEventListener("click", () =>{
        window.location.href = "Reviews.html";
    });       
});


const busca = document.getElementById("busca");
const jogos = document.querySelectorAll(".cartao-catalogo");

busca.addEventListener("input", function() {
    const pesquisa = busca.value.toLowerCase();

    jogos.forEach(function(jogo) {
        const nome = jogo.querySelector("h3").textContent.toLowerCase();

        if (nome.includes(pesquisa)) {
            jogo.style.display = "";
        } else {
            jogo.style.display = "none";
        }
    });
});
