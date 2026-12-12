import pool from '../configs/Database.js';

const autorRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, bibliografia FROM autor ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },

    selecionarPorId: async (autorId) => {
        const sql = 'SELECT id, nome, bibliografia FROM autor WHERE id = ?;';
        const rows = await pool.execute(sql, [autorId]);
        return rows[0];
    },
    
    selecionarPorNome: async (nome) => {
        const sql = 'SELECT id, nome, bibliografia FROM autor WHERE = ?;';
        const rows = await pool.execute(sql, [nome]);
        return rows[0][0];
    },

    deletar: async (autorId) => {
        const sql = 'DELETE FROM autor WHERE id = ?;';
        const resultado = await pool.execute(sql, [autorId]);
        return resultado[0];
    },

    criar: async (nome, bibliografia) => {
        const sql = 'INSERT INTO autor (nome, bibliografia) VALUES (?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), bibliografia.trim().toLowerCase()]);
        return resultado[0];
    },

    atualizar: async (autorId, nome, bibliografia) => {
        const sql = 'UPDATE autor SET nome = ?, bibliografia = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), bibliografia.trim().toLowerCase(), autorId]);
        return resultado[0];
    },
}

export default autorRepository; 