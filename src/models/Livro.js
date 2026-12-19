class Livro {

    #id;
    #titulo;
    #sinopse;
    #publicacao;
    #id_autor;
    #id_editora;

    constructor(titulo, sinopse, publicacao, id_autor, id_editora, id = null) {
        this.#id = id;
        this.#titulo = titulo;
        this.#sinopse = sinopse;
        this.#publicacao = publicacao;
        this.#id_autor = id_autor;
        this.#id_editora = id_editora;
    }

    // Getters
    get id() {
        return this.#id;
    }

    get titulo() {
        return this.#titulo;
    }

    get sinopse() {
        return this.#sinopse;
    }

    get publicacao() {
        return this.#publicacao;
    }

    get id_autor() {
        return this.#id_autor;
    }

    get id_editora() {
        return this.#id_editora;
    }
    
// Setters
    set titulo(newTitulo) {
        this.#titulo = newTitulo;
    }

    set sinopse(newSinopse) {
        this.#sinopse = newSinopse;
    }

        set publicacao(newPublicacao) {
        this.#publicacao = newPublicacao;
    }

        set id_autor(newId_autor) {
        this.#id_autor = newId_autor;
    }

        set id_editora(newId_editora) {
        this.#id_editora = newId_editora;
    }

}

export default Livro;