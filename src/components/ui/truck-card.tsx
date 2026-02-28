import Link from 'next/link';
import Image from 'next/image';
import type { Truck } from '@/types/database';

interface TruckCardProps {
  truck: Truck;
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
  return new Intl.NumberFormat('en-US').format(mileage) + ' mi';
}

export function TruckCard({ truck }: TruckCardProps) {
  const imageUrl =
    truck.primary_image_url ||
    truck.image_urls?.[0] ||
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=300&fit=crop';

  return (
    <Link
      href={`/trucks/${truck.id}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:shadow-xl hover:border-primary/30 hover:shadow-primary/5 active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={truck.title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {truck.is_featured && (
          <span className="absolute left-2 top-2 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
            Featured
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-lg bg-background/80 px-2 py-1 text-sm font-semibold text-foreground backdrop-blur-sm">
          {formatPrice(truck.price, truck.currency)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {truck.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {truck.year} {truck.make} {truck.model}
        </p>
        <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatMileage(truck.mileage)}</span>
          <span>{truck.location_country}</span>
        </div>
      </div>
    </Link>
  );
}
