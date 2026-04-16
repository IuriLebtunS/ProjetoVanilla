
function login() {

    let usuario =
        document.getElementById("usuario").value.trim();

    let senha =
        document.getElementById("senha").value.trim();

    let resultado =
        alasql(
            'SELECT * FROM usuarios WHERE usuario=? AND senha=?',
            [usuario, senha]
        );

    if (resultado.length > 0) {

        localStorage.setItem(
            "usuarioLogado",
            usuario
        );

        window.location.href =
            "index.html";

    }

    else {

        alert("Usuário ou senha inválidos");

    }

}

function cadastrarUsuario() {

    let usuario =
        document.getElementById("novoUsuario").value;

    let senha =
        document.getElementById("novaSenha").value;

    if (!usuario || !senha) {

        alert("Preencha usuário e senha");
        return;

    }

    let existe =
        alasql(
            'SELECT * FROM usuarios WHERE usuario=?',
            [usuario]
        );

    if (existe.length > 0) {

        alert("Usuário já existe");
        return;

    }

    alasql(
        'INSERT INTO usuarios (usuario, senha) VALUES (?,?)',
        [usuario, senha]
    );

    alert("Usuário cadastrado");

}

function logout() {
    localStorage.removeItem("usuarioLogado");

    window.location.href = "login.html";
}

function exportarBanco() {

    let usuarios =
        alasql('SELECT * FROM usuarios');

    let clientes =
        alasql('SELECT * FROM clientes');

    let enderecos =
        alasql('SELECT * FROM enderecos');

    let banco = {

        usuarios: usuarios,
        clientes: clientes,
        enderecos: enderecos

    };

    let json =
        JSON.stringify(
            banco,
            null,
            2
        );

    let blob =
        new Blob(
            [json],
            { type: "application/json" }
        );

    let link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "banco.json";

    link.click();

}