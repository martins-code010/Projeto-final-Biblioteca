class Cliente {

    #id;
    #nome;
    #email;
    #telefone;

    constructor(nome, email, telefone, id = null) {
        this.#id = id;
        this.#nome = nome;
        this.#email = email;
        this.#telefone = telefone;
    }

    // Getters
    get id() {
        return this.#id;
    }

    get nome() {
        return this.#nome;
    }

    get email() {
        return this.#email;
    }

    get telefone() {
        return this.#telefone;
    }

    // Setters
    set nome(newNome) {
        this.#nome = newNome;
    }

    set email(newEmail) {
        this.#email = newEmail;
    }

    set telefone(newTelefone) {
        this.#telefone = newTelefone;
    }

}

export default Cliente;