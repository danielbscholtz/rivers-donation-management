import type { DonationInput } from '@rivers/shared';
import { prisma } from './prisma.js';

export const donationsRepository = {
  listRecent: () =>
    prisma.donation.findMany({
      orderBy: { donatedAt: 'desc' },
      take: 50,
    }),

  create: (input: DonationInput) =>
    prisma.donation.create({
      data: {
        donorName: input.donorName,
        amountCents: input.amountCents,
        source: input.source,
        donatedAt: new Date(input.donatedAt),
        externalRef: input.externalRef,
      },
    }),
};
