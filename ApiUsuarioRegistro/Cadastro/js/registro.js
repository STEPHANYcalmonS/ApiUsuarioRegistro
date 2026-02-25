const URL_API = "https://localhost:7218/Usuario/create";

document.getElementById('formularioRegistro').addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Capturar o perfil selecionado (Locador ou Locatário)
    // Buscamos o elemento que tem a classe 'ativa' e pegamos o texto do <h4>
    const elementoAtivo = document.querySelector('.opcao-perfil.ativa h4');
    const tipoUsuario = elementoAtivo ? elementoAtivo.innerText.toLowerCase() : "locatario";

    // 2. Montar o objeto exatamente como a API espera (CreateUserDTO)
    const dados = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value,
        cpf: document.getElementById('cpf').value,
        endereco: document.getElementById('endereco').value, // Novo campo
        tipoUsuario: tipoUsuario // Novo campo (locador ou locatario)
    };

    // 3. Validar se a senha e a confirmação são iguais (Opcional, mas recomendado)
    const confirmarSenha = document.getElementById('confirmar-senha').value;
    if (dados.senha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        return;
    }

    try {
        const response = await fetch(URL_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        if (response.ok) {
            alert("Usuário criado com sucesso!");
            // Redireciona para a tela de login que está na pasta ao lado
            window.location.href = "../Login/Index.html";
        } else {
            const txt = await response.text();
            alert("Erro ao cadastrar: " + txt);
        }
    } catch (err) {
        console.error(err);
        alert("Erro ao conectar com a API. Verifique se o Visual Studio está rodando!");
    }
});