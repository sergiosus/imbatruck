import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center px-4 py-16">
      <h1 className="text-4xl font-bold text-foreground">404</h1>
      <p className="mt-4 text-muted-foreground">
        This truck listing could not be found.
      </p>
      <Link href="/trucks" className="mt-8">
        <Button>Browse Trucks</Button>
      </Link>
    </div>
  );
}
