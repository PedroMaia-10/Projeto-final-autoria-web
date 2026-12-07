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

function mostrarErro(campo, mensagem) {
    campo.classList.add('invalido');
    const erro = document.getElementById('erro-' + campo.id);
    if (erro) {
        erro.textContent = mensagem;
    }
}

function limparErros(form) {
    form.querySelectorAll('.invalido').forEach((campo) => {
        campo.classList.remove('invalido');
    });
    form.querySelectorAll('.erro').forEach((erro) => {
        erro.textContent = '';
    });
}

const formReview = document.getElementById('form-review');

if (formReview) {
    const msgReview = document.getElementById('sucesso-review');
    const listaEnviadas = document.getElementById('lista-enviadas');

    formReview.addEventListener('submit', (e) => {
        e.preventDefault();
        limparErros(formReview);
        msgReview.hidden = true;

        const nome = document.getElementById('rev-nome');
        const jogo = document.getElementById('rev-jogo');
        const nota = document.getElementById('rev-nota');
        const texto = document.getElementById('rev-texto');
        let valido = true;

        if (nome.value.trim().length < 3) {
            mostrarErro(nome, 'Digite pelo menos 3 letras.');
            valido = false;
        }
        if (jogo.value === '') {
            mostrarErro(jogo, 'Escolha um jogo.');
            valido = false;
        }
        if (nota.value === '' || Number(nota.value) < 0 || Number(nota.value) > 10) {
            mostrarErro(nota, 'A nota deve ficar entre 0 e 10.');
            valido = false;
        }
        if (texto.value.trim().length < 10) {
            mostrarErro(texto, 'Escreva pelo menos 10 caracteres.');
            valido = false;
        }

        if (!valido) return;

        const item = document.createElement('li');
        item.textContent = nome.value.trim() + ' avaliou ' + jogo.value + ' com nota ' + nota.value + '.';
        listaEnviadas.append(item);

        formReview.reset();
        msgReview.hidden = false;
        msgReview.textContent = 'Avaliação enviada com sucesso!';
    });
}

const formPost = document.getElementById('form-post');

if (formPost) {
    const msgSucesso = document.getElementById('sucesso-post');
    const listaPosts = document.getElementById('lista-posts');

    formPost.addEventListener('submit', (e) => {
        e.preventDefault();
        limparErros(formPost);
        msgSucesso.hidden = true;

        const nome = document.getElementById('nome-usuario');
        const categoria = document.getElementById('categoria-post');
        const texto = document.getElementById('texto-post');
        let valido = true;

        if (nome.value.trim().length < 3) {
            mostrarErro(nome, 'Digite pelo menos 3 letras.');
            valido = false;
        }
        if (categoria.value === '') {
            mostrarErro(categoria, 'Escolha uma categoria.');
            valido = false;
        }
        if (texto.value.trim().length < 10) {
            mostrarErro(texto, 'Escreva pelo menos 10 caracteres.');
            valido = false;
        }

        if (!valido) return;

        const item = document.createElement('li');
        item.innerHTML = '<h3>' + nome.value.trim() + '</h3><p>' + categoria.value + ' - ' + texto.value.trim() + '</p>';
        listaPosts.prepend(item);

        formPost.reset();
        msgSucesso.hidden = false;
        msgSucesso.textContent = 'Publicação enviada com sucesso!';
    });
}

const formPerfil = document.getElementById('formPerfil');

if (formPerfil) {
    const mensagem = document.getElementById('mensagem');

    formPerfil.addEventListener('submit', (e) => {
        e.preventDefault();
        mensagem.textContent = '';

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const biografia = document.getElementById('biografia');

        if (nome.value.trim().length < 3) {
            mensagem.textContent = 'Digite um nome com pelo menos 3 letras.';
            return;
        }
        if (!email.value.includes('@')) {
            mensagem.textContent = 'Digite um e-mail válido.';
            return;
        }
        if (biografia.value.trim().length < 5) {
            mensagem.textContent = 'Escreva um pouco sobre você.';
            return;
        }

        mensagem.textContent = 'Perfil salvo com sucesso!';
        formPerfil.reset();
    });
}

