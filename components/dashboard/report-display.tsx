'use client';

import { ValidationReport } from '@/lib/ai/schemas';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ReportDisplayProps {
  report: ValidationReport;
  ideaDescription: string;
  reportId: string;
}

export function ReportDisplay({ report, ideaDescription }: ReportDisplayProps) {
  const handleDownloadPDF = async () => {
    // TODO: Implement PDF download
    alert('PDF download coming soon!');
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRecommendationBadge = () => {
    const variants: Record<typeof report.recommendation, 'default' | 'secondary' | 'outline' | 'destructive'> = {
      strong_pursue: 'default',
      pursue_with_modifications: 'secondary',
      needs_work: 'outline',
      pivot_recommended: 'destructive',
    };

    const labels: Record<typeof report.recommendation, string> = {
      strong_pursue: 'Strong Pursue',
      pursue_with_modifications: 'Pursue with Modifications',
      needs_work: 'Needs Work',
      pivot_recommended: 'Pivot Recommended',
    };

    return (
      <Badge variant={variants[report.recommendation]}>
        {labels[report.recommendation]}
      </Badge>
    );
  };

  const getTrendIcon = () => {
    if (report.marketAnalysis.marketTrend === 'growing') {
      return <TrendingUp className="h-4 w-4 text-green-600" />;
    } else if (report.marketAnalysis.marketTrend === 'declining') {
      return <TrendingDown className="h-4 w-4 text-red-600" />;
    }
    return <Minus className="h-4 w-4 text-yellow-600" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">{report.ideaTitle}</h1>
          <div className="flex items-center gap-2">
            {getRecommendationBadge()}
            <span className={`text-2xl font-bold ${getScoreColor(report.overallScore)}`}>
              {report.overallScore}/10
            </span>
          </div>
        </div>
        <Button onClick={handleDownloadPDF} variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Download PDF
        </Button>
      </div>

      {/* Original Idea */}
      <Card className="p-6 bg-muted">
        <h3 className="font-semibold mb-2">Your Idea</h3>
        <p className="text-sm">{ideaDescription}</p>
      </Card>

      {/* Recommendation */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-3">Overall Assessment</h2>
        <p className="text-muted-foreground">{report.reasoning}</p>
      </Card>

      {/* Problem Statement */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Problem Statement</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Main Problem</h3>
            <p className="text-muted-foreground">{report.problemStatement.mainProblem}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Target Audience</h3>
            <p className="text-muted-foreground">{report.problemStatement.targetAudience}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Pain Points</h3>
            <ul className="list-disc list-inside space-y-1">
              {report.problemStatement.painPoints.map((point, i) => (
                <li key={i} className="text-muted-foreground">{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Solution */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Solution Overview</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground">{report.solutionOverview.description}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Key Features</h3>
            <ul className="list-disc list-inside space-y-1">
              {report.solutionOverview.keyFeatures.map((feature, i) => (
                <li key={i} className="text-muted-foreground">{feature}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Unique Value Proposition</h3>
            <p className="text-muted-foreground">{report.solutionOverview.uniqueValueProposition}</p>
          </div>
        </div>
      </Card>

      {/* Market Analysis */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Market Analysis</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Market Size (TAM)</h3>
            <p className="text-2xl font-bold">{report.marketAnalysis.marketSize}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Opportunity Score</h3>
            <p className={`text-2xl font-bold ${getScoreColor(report.marketAnalysis.opportunityScore)}`}>
              {report.marketAnalysis.opportunityScore}/10
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              Market Trend {getTrendIcon()}
            </h3>
            <p className="text-muted-foreground capitalize">
              {report.marketAnalysis.marketTrend}
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Direct Competitors</h3>
            <p className="text-muted-foreground">~{report.marketAnalysis.competitorCount}</p>
          </div>
        </div>
      </Card>

      {/* Revenue Model */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Revenue Model</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Pricing Strategy</h3>
            <p className="text-muted-foreground">{report.revenueModel.pricingStrategy}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Recommended Pricing Tiers</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {report.revenueModel.priceTiers.map((tier, i) => (
                <Card key={i} className="p-4">
                  <h4 className="font-semibold mb-1">{tier.name}</h4>
                  <p className="text-2xl font-bold mb-3">{tier.price}</p>
                  <ul className="text-sm space-y-1">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="text-muted-foreground">• {feature}</li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Revenue Projections</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Year 1</p>
                <p className="font-semibold">{report.revenueModel.projectedARR.year1}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Year 2</p>
                <p className="font-semibold">{report.revenueModel.projectedARR.year2}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Year 3</p>
                <p className="font-semibold">{report.revenueModel.projectedARR.year3}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Go-to-Market */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Go-to-Market Strategy</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Primary Channels</h3>
            <div className="flex flex-wrap gap-2">
              {report.goToMarket.primaryChannels.map((channel, i) => (
                <Badge key={i} variant="secondary">{channel}</Badge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Customer Acquisition Strategy</h3>
            <p className="text-muted-foreground">{report.goToMarket.customerAcquisition}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Estimated CAC</h3>
              <p className="text-muted-foreground">{report.goToMarket.estimatedCAC}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Time to First Customer</h3>
              <p className="text-muted-foreground">{report.goToMarket.timeToFirstCustomer}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Risks */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Risk Assessment</h2>
        <div className="space-y-4">
          {report.risks.mainRisks.map((risk, i) => (
            <div key={i} className="border-l-4 pl-4" style={{
              borderColor: risk.severity === 'high' ? '#ef4444' :
                          risk.severity === 'medium' ? '#f59e0b' : '#10b981'
            }}>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold">{risk.risk}</h3>
                <Badge variant={
                  risk.severity === 'high' ? 'destructive' :
                  risk.severity === 'medium' ? 'outline' : 'secondary'
                }>
                  {risk.severity}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground"><strong>Mitigation:</strong> {risk.mitigation}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Recommended Next Steps</h2>
        <ol className="space-y-2">
          {report.nextSteps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                {i + 1}
              </span>
              <span className="text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
