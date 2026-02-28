import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { AddTruckForm } from './add-truck-form';

export default async function AddTruckPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/auth/login?next=/trucks/add');
  }

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">List Your Truck</h1>
        <p className="mt-2 text-muted-foreground">
          Fill in the details below to create your listing
        </p>
      </div>

      <AddTruckForm userId={user.id} />
    </div>
  );
}
