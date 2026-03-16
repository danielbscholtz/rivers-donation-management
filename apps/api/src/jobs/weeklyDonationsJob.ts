import cron from 'node-cron';
import { prisma } from '../db/prisma.js';

export function startWeeklyDonationsJob() {
  cron.schedule('0 8 * * 1', async () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const total = await prisma.donation.aggregate({
      _sum: { amountCents: true },
      where: { donatedAt: { gte: oneWeekAgo } },
    });

    console.log('[jobs] weekly donations total (cents):', total._sum.amountCents ?? 0);
  });
}
