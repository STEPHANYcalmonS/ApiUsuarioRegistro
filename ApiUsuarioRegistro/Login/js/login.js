document.getElementById('formLogin').addEventListener('submit', async (e) => {
    // 1. Impede o refresh da página (mantém os dados na tela se houver erro)
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    console.log("Tentando logar com:", email);

    try {
        // ROTA CORRIGIDA: Removido o "/api" pois seu Controller está como [Route("[controller]")]
        const urlAPI = 'https://localhost:7218/Usuario/login';

        const resposta = await fetch(urlAPI, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                senha: senha
            })
        });

        if (resposta.ok) {
            // Opcional: Pegar dados do usuário para saudar na próxima página
            const dados = await resposta.json();
            console.log("Sucesso:", dados);

            alert('Login realizado com sucesso!');

            // REDIRECIONAMENTO: Sai da pasta Login e entra na Listagem
            window.location.href = '../Listagem/lista.html';
        } else {
            // Se cair aqui, a senha ou e-mail não batem no banco
            const erroTexto = await resposta.text();
            console.error("Erro da API:", erroTexto);
            alert('Falha no login: E-mail ou senha incorretos.');
        }

    } catch (error) {
        console.error('Erro de conexão:', error);
        alert('Não foi possível conectar à API. Verifique se o Visual Studio está rodando (F5).');
    }
});