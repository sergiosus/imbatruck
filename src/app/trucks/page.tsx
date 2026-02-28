import { Suspense } from 'react';
import { createClient } from '@/lib/supabase/server';
import { TruckListings } from './truck-listings';

export const revalidate = 60;

interface TrucksPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function TrucksPage({ searchParams }: TrucksPageProps) {
  const params = await searchParams;
  const supabase = await createClient();

  const query = supabase
    .from('trucks')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (params.featured === 'true') {
    query.eq('is_featured', true);
  }
  if (params.country && typeof params.country === 'string') {
    query.ilike('location_country', `%${params.country}%`);
  }
  if (params.minPrice && typeof params.minPrice === 'string') {
    query.gte('price', parseFloat(params.minPrice));
  }
  if (params.maxPrice && typeof params.maxPrice === 'string') {
    query.lte('price', parseFloat(params.maxPrice));
  }
  if (params.year && typeof params.year === 'string') {
    query.eq('year', parseInt(params.year, 10));
  }
  if (params.make && typeof params.make === 'string') {
    query.ilike('make', `%${params.make}%`);
  }

  const { data: trucks } = await query;

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Browse Trucks</h1>
        <p className="mt-2 text-muted-foreground">
          Find your perfect truck from our global marketplace
        </p>
      </div>

      <Suspense fallback={<TruckListingsSkeleton />}>
        <TruckListings trucks={trucks ?? []} searchParams={params} />
      </Suspense>
    </div>
  );
}

function TruckListingsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-border bg-card"
        >
          <div className="aspect-[4/3] bg-muted" />
          <div className="p-4 space-y-2">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
            <div className="h-3 bg-muted rounded w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
