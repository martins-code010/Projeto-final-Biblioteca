import bcrypt from "bcrypt";
import emprestimoRepository from "../repositories/emprestimoRepository.js";   

const emprestimoService = {
    recuperarEmprestimos: async (req, res) => {
        try {
            const resultado = await emprestimoRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar emprestimo: " + error.message);
        }
    },
    recuperarEmprestimoPorId: async (emprestimoId) => {
        try {
            const resultado = await emprestimoRepository.selecionarPorId(emprestimoId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar emprestimo pelo ID: " + error.message);
        }
    },
    recuperarEmprestimoPorddmmaaaa: async (ddmmaaaa) => {
        try {
            const resultado = await emprestimoRepository.selecionarPorDdmmaaaa(ddmmaaaa);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar emprestimo por ddmmaaaa: " + error.message);
        }
    },
    removerEmprestimo: async (emprestimoId) => {
        try {
            const resultado = await emprestimoRepository.deletar(emprestimoId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover emprestimo: " + error.message);
        }
    },
    criarEmprestimo: async (emprestimo) => {
        try {
            const resultado = await emprestimoRepository.criar(emprestimo.ddmmaaaa);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar emprestimo: " + error.message);
        }
    },
    atualizarEmprestimo: async (ddmmaaaa, id) => {
        try {
            const resultado = await emprestimoRepository.atualizar(ddmmaaaa, id);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar emprestimo: " + error.message);
        }
    },
}

export default emprestimoService;