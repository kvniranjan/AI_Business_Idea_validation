import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateValidationReport } from '@/lib/ai/openai';
import { getUserByClerkId, createReport, decrementUserCredits } from '@/lib/db/queries';

const RequestSchema = z.object({
  ideaDescription: z.string().min(50, 'Please provide at least 50 characters').max(2000, 'Maximum 2000 characters'),
});

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    // 1. Check authentication
    const { userId: clerkId } = await auth();

    if (!clerkId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Validate request body
    const body = await req.json();
    const validation = RequestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { ideaDescription } = validation.data;

    // 3. Get user from database
    const user = await getUserByClerkId(clerkId);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // 4. Check credits
    if (user.creditsRemaining < 1) {
      return NextResponse.json(
        {
          error: 'Insufficient credits',
          creditsRemaining: 0,
        },
        { status: 402 }
      );
    }

    // 5. Generate AI report
    let report;
    let tokensUsed = 0;

    try {
      const result = await generateValidationReport(ideaDescription);
      report = result.report;
      tokensUsed = result.tokensUsed;
    } catch (error) {
      console.error('AI generation error:', error);

      // Save failed attempt
      await createReport({
        userId: user.id,
        ideaDescription,
        report: {},
        status: 'failed',
        errorMessage: error instanceof Error ? error.message : 'Unknown error',
        processingTimeMs: Date.now() - startTime,
      });

      return NextResponse.json(
        { error: 'Failed to generate report. Please try again.' },
        { status: 500 }
      );
    }

    // 6. Save report and deduct credit
    const reportRecord = await createReport({
      userId: user.id,
      ideaDescription,
      report,
      status: 'completed',
      tokensUsed,
      processingTimeMs: Date.now() - startTime,
    });

    await decrementUserCredits(user.id);

    // 7. Return response
    return NextResponse.json({
      reportId: reportRecord.id,
      report,
      creditsRemaining: user.creditsRemaining - 1,
      processingTime: Date.now() - startTime,
    });

  } catch (error) {
    console.error('Validation API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
