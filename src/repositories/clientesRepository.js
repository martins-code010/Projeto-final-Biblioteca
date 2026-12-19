import pool from '../configs/Database.js';

const clientesRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, email, telefone FROM cliente ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },
    selecionarPorId: async (clienteId) => {
        const sql = 'SELECT id, nome, email, telefone FROM cliente WHERE id = ?;';
        const rows = await pool.execute(sql, [clienteId]);
        return rows[0];
    },
    selecionarPorEmail: async (email) => {
        const sql = 'SELECT id, nome, email, telefone FROM cliente WHERE email = ?;';
        const rows = await pool.execute(sql, [email]);
        return rows[0][0];
    },
    deletar: async (clienteId) => {
        const sql = 'DELETE FROM cliente WHERE id = ?;';
        const resultado = await pool.execute(sql, [clienteId]);
        return resultado[0];
    },
    criar: async (nome, email, telefone) => {
        const sql = 'INSERT INTO cliente (nome, email, telefone) VALUES (?, ?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), email.trim().toLowerCase(), telefone]);
        return resultado[0];
    },
    atualizar: async (clienteId, nome, email, telefone) => {
        const sql = 'UPDATE cliente SET nome = ?, email = ?, telefone = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), email.trim().toLowerCase(), telefone, clienteId]);
        return resultado[0];
    }
}

export default clientesRepository;