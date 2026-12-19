import 'dotenv/config';
import express from 'express';
import mysql from 'mysql2/promise';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import autorRoutes from './routes/autorRoutes.js';
import editoraRoutes from './routes/editoraRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import emprestimoRoutes from './routes/emprestimoRoutes.js';

const port = 3000;

const app = express();
	
app.use(express.json());
app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/autor', autorRoutes);
app.use('/editora', editoraRoutes);
app.use('/cliente', clienteRoutes);
app.use('/emprestimo', emprestimoRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
