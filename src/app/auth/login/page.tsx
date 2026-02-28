import Link from 'next/link';
import { LoginForm } from './login-form';

interface LoginPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = (params.next as string) || '/';
  const error = params.error as string | undefined;

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-12rem)] items-center justify-center px-4 py-12 pb-24 md:pb-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link href="/" className="text-2xl font-bold text-primary">
            IMBATRUCK
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-foreground sm:text-3xl">
            Sign in to your account
          </h1>
          <p className="mt-2 text-muted-foreground">
            List and manage your truck listings
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
          {error === 'auth' && (
            <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              Authentication failed. Please try again.
            </div>
          )}
          <LoginForm next={next} />
        </div>

        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
