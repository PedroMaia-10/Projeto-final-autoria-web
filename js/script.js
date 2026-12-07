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
    campo.setAttribute('aria-invalid', 'true');
    const erro = document.getElementById('erro-' + campo.id);
    if (erro) erro.textContent = mensagem;
}

function limparErros(form) {
    form.querySelectorAll('.invalido').forEach((c) => {
        c.classList.remove('invalido');
        c.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.erro').forEach((e) => { e.textContent = ''; });
}

document.querySelectorAll('.btn-analises').forEach((botao) => {
    botao.addEventListener('click', () => {
        window.location.href = 'reviews.html';
    });
});

function mostrarErro(campo, mensagem) {
    campo.classList.add('invalido');
    campo.setAttribute('aria-invalid', 'true');
    const erro = document.getElementById('erro-' + campo.id);
    if (erro) erro.textContent = mensagem;
}

function limparErros(form) {
    form.querySelectorAll('.invalido').forEach((c) => {
        c.classList.remove('invalido');
        c.removeAttribute('aria-invalid');
    });
    form.querySelectorAll('.erro').forEach((e) => { e.textContent = ''; });
}

(() => {
    document.querySelectorAll('.btn-analises').forEach((botao) => {
        botao.addEventListener('click', () => {
            window.location.href = 'reviews.html';
        });
    });

    const busca = document.getElementById('busca');
    const jogos = document.querySelectorAll('.cartao-catalogo');

    if (busca) {
        busca.addEventListener('input', () => {
            const pesquisa = busca.value.toLowerCase();
            jogos.forEach((jogo) => {
                const nome = jogo.querySelector('h3').textContent.toLowerCase();
                jogo.style.display = nome.includes(pesquisa) ? '' : 'none';
            });
        });
    }

    const formReview = document.getElementById('form-review');

    if (formReview) {
        const msgReview = document.getElementById('sucesso-review');
        const listaEnviadas = document.getElementById('lista-enviadas');
        let limpandoReview = false;

        formReview.addEventListener('submit', (e) => {
            e.preventDefault();
            limparErros(formReview);
            msgReview.hidden = true;

            const nome = document.getElementById('rev-nome');
            const email = document.getElementById('rev-email');
            const jogo = document.getElementById('rev-jogo');
            const nota = document.getElementById('rev-nota');
            const texto = document.getElementById('rev-texto');
            const rec = formReview.querySelector('input[name="recomenda"]:checked');
            let valido = true;

            if (nome.value.trim().length < 3) { mostrarErro(nome, 'Digite pelo menos 3 letras.'); valido = false; }
            if (!email.value.trim().includes('@')) { mostrarErro(email, 'Digite um e-mail válido, com @.'); valido = false; }
            if (jogo.value === '') { mostrarErro(jogo, 'Escolha um jogo.'); valido = false; }
            if (nota.value === '' || Number(nota.value) < 0 || Number(nota.value) > 10) { mostrarErro(nota, 'A nota deve ficar entre 0 e 10.'); valido = false; }
            if (!rec) { document.getElementById('erro-recomenda').textContent = 'Escolha uma opção.'; valido = false; }
            if (texto.value.trim().length < 10) { mostrarErro(texto, 'Escreva pelo menos 10 caracteres.'); valido = false; }
            if (!valido) return;

            if (listaEnviadas.querySelector('li').textContent.startsWith('Nenhuma')) listaEnviadas.textContent = '';
            const item = document.createElement('li');
            item.textContent = nome.value.trim() + ' avaliou ' + jogo.value + ' com nota ' + nota.value + '.';
            listaEnviadas.append(item);
            item.classList.add('animar-entrada');

            const nomeUsuario = nome.value.trim();
            limpandoReview = true;
            formReview.reset();
            limpandoReview = false;
            msgReview.hidden = false;
            msgReview.textContent = 'Avaliação enviada com sucesso! Obrigado, ' + nomeUsuario + '.';
        });

        formReview.addEventListener('reset', (e) => {
            if (!limpandoReview && !confirm('Deseja realmente limpar o formulário?')) { e.preventDefault(); return; }
            limparErros(formReview);
            msgReview.hidden = true;
        });
    }

    const formPost = document.getElementById('form-post');

    if (formPost) {
        const msgSucesso = document.getElementById('sucesso-post');
        const listaPosts = document.getElementById('lista-posts');
        const campoBusca = document.getElementById('pesquisa-post');
        let categoriaAtual = 'Todos';
        let limpandoAposEnvio = false;

        formPost.addEventListener('submit', (e) => {
            e.preventDefault();
            limparErros(formPost);
            msgSucesso.hidden = true;

            const nome = document.getElementById('nome-usuario');
            const email = document.getElementById('email-usuario');
            const horas = document.getElementById('horas-jogo');
            const texto = document.getElementById('texto-post');
            const categoria = document.getElementById('categoria-post');
            const tipo = formPost.querySelector('input[name="tipo"]:checked');
            const termos = document.getElementById('aceito-regras');
            let valido = true;

            if (nome.value.trim().length < 3) { mostrarErro(nome, 'Digite pelo menos 3 letras.'); valido = false; }
            if (!email.value.trim().includes('@') || email.value.trim().length < 5) { mostrarErro(email, 'Digite um e-mail válido, com @.'); valido = false; }
            if (horas.value === '' || Number(horas.value) < 0 || Number(horas.value) > 168) { mostrarErro(horas, 'Informe um valor entre 0 e 168.'); valido = false; }
            if (categoria.value === '') { mostrarErro(categoria, 'Escolha uma categoria.'); valido = false; }
            if (!tipo) { document.getElementById('erro-tipo').textContent = 'Escolha o tipo da publicação.'; valido = false; }
            if (texto.value.trim().length < 10) { mostrarErro(texto, 'Escreva pelo menos 10 caracteres.'); valido = false; }
            if (!termos.checked) { document.getElementById('erro-aceito-regras').textContent = 'É preciso aceitar as regras.'; valido = false; }
            if (!valido) return;

            criarPost(nome.value.trim(), categoria.value, tipo.value, texto.value.trim());
            limpandoAposEnvio = true;
            formPost.reset();
            limpandoAposEnvio = false;
            msgSucesso.hidden = false;
            msgSucesso.textContent = 'Publicação enviada com sucesso!';
        });

        function criarPost(nome, categoria, tipo, texto) {
            const novo = listaPosts.querySelector('li').cloneNode(true);
            novo.dataset.categoria = categoria;
            novo.querySelector('h3').textContent = nome;
            novo.querySelector('.post-topo span').textContent = categoria + ' · ' + tipo;
            novo.querySelector('.texto-post').textContent = texto;
            novo.querySelector('img').alt = 'Avatar de ' + nome;
            novo.querySelector('.curtir span').textContent = '0';
            novo.querySelector('.curtir').classList.remove('curtido');
            novo.querySelector('.lista-comentarios').textContent = '';
            const idUnico = 'coment-' + Date.now();
            novo.querySelector('.form-comentario input').id = idUnico;
            novo.querySelector('.form-comentario label').htmlFor = idUnico;
            novo.querySelector('.comentarios').hidden = true;
            listaPosts.prepend(novo);
            aplicarFiltros();
        }

        formPost.addEventListener('reset', (e) => {
            if (!limpandoAposEnvio && !confirm('Deseja realmente limpar o formulário?')) { e.preventDefault(); return; }
            limparErros(formPost);
            msgSucesso.hidden = true;
        });

        const dropdown = document.getElementById('dropdown-categoria');
        const botaoDropdown = dropdown.querySelector('.dropdown-botao');
        botaoDropdown.addEventListener('click', () => {
            const aberto = dropdown.classList.toggle('aberto');
            botaoDropdown.setAttribute('aria-expanded', aberto);
        });
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('aberto');
                botaoDropdown.setAttribute('aria-expanded', 'false');
            }
        });
        dropdown.querySelectorAll('.dropdown-menu button').forEach((b) => {
            b.addEventListener('click', () => {
                categoriaAtual = b.dataset.categoria;
                botaoDropdown.textContent = 'Categoria: ' + categoriaAtual + ' ▾';
                dropdown.classList.remove('aberto');
                aplicarFiltros();
            });
        });

        function aplicarFiltros() {
            const termo = campoBusca.value.trim().toLowerCase();
            listaPosts.querySelectorAll('li').forEach((post) => {
                const okCategoria = categoriaAtual === 'Todos' || post.dataset.categoria === categoriaAtual;
                post.hidden = !(okCategoria && post.textContent.toLowerCase().includes(termo));
            });
        }
        campoBusca.addEventListener('input', aplicarFiltros);

        listaPosts.addEventListener('click', (e) => {
            const curtir = e.target.closest('.curtir');
            if (curtir) {
                const contador = curtir.querySelector('span');
                const curtido = curtir.classList.toggle('curtido');
                contador.textContent = Number(contador.textContent) + (curtido ? 1 : -1);
                curtir.classList.remove('animar');
                void curtir.offsetWidth;
                curtir.classList.add('animar');
            }
            const comentar = e.target.closest('.mostrar-comentarios');
            if (comentar) {
                const area = comentar.closest('li').querySelector('.comentarios');
                area.hidden = !area.hidden;
            }
        });

        listaPosts.addEventListener('submit', (e) => {
            if (!e.target.classList.contains('form-comentario')) return;
            e.preventDefault();
            const input = e.target.querySelector('input');
            const erro = e.target.querySelector('.erro');
            const valor = input.value.trim();
            if (valor.length < 3) { input.classList.add('invalido'); erro.textContent = 'Comentário muito curto (mínimo 3).'; return; }
            input.classList.remove('invalido');
            erro.textContent = '';
            const p = document.createElement('p');
            p.textContent = valor;
            e.target.closest('.comentarios').querySelector('.lista-comentarios').append(p);
            input.value = '';
        });
    }
})();



