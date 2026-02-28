'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { TruckCard } from '@/components/ui/truck-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Truck } from '@/types/database';

interface TruckListingsProps {
  trucks: Truck[];
  searchParams: { [key: string]: string | string[] | undefined };
}

export function TruckListings({ trucks, searchParams }: TruckListingsProps) {
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    country: (searchParams.country as string) ?? '',
    minPrice: (searchParams.minPrice as string) ?? '',
    maxPrice: (searchParams.maxPrice as string) ?? '',
    year: (searchParams.year as string) ?? '',
    make: (searchParams.make as string) ?? '',
  });

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    if (searchParams.featured === 'true') params.set('featured', 'true');
    router.push(`/trucks?${params.toString()}`);
  }, [filters, router, searchParams.featured]);

  const clearFilters = useCallback(() => {
    setFilters({
      country: '',
      minPrice: '',
      maxPrice: '',
      year: '',
      make: '',
    });
    router.push('/trucks');
  }, [router]);

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      {/* Filters - Mobile */}
      <div className="lg:hidden">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </Button>
        {showFilters && (
          <div className="mt-4 rounded-xl border border-border bg-card p-4 space-y-4">
            <FilterForm
              filters={filters}
              setFilters={setFilters}
              onApply={applyFilters}
              onClear={clearFilters}
            />
          </div>
        )}
      </div>

      {/* Filters - Desktop */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-24 rounded-xl border border-border bg-card p-4">
          <h3 className="font-semibold text-foreground">Filters</h3>
          <FilterForm
            filters={filters}
            setFilters={setFilters}
            onApply={applyFilters}
            onClear={clearFilters}
          />
        </div>
      </aside>

      {/* Listings */}
      <div className="flex-1">
        {trucks.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {trucks.map((truck) => (
              <TruckCard key={truck.id} truck={truck} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
            <p className="text-muted-foreground">
              No trucks match your criteria. Try adjusting your filters.
            </p>
            <Button variant="outline" className="mt-4" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterForm({
  filters,
  setFilters,
  onApply,
  onClear,
}: {
  filters: { country: string; minPrice: string; maxPrice: string; year: string; make: string };
  setFilters: React.Dispatch<React.SetStateAction<{ country: string; minPrice: string; maxPrice: string; year: string; make: string }>>;
  onApply: () => void;
  onClear: () => void;
}) {
  return (
    <div className="mt-4 space-y-4">
      <div>
        <label className="text-sm font-medium text-foreground">Country</label>
        <Input
          placeholder="e.g. USA"
          value={filters.country}
          onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Make</label>
        <Input
          placeholder="e.g. Volvo, Kenworth"
          value={filters.make}
          onChange={(e) => setFilters({ ...filters, make: e.target.value })}
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Year</label>
        <Input
          type="number"
          placeholder="e.g. 2020"
          value={filters.year}
          onChange={(e) => setFilters({ ...filters, year: e.target.value })}
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Min Price ($)</label>
        <Input
          type="number"
          placeholder="0"
          value={filters.minPrice}
          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground">Max Price ($)</label>
        <Input
          type="number"
          placeholder="500000"
          value={filters.maxPrice}
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          className="mt-1"
        />
      </div>
      <div className="flex gap-2">
        <Button onClick={onApply} className="flex-1">
          Apply
        </Button>
        <Button variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
