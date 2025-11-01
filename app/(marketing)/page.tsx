import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">IdeaValidator</div>
          <nav className="flex items-center gap-4">
            <Link href="/pricing" className="text-sm hover:underline">
              Pricing
            </Link>
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-4" variant="secondary">
          Powered by GPT-4o
        </Badge>
        <h1 className="text-5xl font-bold mb-6">
          Validate Your Business Idea
          <br />
          <span className="text-primary">In 30 Seconds</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get professional-quality validation reports powered by AI.
          Understand market potential, identify risks, and get actionable next steps.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/sign-up">
            <Button size="lg">
              Start Free Report
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline">
              View Pricing
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why IdeaValidator?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-6">
            <Zap className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-muted-foreground">
              Get comprehensive validation reports in under 30 seconds.
              No waiting, no delays.
            </p>
          </Card>
          <Card className="p-6">
            <Shield className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Expert Analysis</h3>
            <p className="text-muted-foreground">
              Powered by GPT-4o, trained on thousands of successful startups
              and business frameworks.
            </p>
          </Card>
          <Card className="p-6">
            <TrendingUp className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Actionable Insights</h3>
            <p className="text-muted-foreground">
              Get specific next steps, market sizing, pricing recommendations,
              and risk mitigation strategies.
            </p>
          </Card>
        </div>
      </section>

      {/* What You Get */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            What's Included in Every Report
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              'Problem-solution fit analysis',
              'Market size and opportunity assessment',
              'Competitive landscape overview',
              'Revenue model recommendations',
              'Go-to-market strategy',
              'Risk assessment and mitigation',
              'Financial projections',
              'Actionable next steps',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Validate Your Idea?
        </h2>
        <p className="text-xl text-muted-foreground mb-8">
          Start with one free report. No credit card required.
        </p>
        <Link href="/sign-up">
          <Button size="lg">
            Get Started Free
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          © 2025 IdeaValidator. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
