# IMBATRUCK - Global Truck Marketplace

A modern, production-ready truck marketplace built with Next.js 14, Tailwind CSS, and Supabase.

## Features

- **Homepage** - Hero section, stats, featured trucks, and call-to-action
- **Truck Listings** - Browse with filters (country, make, year, price range)
- **Single Truck Page** - Full details, image gallery, contact seller
- **Add Listing** - Create new truck listings with image upload (authenticated)
- **Authentication** - Sign up, sign in, password reset
- **Dashboard** - Manage your listings
- **Dark/Light Mode** - System preference with manual toggle
- **Mobile-First UI** - Responsive, app-like design

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Database & Auth:** Supabase
- **Font:** DM Sans (Google Fonts)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Copy `.env.local.example` to `.env.local`
3. Add your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. Run the database migrations in Supabase SQL Editor (in order):
   - Open your project → SQL Editor
   - Copy contents of `supabase/migrations/20240228000000_create_trucks.sql` and execute
   - Copy contents of `supabase/migrations/20240228000001_create_profile_trigger.sql` and execute
   - Copy contents of `supabase/migrations/20240228000002_create_truck_images_bucket.sql` and execute (for image uploads)

### 3. Configure Supabase Auth

In your Supabase project:
- **Authentication** → **URL Configuration**: Add `http://localhost:3000/auth/callback` to Redirect URLs
- Enable **Email** provider for sign up/sign in

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── auth/          # Login, signup, forgot password
│   ├── dashboard/     # User dashboard
│   ├── trucks/        # Listings, single truck, add truck
│   └── page.tsx       # Homepage
├── components/
│   ├── layout/        # Header, Footer, MobileNav
│   ├── providers/     # Theme provider
│   └── ui/            # Reusable components
├── lib/
│   └── supabase/      # Supabase client utilities
└── types/              # TypeScript types
```

## Production Deployment

1. Set environment variables in your hosting platform
2. Add your production URL to Supabase Auth redirect URLs
3. Build: `npm run build`
4. Start: `npm run start`

## License

MIT
