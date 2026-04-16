let clienteId = localStorage.getItem("clienteId");

function carregarCliente() {

    let clienteId = parseInt(localStorage.getItem("clienteId")); 

    let cliente = alasql(
        'SELECT * FROM clientes WHERE id=?',
        [clienteId]
    )[0];

    let div = document.getElementById("dadosCliente");

    if (!cliente || !div) {
        console.log("Cliente não encontrado", clienteId);
        return;
    }

    div.innerHTML = `
    <table class="table table-bordered">
        <thead class="table-primary">
            <tr>
                <th colspan="2">${cliente.nome}</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><strong>CPF</strong></td>
                <td>${cliente.cpf}</td>
            </tr>
            <tr>
                <td><strong>Data Nascimento</strong></td>
                <td>${cliente.dataNascimento}</td>
            </tr>
            <tr>
                <td><strong>Telefone</strong></td>
                <td>${cliente.telefone}</td>
            </tr>
            <tr>
                <td><strong>Celular</strong></td>
                <td>${cliente.celular}</td>
            </tr>
        </tbody>
    </table>
`;
}

function listarEnderecos() {
    let clienteId = localStorage.getItem("clienteId");
    let enderecos =
        alasql(
            'SELECT * FROM enderecos WHERE clienteId=?',
            [clienteId]
        );

    let tabela =
        document.getElementById("listaEnderecos");

    if (!tabela) return;

    tabela.innerHTML = "";

    if (enderecos.length === 0) {

        tabela.innerHTML =
            `
        <tr>
            <td colspan="7">
                Nenhum endereço cadastrado
            </td>
        </tr>
        `;

        return;

    }

    enderecos.forEach(endereco => {

            tabela.innerHTML += `
        <tr class="${endereco.principal ? 'table-success' : ''}">
            <td>${endereco.cep}</td>
            <td>${endereco.rua}</td>
            <td>${endereco.bairro}</td>
            <td>${endereco.cidade}</td>
            <td>${endereco.estado}</td>
            <td>${endereco.pais}</td>
            <td>
                <input 
                    type="radio" 
                    name="enderecoPrincipal"
                    ${endereco.principal ? 'checked' : ''}
                    onchange="definirPrincipal(${endereco.id})"
                >
            </td>
        </tr>
        `;
    });
}

function voltarLista() {

    window.location.href =
        "index.html";

}

function novoEndereco() {
    window.location.href = "CriarEnderecos.html";
}

function definirPrincipal(enderecoId) {

    let clienteId = localStorage.getItem("clienteId");

    alasql(
        'UPDATE enderecos SET principal = false WHERE clienteId=?',
        [clienteId]
    );

    alasql(
        'UPDATE enderecos SET principal = true WHERE id=?',
        [enderecoId]
    );

    listarEnderecos();
}

window.onload = function () {
    carregarCliente();
    listarEnderecos();
};


