import bcrypt from "bcrypt";
import clientesRepository from "../repositories/clientesRepository.js";   

const clientesService = {
    recuperarClientes: async (req, res) => {
        try {
            const resultado = await clientesRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar o cliente: " + error.message);
        }
    },
    recuperarClientePorId: async (clienteId) => {
        try {
            const resultado = await clientesRepository.selecionarPorId(clienteId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar cliente por ID: " + error.message);
        }
    },
    recuperarClientePorEmail: async (email) => {
        try {
            const resultado = await clientesRepository.selecionarPorEmail(email);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar cliente por email: " + error.message);
        }
    },
    removerCliente: async (clienteId) => {
        try {
            const resultado = await clientesRepository.deletar(clienteId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover cliente: " + error.message);
        }
    },
    criarCliente: async (cliente) => {
        try {
            const resultado = await clientesRepository.criar(cliente.nome, cliente.email, cliente.telefone);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar cliente: " + error.message);
        }
    },
    atualizarCliente: async (cliente) => {
        try {
            const resultado = await clientesRepository.atualizar(cliente.id, cliente.nome, cliente.email, cliente.telefone);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar cliente: " + error.message);
        }
    },
}

export default clientesService;