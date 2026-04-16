alasql('CREATE LOCALSTORAGE DATABASE IF NOT EXISTS banco');
alasql('ATTACH LOCALSTORAGE DATABASE banco');
alasql('USE banco');


alasql(`
CREATE TABLE IF NOT EXISTS usuarios (
    usuario STRING,
    senha STRING
)
`);

alasql(`
CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT,
    nome STRING,
    cpf STRING,
    dataNascimento STRING,
    telefone STRING,
    celular STRING,
    usuario STRING,
    PRIMARY KEY (id)
)
`);

alasql(`
CREATE TABLE IF NOT EXISTS enderecos (
    id INT AUTO_INCREMENT,
    cep STRING,
    rua STRING,
    bairro STRING,
    cidade STRING,
    estado STRING,
    pais STRING,
    clienteId INT,
    principal BOOLEAN,
    PRIMARY KEY (id)
)
`);


let existeAdmin1 =
    alasql(
        'SELECT * FROM usuarios WHERE usuario = "admin1"'
    );

if (existeAdmin1.length === 0) {

    alasql(
        'INSERT INTO usuarios (usuario, senha) VALUES (?,?)',
        ["admin1", "123"]
    );

}

let existeAdmin2 =
    alasql(
        'SELECT * FROM usuarios WHERE usuario = "admin2"'
    );

if (existeAdmin2.length === 0) {

    alasql(
        'INSERT INTO usuarios (usuario, senha) VALUES (?,?)',
        ["admin2", "123"]
    );

}