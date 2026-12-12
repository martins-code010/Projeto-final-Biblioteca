import pool from '../configs/Database.js';

const editoraRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome_social, cnpj FROM editora ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (editoraId) => {
        const sql = 'SELECT id, nome_social, cnpj FROM users WHERE id = ?;';
        const rows = await pool.execute(sql, [editoraId]);
        return rows[0];
    },
    selecionarPorNomeSocial: async (nome_social) => {
        const sql = 'SELECT id, nome_social, cnpj FROM editora WHERE nome_social = ?;';
        const rows = await pool.execute(sql, [nome_social]);
        return rows[0][0];
    },
    deletar: async (editoraId) => {
        const sql = 'DELETE FROM editora WHERE id = ?;';
        const resultado = await pool.execute(sql, [editoraId]);
        return resultado[0];
    },
    criar: async (nome_social, cnpj) => {
        const sql = 'INSERT INTO editora (nome_social, cnpj) VALUES (?, ?);';
        const resultado = await pool.execute(sql, [nome_social.trim(), cnpj.trim()]);
        return resultado[0];
    },
    atualizar: async (editoraId, nome_social, cnpj) => {
        const sql = 'UPDATE editora SET nome_social = ?, cnpj = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome_social.trim(), cnpj.trim(), editoraId]);
        return resultado[0];
    }
}

export default editoraRepository;