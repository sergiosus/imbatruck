import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 60;

interface TruckPageProps {
  params: Promise<{ id: string }>;
}

function formatPrice(price: number, currency: string = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatMileage(mileage: number | null) {
  if (!mileage) return 'N/A';
  return new Intl.NumberFormat('en-US').format(mileage) + ' miles';
}

export default async function TruckPage({ params }: TruckPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: truck, error } = await supabase
    .from('trucks')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !truck) {
    notFound();
  }

  if (truck.status !== 'active') {
    notFound();
  }

  // Increment view count (fire and forget)
  supabase
    .from('trucks')
    .update({ view_count: (truck.view_count || 0) + 1 })
    .eq('id', id)
    .then(() => {});

  const imageUrl =
    truck.primary_image_url ||
    truck.image_urls?.[0] ||
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop';
  const images = truck.image_urls?.length
    ? truck.image_urls
    : [imageUrl];

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6">
      <Link
        href="/trucks"
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        ← Back to listings
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Images */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={imageUrl}
              alt={truck.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(0, 4).map((img: string, i: number) => (
                <div
                  key={i}
                  className="relative aspect-video overflow-hidden rounded-lg border border-border"
                >
                  <Image
                    src={img}
                    alt={`${truck.title} - ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              {truck.title}
            </h1>
            <p className="mt-2 text-3xl font-bold text-primary">
              {formatPrice(truck.price, truck.currency)}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="font-semibold text-foreground">Quick Info</h3>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-sm text-muted-foreground">Year / Make / Model</dt>
                <dd className="font-medium">{truck.year} {truck.make} {truck.model}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Mileage</dt>
                <dd className="font-medium">{formatMileage(truck.mileage)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Condition</dt>
                <dd className="font-medium capitalize">{truck.condition || 'N/A'}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Location</dt>
                <dd className="font-medium">
                  {[truck.location_city, truck.location_region, truck.location_country]
                    .filter(Boolean)
                    .join(', ')}
                </dd>
              </div>
              {truck.truck_type && (
                <div>
                  <dt className="text-sm text-muted-foreground">Truck Type</dt>
                  <dd className="font-medium">{truck.truck_type}</dd>
                </div>
              )}
              {truck.fuel_type && (
                <div>
                  <dt className="text-sm text-muted-foreground">Fuel Type</dt>
                  <dd className="font-medium">{truck.fuel_type}</dd>
                </div>
              )}
              {truck.transmission && (
                <div>
                  <dt className="text-sm text-muted-foreground">Transmission</dt>
                  <dd className="font-medium">{truck.transmission}</dd>
                </div>
              )}
            </dl>
          </div>

          <a
            href={`mailto:contact@imbatruck.com?subject=Inquiry: ${encodeURIComponent(truck.title)}`}
            className="flex w-full items-center justify-center rounded-xl bg-primary px-8 py-3 text-base font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90"
          >
            Contact Seller
          </a>
        </div>
      </div>

      {/* Description */}
      {truck.description && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-foreground">Description</h2>
          <p className="mt-4 whitespace-pre-wrap text-muted-foreground">
            {truck.description}
          </p>
        </div>
      )}
    </div>
  );
}
