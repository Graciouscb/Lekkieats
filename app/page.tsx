import { supabase } from '@/lib/supabase';
import HomeClient from '@/components/home/HomeClient';

async function getData() {
  const [featuredRes, restaurantsRes, categoriesRes] = await Promise.all([
    supabase
      .from('menu_items')
      .select('*, restaurant:restaurants(name, rating), category:categories(name, slug)')
      .eq('is_featured', true)
      .limit(6),
    supabase
      .from('restaurants')
      .select('*')
      .eq('is_active', true)
      .limit(5),
    supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order'),
  ]);

  return {
    featuredDishes: featuredRes.data ?? [],
    restaurants: restaurantsRes.data ?? [],
    categories: categoriesRes.data ?? [],
  };
}

export default async function HomePage() {
  const data = await getData();
  return <HomeClient {...data} />;
}
