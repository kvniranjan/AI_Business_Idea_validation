import { pgTable, text, timestamp, integer, jsonb, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  clerkId: text('clerk_id').notNull().unique(),
  email: text('email').notNull().unique(),
  name: text('name'),
  imageUrl: text('image_url'),

  // Credits
  creditsRemaining: integer('credits_remaining').default(1).notNull(),
  totalCreditsUsed: integer('total_credits_used').default(0).notNull(),

  // Stripe
  stripeCustomerId: text('stripe_customer_id'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const validationReports = pgTable('validation_reports', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),

  // Input
  ideaDescription: text('idea_description').notNull(),

  // Output (JSON structure)
  report: jsonb('report').notNull(),

  // Metadata
  status: text('status').default('completed').notNull(), // processing, completed, failed
  tokensUsed: integer('tokens_used'),
  processingTimeMs: integer('processing_time_ms'),
  errorMessage: text('error_message'),

  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const purchases = pgTable('purchases', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),

  stripePaymentIntentId: text('stripe_payment_intent_id').notNull().unique(),
  stripeCheckoutSessionId: text('stripe_checkout_session_id').unique(),

  amount: integer('amount').notNull(), // in cents
  credits: integer('credits').notNull(),
  status: text('status').notNull(), // succeeded, pending, failed

  createdAt: timestamp('created_at').defaultNow().notNull(),
});
