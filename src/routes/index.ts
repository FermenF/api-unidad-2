import { Router } from 'express';
import { productRouter } from './product.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ success: true, message: 'API is healthy', data: { uptime: process.uptime() } });
});

router.use('/products', productRouter);

export { router as apiRouter };
