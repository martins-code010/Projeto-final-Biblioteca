import clientesRepository from "../repositories/clientesRepository.js";
import clientesService from "../services/clientesService.js";
import Cliente from "../models/Cliente.js";

const clienteController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await clientesService.recuperarClientes();

            res.status(200).json({
                message: "Clientes recuperados com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar clientes",
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const clienteId = Number(req.params.id);

        try {
            const cliente = await clientesService.recuperarClientePorId(clienteId);

            if (!cliente) {
                return res.status(404).json({
                    message: "Cliente não encontrado"
                });
            }

            res.status(200).json({
                message: "Cliente recuperado com sucesso",
                data: cliente
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar cliente",
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const clienteId = Number(req.params.id);

        try {
            const resultado = await clientesService.removerCliente(clienteId);

            if(resultado.affectedRows === 0) {
                throw new Error("Cliente não encontrado");
            }

            res.status(200).json({
                message: "Cliente removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover cliente",
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, email, telefone } = req.body;

        const cliente = new Cliente(nome, email, telefone);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || email.trim() === "" || telefone.trim() === "") {
                return res.status(400).json({
                    message: "Nome, email e telefone são obrigatórios"
                });
            }

            const resultado = await clientesService.criarCliente(cliente);

            res.status(201).json({
                message: "Cliente criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar um cliente",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const clienteId = Number(req.params.id);
        const { nome, email, telefone } = req.body;

        const cliente = new Cliente(nome, email, telefone, clienteId);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || email.trim() === "" || telefone.trim() === "") {
                return res.status(400).json({
                    message: "Nome, email e telefone são obrigatórios"
                });
            }

            const resultado = await clientesService.atualizarCliente(cliente);

            if (resultado.affectedRows === 0) {
                throw new Error("Cliente não encontrado");
            }

            res.status(200).json({
                message: "Cliente atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar cliente",
                error: error.message
            });
        }
    }
};

export default clienteController;