# IdeaValidator - AI Business Idea Validation Tool

A Next.js 15 application that validates business ideas using GPT-4o AI, providing comprehensive analysis reports. Users get 1 free report, then pay $10 per additional report via Stripe.

## Features

- 🤖 **AI-Powered Analysis** - GPT-4o generates comprehensive validation reports
- 💳 **Stripe Integration** - One-time payments for credits
- 🔐 **Clerk Authentication** - Secure email-based authentication
- 📊 **Detailed Reports** - Market analysis, revenue models, risks, and next steps
- 💾 **PostgreSQL Database** - Drizzle ORM for type-safe database operations
- 🎨 **Beautiful UI** - Tailwind CSS + shadcn/ui components

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: PostgreSQL (Supabase recommended)
- **ORM**: Drizzle ORM
- **Authentication**: Clerk
- **Payments**: Stripe
- **AI**: OpenAI GPT-4o
- **Deployment**: Vercel (recommended)

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (Supabase recommended)
- Clerk account
- OpenAI API key
- Stripe account

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in all the required values (see .env.example for details).

### 3. Set Up Database

Run database migrations:

```bash
npm run db:push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Setup Guide

See `.env.example` for all required environment variables. You'll need:

1. **Database** - Supabase or any PostgreSQL database
2. **Clerk** - Authentication provider
3. **OpenAI** - GPT-4o API access
4. **Stripe** - Payment processing
5. **App URL** - Your application URL

## Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate database migrations
npm run db:push      # Push schema to database
```

## Deployment

This application is designed to deploy on Vercel. Make sure to:
1. Add all environment variables in Vercel dashboard
2. Update `NEXT_PUBLIC_APP_URL` to your production domain
3. Configure webhooks in Clerk and Stripe with production URLs

## License

MIT
