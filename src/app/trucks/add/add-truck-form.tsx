'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ImageUpload } from '@/components/ui/image-upload';

interface AddTruckFormProps {
  userId: string;
}

export function AddTruckForm({ userId }: AddTruckFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    make: '',
    model: '',
    year: '',
    mileage: '',
    condition: 'used' as 'new' | 'used' | 'refurbished',
    truck_type: '',
    fuel_type: '',
    transmission: '',
    location_country: '',
    location_city: '',
    location_region: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();

      const { data, error: insertError } = await supabase
        .from('trucks')
        .insert({
          user_id: userId,
          title: formData.title,
          description: formData.description || null,
          price: parseFloat(formData.price) || 0,
          make: formData.make,
          model: formData.model,
          year: parseInt(formData.year, 10) || new Date().getFullYear(),
          mileage: formData.mileage ? parseInt(formData.mileage, 10) : null,
          condition: formData.condition,
          truck_type: formData.truck_type || null,
          fuel_type: formData.fuel_type || null,
          transmission: formData.transmission || null,
          location_country: formData.location_country,
          location_city: formData.location_city || null,
          location_region: formData.location_region || null,
          image_urls: imageUrls,
          primary_image_url: imageUrls[0] || null,
          status: 'active',
        })
        .select('id')
        .single();

      if (insertError) throw insertError;

      router.push(`/trucks/${data.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      <ImageUpload
        images={imageUrls}
        onChange={setImageUrls}
        userId={userId}
        disabled={loading}
      />

      <div>
        <label className="text-sm font-medium text-foreground">Listing Title *</label>
        <Input
          required
          placeholder="e.g. 2020 Volvo VNL 760 - Excellent Condition"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Description</label>
        <textarea
          placeholder="Describe your truck in detail..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="mt-1 flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          rows={5}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Price (USD) *</label>
        <Input
          required
          type="number"
          min="0"
          step="100"
          placeholder="75000"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          className="mt-1"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-medium text-foreground">Make *</label>
          <Input
            required
            placeholder="Volvo"
            value={formData.make}
            onChange={(e) => setFormData({ ...formData, make: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Model *</label>
          <Input
            required
            placeholder="VNL 760"
            value={formData.model}
            onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Year *</label>
          <Input
            required
            type="number"
            min="1900"
            max={new Date().getFullYear() + 1}
            placeholder="2020"
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
            className="mt-1"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-foreground">Mileage</label>
          <Input
            type="number"
            min="0"
            placeholder="150000"
            value={formData.mileage}
            onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Condition</label>
          <select
            value={formData.condition}
            onChange={(e) =>
              setFormData({
                ...formData,
                condition: e.target.value as 'new' | 'used' | 'refurbished',
              })
            }
            className="mt-1 flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="new">New</option>
            <option value="used">Used</option>
            <option value="refurbished">Refurbished</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-medium text-foreground">Truck Type</label>
          <Input
            placeholder="Semi, Dump, etc."
            value={formData.truck_type}
            onChange={(e) => setFormData({ ...formData, truck_type: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Fuel Type</label>
          <Input
            placeholder="Diesel, Gas"
            value={formData.fuel_type}
            onChange={(e) => setFormData({ ...formData, fuel_type: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-foreground">Transmission</label>
          <Input
            placeholder="Automatic, Manual"
            value={formData.transmission}
            onChange={(e) =>
              setFormData({ ...formData, transmission: e.target.value })
            }
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Location *</label>
        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          <div>
            <Input
              required
              placeholder="Country *"
              value={formData.location_country}
              onChange={(e) =>
                setFormData({ ...formData, location_country: e.target.value })
              }
            />
          </div>
          <div>
            <Input
              placeholder="City"
              value={formData.location_city}
              onChange={(e) =>
                setFormData({ ...formData, location_city: e.target.value })
              }
            />
          </div>
          <div>
            <Input
              placeholder="State/Region"
              value={formData.location_region}
              onChange={(e) =>
                setFormData({ ...formData, location_region: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={loading}
          className="flex-1 shadow-lg shadow-primary/25"
        >
          {loading ? 'Creating...' : 'Create Listing'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
