class Autor {

    #id;
    #nome;
    #bibliografia;

    constructor(nome, bibliografia, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#bibliografia = bibliografia;
    }

    // Getters
    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get bibliografia() {
        return this.#bibliografia;
    }

    // Setters
    set nome(newNome) {
        this.#nome = newNome;
    }

    set email(newBibliografia) {
        this.#bibliografia = newBibliografia;
    }
}

export default Autor;