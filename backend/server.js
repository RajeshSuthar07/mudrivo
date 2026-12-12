// Local development server. On Vercel, api/index.js exports the same app instead.
import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Mudrivo API running on http://localhost:${env.port}`);
});
