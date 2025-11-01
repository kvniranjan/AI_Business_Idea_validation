import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-10-29.clover',
  typescript: true,
});

export const CREDIT_PACKAGES = {
  single: {
    credits: 1,
    price: 1000, // $10 in cents
    priceId: process.env.STRIPE_PRICE_ID_SINGLE!,
    name: 'Single Report',
  },
  pack5: {
    credits: 5,
    price: 4000, // $40 (20% discount)
    priceId: process.env.STRIPE_PRICE_ID_PACK5!,
    name: '5 Reports Pack',
  },
} as const;

export type PackageType = keyof typeof CREDIT_PACKAGES;
