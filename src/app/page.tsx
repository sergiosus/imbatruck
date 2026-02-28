import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { TruckCard } from '@/components/ui/truck-card';
import { Button } from '@/components/ui/button';

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();

  const { data: featuredTrucks } = await supabase
    .from('trucks')
    .select('*')
    .eq('status', 'active')
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(6);

  const { data: recentTrucks } = await supabase
    .from('trucks')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(6);

  const trucks = featuredTrucks?.length
    ? featuredTrucks
    : recentTrucks ?? [];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--primary)_0%,_transparent_50%)] opacity-20" />
        <div className="container relative mx-auto px-4 py-16 sm:px-6 sm:py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
              Global Truck Marketplace
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-7xl">
              <span className="text-primary">IMBATRUCK</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              Buy and sell trucks worldwide. Connect with verified buyers and
              sellers. Find your perfect truck or reach millions of potential
              buyers.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/trucks">
                <Button size="lg" className="h-12 px-8 shadow-lg shadow-primary/25">
                  Browse Trucks
                </Button>
              </Link>
              <Link href="/trucks/add">
                <Button variant="outline" size="lg" className="h-12 px-8">
                  List Your Truck
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-card/50 py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary sm:text-4xl">1000+</p>
              <p className="mt-1 text-sm text-muted-foreground">Active Listings</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary sm:text-4xl">50+</p>
              <p className="mt-1 text-sm text-muted-foreground">Countries</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary sm:text-4xl">24/7</p>
              <p className="mt-1 text-sm text-muted-foreground">Support</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary sm:text-4xl">Secure</p>
              <p className="mt-1 text-sm text-muted-foreground">Transactions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Featured Trucks
              </h2>
              <p className="mt-2 text-muted-foreground">
                Hand-picked listings from our marketplace
              </p>
            </div>
            <Link href="/trucks">
              <Button variant="outline" className="shrink-0">
                View All
              </Button>
            </Link>
          </div>

          {trucks.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trucks.map((truck) => (
                <TruckCard key={truck.id} truck={truck} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-muted/30 p-12 text-center">
              <p className="text-muted-foreground">
                No trucks listed yet. Be the first to list your truck!
              </p>
              <Link href="/trucks/add">
                <Button className="mt-4">Add Your First Listing</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary/5 py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center sm:px-6">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Ready to sell your truck?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join thousands of sellers worldwide. Create your free account and
            list your truck in minutes.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="shadow-lg shadow-primary/25">
                Create Free Account
              </Button>
            </Link>
            <Link href="/trucks">
              <Button variant="outline" size="lg">
                Explore Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