// Página de Perfil

const formPerfil = document.getElementById('formPerfil');

if (formPerfil) {

    const mensagem = document.getElementById('mensagem');

    function validarPerfil(evento) {
        evento.preventDefault();

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const senha = document.getElementById('senha');
        const telefone = document.getElementById('telefone');
        const genero = document.getElementById('genero');
        const biografia = document.getElementById('biografia');
        const plataforma = formPerfil.querySelector('input[name="plataforma"]:checked');

        mensagem.textContent = '';

        if (nome.value.trim().length < 3) {
            mensagem.textContent = 'Digite um nome com pelo menos 3 letras.';
            return;
        }

        if (!email.validity.valid) {
            mensagem.textContent = 'Digite um e-mail válido.';
            return;
        }

        if (senha.value.length < 6) {
            mensagem.textContent = 'A senha deve ter pelo menos 6 caracteres.';
            return;
        }

        if (!telefone.validity.valid || telefone.value === '') {
            mensagem.textContent = 'Digite um telefone válido.';
            return;
        }

        if (genero.value === '') {
            mensagem.textContent = 'Escolha seu gênero favorito.';
            return;
        }

        if (!plataforma) {
            mensagem.textContent = 'Escolha uma plataforma.';
            return;
        }

        if (biografia.value.trim().length < 5) {
            mensagem.textContent = 'Escreva um pouco sobre você.';
            return;
        }

        mensagem.textContent = 'Perfil preenchido com sucesso!';
        formPerfil.reset();
    }

    formPerfil.addEventListener('submit', validarPerfil);

    formPerfil.addEventListener('reset', function(evento) {
        if (!confirm('Deseja limpar o formulário?')) {
            evento.preventDefault();
        }
    });
}
