import type { Express, Request, Response } from 'express';
import type { DonationInput } from '@rivers/shared';
import { donationsRepository } from '../db/donations.repository.js';

export function registerDonationRoutes(app: Express) {
  app.get('/donations', async (_req: Request, res: Response) => {
    const donations = await donationsRepository.listRecent();
    res.json({ data: donations });
  });

  app.post('/donations', async (req: Request<unknown, unknown, DonationInput>, res: Response) => {
    const donation = await donationsRepository.create(req.body);
    res.status(201).json({ data: donation });
  });
}
