import express from 'express';
import { config } from './config.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerDonationRoutes } from './routes/donations.js';
import { startWeeklyDonationsJob } from './jobs/weeklyDonationsJob.js';

const app = express();
app.use(express.json());

registerHealthRoutes(app);
registerDonationRoutes(app);
startWeeklyDonationsJob();

app.listen(config.port, () => {
  console.log(`[api] listening on port ${config.port}`);
});
