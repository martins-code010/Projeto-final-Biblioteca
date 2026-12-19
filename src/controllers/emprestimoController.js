import emprestimoRepository from "../repositories/emprestimoRepository.js";
import emprestimoService from "../services/emprestimoService.js";
import Emprestimo from "../models/Emprestimo.js";

const emprestimoController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await emprestimoService.recuperarEmprestimos();

            res.status(200).json({
                message: "Emprestimos recuperados com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar emprestimos",
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const emprestimoId = Number(req.params.id);

        try {
            const emprestimo = await emprestimoService.recuperarEmprestimoPorId(emprestimoId);

            if (!emprestimo) {
                return res.status(404).json({
                    message: "Emprestimo não encontrado"
                });
            }

            res.status(200).json({
                message: "Emprestimo recuperado com sucesso",
                data: emprestimo
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar emprestimo",
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const emprestimoId = Number(req.params.id);

        try {
            const resultado = await emprestimoService.removerEmprestimo(emprestimoId);

            if(resultado.affectedRows === 0) {
                throw new Error("Emprestimo não encontrado");
            }

            res.status(200).json({
                message: "Emprestimo removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover emprestimo",
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { ddmmaaaa } = req.body;

        const emprestimo = new Emprestimo(ddmmaaaa);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (ddmmaaaa.trim() === "") {
                return res.status(400).json({
                    message: "Dia, mês e ano são obrigatórios"
                });
            }

            const resultado = await emprestimoService.criarEmprestimo(emprestimo);

            res.status(201).json({
                message: "Emprestimo criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar emprestimo",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const emprestimoId = Number(req.params.id);
        const { ddmmaaaa } = req.body;

        console.log(ddmmaaaa, emprestimoId);
        

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (ddmmaaaa === "" || !ddmmaaaa) {
                return res.status(400).json({
                    message: "Dia, mês e ano são obrigatórios"
                });
            }

            const resultado = await emprestimoService.atualizarEmprestimo(ddmmaaaa, emprestimoId);

            if (resultado.affectedRows === 0) {
                throw new Error("Emprestimo não encontrado");
            }

            res.status(200).json({
                message: "Emprestimo atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar emprestimo",
                error: error.message
            });
        }
    }
};

export default emprestimoController;