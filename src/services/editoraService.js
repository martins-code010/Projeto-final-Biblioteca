import bcrypt from "bcrypt";
import editoraRepository from "../repositories/editoraRepository.js";   

const editoraService = {
    recuperarEditoras: async (req, res) => {
        try {
            const resultado = await editoraRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar editoras: " + error.message);
        }
    },
    recuperarEditoraPorId: async (editoraId) => {
        try {
            const resultado = await editoraRepository.selecionarPorId(editoraId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar editora por ID: " + error.message);
        }
    },
    recuperarPorNomeSocial: async (nome_social) => {
        try {
            const resultado = await editoraRepository.selecionarPorNomeSocial(nome_social);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar editora por nome social: " + error.message);
        }
    },
    removerEditora: async (EditoraId) => {
        try {
            const resultado = await editoraRepository.deletar(EditoraId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover editora: " + error.message);
        }
    },
    criarEditora: async (editora) => {
        try {
            const resultado = await editoraRepository.criar(editora.nome_social, editora.cnpj);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar editora: " + error.message);
        }
    },
    atualizarEditora: async (editora) => {
        try {
            const resultado = await editoraRepository.atualizar(editora.id, editora.nome_social, editora.cnpj);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar editora: " + error.message);
        }
    },
}

export default editoraService;