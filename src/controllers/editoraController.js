import editoraRepository from "../repositories/editoraRepository.js";
import editoraService from "../services/editoraService.js";
import Editora from "../models/Editora.js";

const editoraController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await editoraService.recuperarEditoras();

            res.status(200).json({
                message: "Editoras recuperadas com sucesso",
                data: resultado
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar editoras",
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const editoraId = Number(req.params.id);

        try {
            const editora = await editoraService.recuperarEditoraPorId(editoraId);

            if (!editora) {
                return res.status(404).json({
                    message: "Editora não encontrada"
                });
            }

            res.status(200).json({
                message: "Editora recuperada com sucesso",
                data: editora
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar editora",
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const editoraId = Number(req.params.id);

        try {
            const resultado = await editoraService.removerEditora(editoraId);

            if(resultado.affectedRows === 0) {
                throw new Error("Editora não encontrada");
            }

            res.status(200).json({
                message: "Editora removida com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover editora",
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome_social, cnpj} = req.body;

        // const hashedPassword = await userService.hashPassword(password);

        const editora = new Editora(nome_social, cnpj);

        try {
            // validação simples para garantir que nome e cnpj não estejam vazios
            if (nome_social.trim() === "" || cnpj.trim() === "") {
                return res.status(400).json({
                    message: "Nome social e CNPJ são obrigatórios"
                });
            }

            const resultado = await editoraService.criarEditora(editora);

            res.status(201).json({
                message: "Editora criada com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar editora",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const editoraId = Number(req.params.id);
        const { nome_social, cnpj } = req.body;

        const editora = new Editora(nome_social, cnpj, editoraId);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome_social.trim() === "" || cnpj.trim() === "") {
                return res.status(400).json({
                    message: "Nome social e CNPJ são obrigatórios"
                });
            }

            const resultado = await editoraService.atualizarEditora(editora);

            if (resultado.affectedRows === 0) {
                throw new Error("Editora não encontrada");
            }

            res.status(200).json({
                message: "Editora atualizada com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar editora",
                error: error.message
            });
        }
    }
};

export default editoraController;