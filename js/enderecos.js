let clienteId = localStorage.getItem("clienteId");

if (!clienteId) {
    alert("Cliente não selecionado");
    window.location.href = "clientes.html";
}

function salvarEndereco() {

    let cep = document.getElementById("cep").value;
    let rua = document.getElementById("rua").value;
    let bairro = document.getElementById("bairro").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;
    let pais = document.getElementById("pais").value;

    if (!cep || !rua || !cidade) {
        alert("Preencha os campos obrigatórios");
        return;
    }

    alasql(
        `INSERT INTO enderecos
        (cep, rua, bairro, cidade, estado, pais, clienteId, principal)
        VALUES (?,?,?,?,?,?,?,?)`,
        [cep, rua, bairro, cidade, estado, pais, clienteId, false]
    );

    alert("Endereço cadastrado com sucesso!");

    limparFormulario();
}

function limparFormulario() {
    document.getElementById("cep").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("pais").value = "";
}

function voltarClientes() {
    window.location.href = "Index.html";
}