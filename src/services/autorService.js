import bcrypt from "bcrypt";
import autorRepository from "../repositories/autorRepository.js"; 

const autorService = {
    recuperarAutores: async (req, res) => {
        try {
            const resultado = await autorRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar Autores: " + error.message);
        }
    },

    recuperarAutorPorId: async (autorId) => {
        try {
            const resultado = await autorRepository.selecionarPorId(autorId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar autor por ID: " + error.message);
        }
    },

    recuperarAutorPorNome: async (Nome) => {
        try {
            const resultado = await autorRepository.selecionarPorEmail(Nome);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar autor por nome: " + error.message);
        }
    },

    removerAutor: async (autorId) => {
        try {
            const resultado = await autorRepository.deletar(autorId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover autor: " + error.message);
        }
    },

    criarAutor: async (autor) => {
        try {
            const resultado = await autorRepository.criar(autor.nome, autor.bibliografia);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar autor: " + error.message);
        }
    },

    atualizarAutor: async (autor) => {
        console.log(autor.id, autor.nome, autor.bibliografia);
        
        try {
            const resultado = await autorRepository.atualizar(autor.id, autor.nome, autor.bibliografia);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar autor: " + error.message);
        }
    },
}

export default autorService;