import { db } from './index';
import { users, validationReports, purchases } from './schema';
import { eq, desc, sql } from 'drizzle-orm';

// User operations
export async function getUserByClerkId(clerkId: string) {
  const [user] = await db.select().from(users).where(eq(users.clerkId, clerkId)).limit(1);
  return user;
}

export async function createUser(data: {
  clerkId: string;
  email: string;
  name?: string;
  imageUrl?: string;
}) {
  const [user] = await db.insert(users).values(data).returning();
  return user;
}

export async function updateUserCredits(userId: string, creditsToAdd: number) {
  const [user] = await db
    .update(users)
    .set({
      creditsRemaining: sql`${users.creditsRemaining} + ${creditsToAdd}`,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId))
    .returning();
  return user;
}

export async function decrementUserCredits(userId: string) {
  const [user] = await db
    .update(users)
    .set({
      creditsRemaining: sql`${users.creditsRemaining} - 1`,
      totalCreditsUsed: sql`${users.totalCreditsUsed} + 1`,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId))
    .returning();
  return user;
}

// Report operations
export async function createReport(data: {
  userId: string;
  ideaDescription: string;
  report: any;
  status: string;
  tokensUsed?: number;
  processingTimeMs?: number;
  errorMessage?: string;
}) {
  const [report] = await db.insert(validationReports).values(data).returning();
  return report;
}

export async function getReportById(reportId: string) {
  const [report] = await db
    .select()
    .from(validationReports)
    .where(eq(validationReports.id, reportId))
    .limit(1);
  return report;
}

export async function getUserReports(userId: string) {
  return db
    .select()
    .from(validationReports)
    .where(eq(validationReports.userId, userId))
    .orderBy(desc(validationReports.createdAt));
}

// Purchase operations
export async function createPurchase(data: {
  userId: string;
  stripePaymentIntentId: string;
  stripeCheckoutSessionId?: string;
  amount: number;
  credits: number;
  status: string;
}) {
  const [purchase] = await db.insert(purchases).values(data).returning();
  return purchase;
}
