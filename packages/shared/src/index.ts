export enum IntegrationType {
  Stripe = 'STRIPE',
  QuickBooks = 'QUICKBOOKS',
  Salesforce = 'SALESFORCE',
}

export type DonationInput = {
  donorName: string;
  amountCents: number;
  source: IntegrationType | string;
  donatedAt: string;
  externalRef?: string;
};
