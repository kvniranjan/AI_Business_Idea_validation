import { z } from 'zod';

export const ValidationReportSchema = z.object({
  ideaTitle: z.string().describe('A catchy title for the business idea'),

  problemStatement: z.object({
    mainProblem: z.string().describe('The core problem this idea solves'),
    targetAudience: z.string().describe('Who experiences this problem'),
    painPoints: z.array(z.string()).describe('Specific pain points experienced'),
    currentSolutions: z.array(z.string()).describe('How people currently solve this'),
  }),

  solutionOverview: z.object({
    description: z.string().describe('How the solution addresses the problem'),
    keyFeatures: z.array(z.string()).min(3).max(7).describe('Core features of the solution'),
    uniqueValueProposition: z.string().describe('What makes this solution unique'),
    differentiators: z.array(z.string()).describe('Key competitive advantages'),
  }),

  marketAnalysis: z.object({
    marketSize: z.string().describe('Estimated total addressable market (TAM)'),
    targetSegment: z.string().describe('Specific market segment to target first'),
    competitorCount: z.number().describe('Estimated number of direct competitors'),
    marketTrend: z.enum(['growing', 'stable', 'declining']).describe('Market growth direction'),
    opportunityScore: z.number().min(1).max(10).describe('Market opportunity score out of 10'),
  }),

  revenueModel: z.object({
    pricingStrategy: z.string().describe('Recommended pricing approach'),
    priceTiers: z.array(z.object({
      name: z.string(),
      price: z.string(),
      features: z.array(z.string()),
    })).min(1).max(3).describe('Pricing tiers'),
    projectedARR: z.object({
      year1: z.string().describe('Year 1 ARR projection'),
      year2: z.string().describe('Year 2 ARR projection'),
      year3: z.string().describe('Year 3 ARR projection'),
    }),
    unitEconomics: z.string().describe('Expected CAC, LTV, and margins'),
  }),

  goToMarket: z.object({
    primaryChannels: z.array(z.string()).min(2).max(5).describe('Top acquisition channels'),
    customerAcquisition: z.string().describe('Customer acquisition strategy'),
    estimatedCAC: z.string().describe('Estimated customer acquisition cost'),
    timeToFirstCustomer: z.string().describe('Expected time to get first paying customer'),
  }),

  risks: z.object({
    mainRisks: z.array(z.object({
      risk: z.string(),
      severity: z.enum(['low', 'medium', 'high']),
      mitigation: z.string(),
    })).min(3).max(5),
  }),

  nextSteps: z.array(z.string()).min(5).max(10).describe('Actionable next steps to validate and launch'),

  overallScore: z.number().min(1).max(10).describe('Overall idea viability score'),
  recommendation: z.enum(['strong_pursue', 'pursue_with_modifications', 'needs_work', 'pivot_recommended']).describe('Overall recommendation'),
  reasoning: z.string().describe('Brief reasoning for the recommendation'),
});

export type ValidationReport = z.infer<typeof ValidationReportSchema>;
