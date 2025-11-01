'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2 } from 'lucide-react';

export function ValidationForm({ creditsRemaining }: { creditsRemaining: number }) {
  const [ideaDescription, setIdeaDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ideaDescription }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 402) {
          router.push('/pricing');
          return;
        }
        throw new Error(data.error || 'Failed to generate report');
      }

      router.push(`/dashboard/reports/${data.reportId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const charCount = ideaDescription.length;
  const isValid = charCount >= 50 && charCount <= 2000;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {creditsRemaining === 0 && (
        <Alert>
          <AlertDescription>
            You&apos;re out of credits. <a href="/pricing" className="underline">Purchase more</a> to continue.
          </AlertDescription>
        </Alert>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div>
        <label htmlFor="idea" className="block text-sm font-medium mb-2">
          Describe Your Business Idea
        </label>
        <Textarea
          id="idea"
          value={ideaDescription}
          onChange={(e) => setIdeaDescription(e.target.value)}
          placeholder="Example: A mobile app that connects freelance dog walkers with busy pet owners in urban areas. Users can book walks on-demand or schedule recurring walks, track their dog's activity in real-time via GPS, and rate walkers after each service..."
          className="min-h-[200px]"
          disabled={isLoading || creditsRemaining === 0}
        />
        <p className="text-sm text-muted-foreground mt-2">
          {charCount}/2000 characters {!isValid && charCount > 0 && '(minimum 50 characters)'}
        </p>
      </div>

      <Button
        type="submit"
        disabled={!isValid || isLoading || creditsRemaining === 0}
        className="w-full"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating Report...
          </>
        ) : (
          `Generate Validation Report (${creditsRemaining} credit${creditsRemaining === 1 ? '' : 's'} remaining)`
        )}
      </Button>
    </form>
  );
}
