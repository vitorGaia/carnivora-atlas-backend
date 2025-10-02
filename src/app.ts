import express, { Request, Response } from 'express';
import mainRouter from './routes';
import errorHandler from './middlewares/errorHandler.middleware';

const app = express();

app.use(express.json());

app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

// Conecta o roteador principal à aplicação sob o prefixo /api
app.use('/api', mainRouter);

// O middleware de erro deve ser o último a ser registrado
app.use(errorHandler);

export default app;
