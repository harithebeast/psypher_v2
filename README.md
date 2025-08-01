# Tier-Based Event Showcase

A responsive web application that allows logged-in users to view events based on their membership tier using Next.js 14, Clerk.dev, and Supabase.

## Features

- 🔐 **Authentication**: Secure login/signup with Clerk.dev
- 🎯 **Tier-Based Access**: Users see events based on their membership level
- 📱 **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- 🎨 **Modern UI**: Clean, elegant design with shadcn/ui components
- ⚡ **Real-time Updates**: Dynamic tier upgrades and event filtering
- 🔒 **Protected Routes**: Authenticated access to event listings

## Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Authentication**: Clerk.dev
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm/yarn/pnpm
- Supabase account
- Clerk.dev account

### Environment Variables

Create a \`.env.local\` file in the root directory:

\`\`\`env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd tier-event-showcase
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up the database:
   - Run the SQL script in \`scripts/setup-database.sql\` in your Supabase SQL editor
   - This creates the events table and seeds it with sample data

4. Configure Clerk:
   - Set up your Clerk application
   - Configure sign-in/sign-up components
   - Add user metadata field for \`tier\`

5. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

### Events Table

\`\`\`sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  image_url TEXT NOT NULL,
  tier TEXT NOT NULL CHECK (tier IN ('free', 'silver', 'gold', 'platinum')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`

## User Tiers

- **Free**: Access to community events and basic workshops
- **Silver**: Access to Free + advanced training and networking
- **Gold**: Access to Silver + VIP launches and masterclasses  
- **Platinum**: Access to all events including executive summits and galas

## Demo Users

For testing purposes, you can create users and manually set their tier in Clerk's dashboard:

- **Free User**: Default tier for new signups
- **Silver User**: Set \`tier: "silver"\` in user metadata
- **Gold User**: Set \`tier: "gold"\` in user metadata
- **Platinum User**: Set \`tier: "platinum"\` in user metadata

## Key Features Implemented

### ✅ Authentication
- Clerk.dev integration with middleware protection
- Protected routes for event listings
- User tier stored in Clerk metadata

### ✅ Database & Events
- Supabase PostgreSQL database
- Events table with tier-based filtering
- 6 sample events (2 per tier)

### ✅ Tier-Based Filtering
- Users see events for their tier and below
- Visual indicators for restricted events
- Upgrade prompts for higher-tier events

### ✅ Frontend UI
- Responsive design with Tailwind CSS
- Card-based event layout
- Loading states and error handling
- Tier upgrade simulation

### ✅ Bonus Features
- Loading states throughout the app
- "Upgrade to access" messaging for restricted events
- Simulated tier upgrade functionality
- Clean, accessible UI design

## Deployment

The application is ready for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Project Structure

\`\`\`
├── app/
│   ├── events/
│   ��   ├── events-client.tsx
│   │   ├── loading.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── clerk-utils.ts
│   └── supabase.ts
├── scripts/
│   └── setup-database.sql
├── middleware.ts
└── README.md
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
\`\`\`
