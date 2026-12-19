class Emprestimo {

    #id;
    #ddmmaaaa;

    constructor(ddmmaaaa, id = null) {
        this.#id = id;
        this.#ddmmaaaa = ddmmaaaa
    }

    // Getters
    get id() {
        return this.#id;
    }

    get ddmmaaaa() {
        return this.#ddmmaaaa;
    }

    // Setters
    set ddmmaaaa(newDdmmaaaa) {
        this.#ddmmaaaa = newDdmmaaaa;
    }

}

export default Emprestimo;