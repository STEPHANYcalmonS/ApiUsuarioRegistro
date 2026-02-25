const URL_API = "https://localhost:7218/Usuario/getAll";

if (localStorage.getItem('usuarioLogado') !== 'true') {
    window.location.href = "index.html";
}

async function carregar() {
    try {
        const response = await fetch(URL_API);
        const lista = await response.json();

        const corpo = document.getElementById('tabelaCorpo');
        corpo.innerHTML = lista.map(u => `
            <tr>
                <td>${u.nome}</td>
                <td>${u.email}</td>
                <td>${u.cpf}</td>
            </tr>
        `).join('');
    } catch (err) {
        console.error(err);
    }
}

document.getElementById('btnSair').addEventListener('click', () => {
    localStorage.removeItem('usuarioLogado');
    window.location.href = "index.html";
});

carregar();