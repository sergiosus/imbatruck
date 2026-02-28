export type TruckCondition = 'new' | 'used' | 'refurbished';
export type TruckStatus = 'active' | 'sold' | 'pending' | 'inactive';

export interface Truck {
  id: string;
  created_at: string;
  updated_at: string;
  user_id: string;

  title: string;
  description: string | null;
  price: number;
  currency: string;

  make: string;
  model: string;
  year: number;
  mileage: number | null;
  condition: TruckCondition | null;

  truck_type: string | null;
  fuel_type: string | null;
  transmission: string | null;
  engine_size: string | null;
  horsepower: number | null;

  location_country: string;
  location_city: string | null;
  location_region: string | null;

  image_urls: string[];
  primary_image_url: string | null;

  status: TruckStatus;
  is_featured: boolean;
  view_count: number;
}

export interface TruckInsert {
  user_id: string;
  title: string;
  description?: string | null;
  price: number;
  currency?: string;
  make: string;
  model: string;
  year: number;
  mileage?: number | null;
  condition?: TruckCondition | null;
  truck_type?: string | null;
  fuel_type?: string | null;
  transmission?: string | null;
  engine_size?: string | null;
  horsepower?: number | null;
  location_country: string;
  location_city?: string | null;
  location_region?: string | null;
  image_urls?: string[];
  primary_image_url?: string | null;
  status?: TruckStatus;
}
