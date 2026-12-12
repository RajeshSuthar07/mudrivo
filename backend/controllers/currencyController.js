import { SUPPORTED_CURRENCIES } from '../config/currencies.js';
import { getRate, getHistory } from '../services/frankfurterService.js';

export const listCurrencies = (req, res) => {
  res.json({ currencies: SUPPORTED_CURRENCIES });
};

export async function rate(req, res, next) {
  try {
    const { from, to, date } = req.valid;
    res.json(await getRate(from, to, date));
  } catch (err) {
    next(err);
  }
}

export async function history(req, res, next) {
  try {
    const { from, to, days } = req.valid;
    res.json(await getHistory(from, to, days));
  } catch (err) {
    next(err);
  }
}
