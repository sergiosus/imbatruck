import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-bold text-primary">
              IMBATRUCK
            </Link>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              The global marketplace for buying and selling trucks. Connect with
              buyers and sellers worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Marketplace</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/trucks"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Browse Trucks
                </Link>
              </li>
              <li>
                <Link
                  href="/trucks/add"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Sell Your Truck
                </Link>
              </li>
              <li>
                <Link
                  href="/trucks?featured=true"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Featured Listings
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Account</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/auth/login"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/auth/signup"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} IMBATRUCK. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
