import { Router } from 'express';
import emprestimoController from '../controllers/emprestimoController.js';

const emprestimoRoutes = Router();

emprestimoRoutes.post('/', emprestimoController.criar);
emprestimoRoutes.put('/:id', emprestimoController.atualizar);
emprestimoRoutes.delete('/:id', emprestimoController.deletar);
emprestimoRoutes.get('/', emprestimoController.selecionar);
emprestimoRoutes.get('/:id', emprestimoController.selecionarPorId);

export default emprestimoRoutes;