import pool from '../configs/Database.js';

const emprestimoRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, ddmmaaaa FROM emprestimo ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (emprestimoId) => {
        const sql = 'SELECT id, ddmmaaaa FROM emprestimo WHERE id = ?;';
        const rows = await pool.execute(sql, [emprestimoId]);
        return rows[0];
    },
    selecionarPorDdmmaaaa: async (ddmmaaaa) => {
        const sql = 'SELECT id, ddmmaaaa FROM emprestimo WHERE ddmmaaaa = ?;';
        const rows = await pool.execute(sql, [ddmmaaaa]);
        return rows[0][0];
    },
    deletar: async (emprestimoId) => {
        const sql = 'DELETE FROM emprestimo WHERE id = ?;';
        const resultado = await pool.execute(sql, [emprestimoId]);
        return resultado[0];
    },
    criar: async (ddmmaaaa) => {
        const sql = 'INSERT INTO emprestimo (ddmmaaaa) VALUES (?);';
        const resultado = await pool.execute(sql, [ddmmaaaa]);
        return resultado[0];
    },
    atualizar: async (ddmmaaaa, emprestimoId) => {
        const sql = 'UPDATE emprestimo SET ddmmaaaa = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [ddmmaaaa, emprestimoId]);
        return resultado[0];
    }
}

export default emprestimoRepository;