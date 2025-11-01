'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PricingPage() {
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handlePurchase = async (packageType: 'single' | 'pack5') => {
    if (!isSignedIn) {
      router.push('/sign-up');
      return;
    }

    setIsLoading(packageType);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageType }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-muted-foreground">
          Pay only for what you use. No subscriptions, no hidden fees.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free */}
        <Card className="p-6">
          <h3 className="text-2xl font-bold mb-2">Free Trial</h3>
          <div className="text-4xl font-bold mb-6">
            $0
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>1 free validation report</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Full AI analysis</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>PDF export</span>
            </li>
          </ul>
          <Button
            className="w-full"
            variant="outline"
            onClick={() => router.push('/sign-up')}
          >
            Get Started Free
          </Button>
        </Card>

        {/* Single */}
        <Card className="p-6 border-primary">
          <h3 className="text-2xl font-bold mb-2">Single Report</h3>
          <div className="text-4xl font-bold mb-6">
            $10
            <span className="text-lg font-normal text-muted-foreground">/report</span>
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>1 validation report</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Comprehensive analysis</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>PDF export</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Lifetime access</span>
            </li>
          </ul>
          <Button
            className="w-full"
            onClick={() => handlePurchase('single')}
            disabled={isLoading === 'single'}
          >
            {isLoading === 'single' ? 'Loading...' : 'Buy Now'}
          </Button>
        </Card>

        {/* Pack */}
        <Card className="p-6">
          <div className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
            BEST VALUE
          </div>
          <h3 className="text-2xl font-bold mb-2">5-Pack</h3>
          <div className="text-4xl font-bold mb-2">
            $40
            <span className="text-lg font-normal text-muted-foreground">/pack</span>
          </div>
          <p className="text-sm text-muted-foreground mb-6">$8 per report (20% off)</p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>5 validation reports</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Save $10</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Never expires</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary mt-0.5" />
              <span>Perfect for multiple ideas</span>
            </li>
          </ul>
          <Button
            className="w-full"
            onClick={() => handlePurchase('pack5')}
            disabled={isLoading === 'pack5'}
          >
            {isLoading === 'pack5' ? 'Loading...' : 'Buy 5-Pack'}
          </Button>
        </Card>
      </div>
    </div>
  );
}
