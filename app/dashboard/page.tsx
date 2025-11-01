import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getUserByClerkId, getUserReports } from '@/lib/db/queries';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';

export default async function DashboardPage() {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    redirect('/sign-in');
  }

  const user = await getUserByClerkId(clerkId);

  if (!user) {
    redirect('/sign-in');
  }

  const reports = await getUserReports(user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            {user.creditsRemaining} credit{user.creditsRemaining === 1 ? '' : 's'} remaining
          </p>
        </div>
        <div className="flex gap-3">
          {user.creditsRemaining === 0 && (
            <Link href="/pricing">
              <Button variant="outline">Buy Credits</Button>
            </Link>
          )}
          <Link href="/dashboard/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Validation
            </Button>
          </Link>
        </div>
      </div>

      {reports.length === 0 ? (
        <Card className="p-12 text-center">
          <h2 className="text-xl font-semibold mb-2">No reports yet</h2>
          <p className="text-muted-foreground mb-6">
            Create your first validation report to get started
          </p>
          <Link href="/dashboard/new">
            <Button>Create First Report</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Link key={report.id} href={`/dashboard/reports/${report.id}`}>
              <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold line-clamp-2">
                    {(report.report as any).ideaTitle || 'Untitled'}
                  </h3>
                  <Badge variant={
                    report.status === 'completed' ? 'default' :
                    report.status === 'failed' ? 'destructive' : 'secondary'
                  }>
                    {report.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {report.ideaDescription}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(report.createdAt).toLocaleDateString()}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
