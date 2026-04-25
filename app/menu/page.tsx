import { supabase } from '@/lib/supabase';
import MenuClient from './MenuClient';

async function getData() {
  const [itemsRes, categoriesRes, restaurantsRes] = await Promise.all([
    supabase
      .from('menu_items')
      .select('*, restaurant:restaurants(name, rating, delivery_time), category:categories(name, slug)')
      .eq('is_available', true)
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false }),
    supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order'),
    supabase
      .from('restaurants')
      .select('id, name')
      .eq('is_active', true),
  ]);

  return {
    items: itemsRes.data ?? [],
    categories: categoriesRes.data ?? [],
    restaurants: restaurantsRes.data ?? [],
  };
}

export default async function MenuPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const data = await getData();
  return <MenuClient {...data} initialCategory={searchParams.category ?? 'all'} />;
}
