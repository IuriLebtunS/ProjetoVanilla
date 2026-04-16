let usuario = localStorage.getItem("usuarioLogado");

if (!usuario) {
    window.location.href = "login.html";
}

function salvarCliente() {

    let cpf =
        document.getElementById("cpf").value;

    let usuarioLogado =
        localStorage.getItem("usuarioLogado");

    let existe =
        alasql(
            'SELECT * FROM clientes WHERE cpf=? AND usuario=?',
            [cpf, usuarioLogado]
        );

    if (existe.length > 0) {

        alert("CPF já cadastrado");
        return;

    }

    let nome =
        document.getElementById("nome").value;

    let dataNascimento =
        document.getElementById("dataNascimento").value;

    let telefone =
        document.getElementById("telefone").value;

    let celular =
        document.getElementById("celular").value;

    alasql(
        `INSERT INTO clientes
        (nome, cpf, dataNascimento, telefone, celular, usuario)
        VALUES (?,?,?,?,?,?)`,
        [
            nome,
            cpf,
            dataNascimento,
            telefone,
            celular,
            usuarioLogado
        ]
    );

    alert("Cliente cadastrado com sucesso");

    window.location.href =
        "Index.html";

}

function abrirNovoCliente() {

    window.location.href =
        "Clientes.html";

}


function listarClientes() {

    let clientes =
        alasql(
            'SELECT * FROM clientes'
        );

    let lista =
        document.getElementById("listaClientes");

    if (!lista) return;

    lista.innerHTML = "";

    if (clientes.length === 0) {

        lista.innerHTML =
            `
        <div>
            Nenhum cliente cadastrado ainda.
        </div>
        `;

        return;

    }

    clientes.forEach(cliente => {

        lista.innerHTML += `
            <div class="row border-bottom p-2 align-items-center">

                <div class="col-9">
                    <span class="text-muted">${cliente.nome}</span>
                </div>

                <div class="col-3 d-flex justify-content-end">
                    <button class="btn btn-primary btn-sm"
                        onclick="verCliente(${cliente.id})">
                        Detalhes
                    </button>
                </div>

            </div>`;

    });

}


function abrirEnderecos(id) {

    localStorage.setItem(
        "clienteId",
        id
    );

    window.location.href =
        "Enderecos.html";

}


function voltarLista() {

    window.location.href =
        "Index.html";

}

function verCliente(id) {

    localStorage.setItem(
        "clienteId",
        id
    );

    window.location.href =
        "DetalheEnderecos.html";

}


window.onload = function () {

    listarClientes();

};