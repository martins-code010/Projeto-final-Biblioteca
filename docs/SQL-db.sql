CREATE DATABASE bibliotecafinal;

USE bibliotecafinal;

CREATE TABLE editora(
id INT PRIMARY KEY AUTO_INCREMENT,
nome_social VARCHAR(50) NOT NULL,
cnpj CHAR(14) NOT NULL
);

CREATE TABLE autor(
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(50) NOT NULL,
bibliografia VARCHAR(500)
);

CREATE TABLE cliente(
id INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(50) NOT NULL,
email VARCHAR(50) NOT NULL,
telefone VARCHAR(25)
);

CREATE TABLE livro(
id INT PRIMARY KEY AUTO_INCREMENT,
titulo VARCHAR(50) NOT NULL,
sinopse VARCHAR(500),
publicacao DATE,
id_editora int,
id_autor int,

FOREIGN KEY (id_editora)
REFERENCES editora(id),

FOREIGN KEY (id_autor)
REFERENCES autor(id)
);

CREATE TABLE emprestimo(
id INT PRIMARY KEY AUTO_INCREMENT,
ddmmaaaa VARCHAR(50) NOT NULL,
id_livro int,
id_cliente int,

FOREIGN KEY (id_livro)
REFERENCES livro(id),

FOREIGN KEY (id_cliente)
REFERENCES cliente(id)
);

CREATE TABLE users (
	id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(30) NOT NULL,
	email VARCHAR(50) NOT NULL UNIQUE,
	password VARCHAR(1000) NOT NULL
)

-- SELECT * FROM cliente;
-- SELECT * FROM livro;
-- SELECT * FROM autor;
-- SELECT * FROM editora;
-- SELECT * FROM emprestimo;
-- SELECT * FROM users;
