import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getUserByClerkId, getReportById } from '@/lib/db/queries';
import { ReportDisplay } from '@/components/dashboard/report-display';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    redirect('/sign-in');
  }

  const user = await getUserByClerkId(clerkId);

  if (!user) {
    redirect('/sign-in');
  }

  const { id } = await params;
  const report = await getReportById(id);

  if (!report) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>Report not found</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (report.userId !== user.id) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>You don&apos;t have permission to view this report</AlertDescription>
        </Alert>
      </div>
    );
  }

  if (report.status === 'failed') {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>
            This report failed to generate. Error: {report.errorMessage || 'Unknown error'}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <ReportDisplay
        report={report.report as any}
        ideaDescription={report.ideaDescription}
        reportId={report.id}
      />
    </div>
  );
}
