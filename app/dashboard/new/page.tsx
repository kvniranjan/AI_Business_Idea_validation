import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { getUserByClerkId } from '@/lib/db/queries';
import { ValidationForm } from '@/components/dashboard/validation-form';
import { Card } from '@/components/ui/card';

export default async function NewValidationPage() {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    redirect('/sign-in');
  }

  const user = await getUserByClerkId(clerkId);

  if (!user) {
    redirect('/sign-in');
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-2">New Validation Report</h1>
      <p className="text-muted-foreground mb-8">
        Describe your business idea in detail. The more context you provide,
        the better our AI can analyze and validate your concept.
      </p>

      <Card className="p-6">
        <ValidationForm creditsRemaining={user.creditsRemaining} />
      </Card>

      <div className="mt-8 p-4 bg-muted rounded-lg">
        <h3 className="font-semibold mb-2">Tips for best results:</h3>
        <ul className="text-sm space-y-1 text-muted-foreground">
          <li>• Describe the problem you&apos;re solving and who experiences it</li>
          <li>• Explain your solution and what makes it unique</li>
          <li>• Include target market and customer type if known</li>
          <li>• Mention any existing competitors or alternatives</li>
          <li>• Be specific but concise (50-500 words ideal)</li>
        </ul>
      </div>
    </div>
  );
}
