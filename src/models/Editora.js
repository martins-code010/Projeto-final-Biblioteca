class Editora {

    #id;
    #nome_social;
    #cnpj;

    constructor(nome_social, cnpj, id = null) {
        this.#id = id;
        this.#nome_social = nome_social;
        this.#cnpj = cnpj;

    }

    // Getters
    get id() {
        return this.#id;
    }

    get nome_social() {
        return this.#nome_social;
    }

    get cnpj() {
        return this.#cnpj;
    }

    // get password() {
    //     return this.#password;
    // }

    // Setters
    set nome_social(newNome) {
        this.#nome_social = newNome;
    }

    set cnpj(newCnpj) {
        this.#cnpj = newCnpj;
    }

    // set password(newPassword) {
    //     this.#password = newPassword;
    // }

}

export default Editora;

