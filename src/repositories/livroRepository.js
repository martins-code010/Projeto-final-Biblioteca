import pool from '../configs/Database.js';

const livroRepository = {
    selecionar: async () => {
        const sql = 'SELECT id, nome, sinopse, autor e editora FROM livro ORDER BY id DESC;';
        const rows = await pool.execute(sql);
        return rows[0];
    },

    selecionarPorId: async (livroId) => {
        const sql = 'SELECT id, nome, sinopse, autor e editora FROM livro WHERE id = ?;';
        const rows = await pool.execute(sql, [livroId]);
        return rows[0];
    },
    
    selecionarPorNome: async (nome) => {
        const sql = 'SELECT id, nome, sinopse, autor e editora FROM livro WHERE = ?;';
        const rows = await pool.execute(sql, [nome]);
        return rows[0][0];
    },

    deletar: async (livroId) => {
        const sql = 'DELETE FROM livro WHERE id = ?;';
        const resultado = await pool.execute(sql, [livroId]);
        return resultado[0];
    },

    criar: async (nome, sinopse, publicacao, id_autor, id_editora) => {
        const sql = 'INSERT INTO livro (nome, sinopse, autor e editora) VALUES (?, ?);';
        const resultado = await pool.execute(sql, [nome.trim(), sinopse, publicacao, id_autor.trim(), id_editora.trim()]);
        return resultado[0];
    },

    atualizar: async (livroId, nome, sinopse, publicacao, id_autor, id_editora) => {
        const sql = 'UPDATE autor SET nome = ?, sinopse, autor e editora = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [nome.trim(), sinopse, publicacao, id_autor.trim(), id_editora.trim(), livroId]);
        return resultado[0];
    },
}

export default livroRepository; 