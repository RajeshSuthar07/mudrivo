import { Router } from 'express';
import { listCurrencies, rate, history } from '../controllers/currencyController.js';
import { validateQuery, rateQuery, historyQuery } from '../middleware/validate.js';

const router = Router();
router.get('/currencies', listCurrencies);
router.get('/rate', validateQuery(rateQuery), rate);
router.get('/history', validateQuery(historyQuery), history);
export default router;
