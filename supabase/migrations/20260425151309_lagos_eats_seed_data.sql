/*
  # LagosEats Seed Data

  Populates the database with Nigerian restaurants, food categories, and menu items.

  - 5 Lagos restaurants with distinct cuisines
  - 8 food categories covering main Nigerian dishes
  - 24 authentic Nigerian menu items with realistic pricing in Naira
*/

-- Insert Categories
INSERT INTO categories (name, slug, icon, display_order) VALUES
  ('Jollof & Rice', 'jollof-rice', '🍛', 1),
  ('Soups & Swallow', 'soups-swallow', '🥘', 2),
  ('Suya & Grill', 'suya-grill', '🍖', 3),
  ('Shawarma & Wraps', 'shawarma-wraps', '🌯', 4),
  ('Snacks', 'snacks', '🧆', 5),
  ('Drinks', 'drinks', '🥤', 6),
  ('Seafood', 'seafood', '🐟', 7),
  ('Vegetarian', 'vegetarian', '🥗', 8)
ON CONFLICT (slug) DO NOTHING;

-- Insert Restaurants
INSERT INTO restaurants (name, description, image_url, rating, delivery_time, min_order, cuisine_type) VALUES
  (
    'Mama Cee Kitchen',
    'Authentic Lagos home cooking. Family recipes passed down for generations, serving the best Jollof rice and traditional soups in Victoria Island.',
    'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800',
    4.8,
    '25-40 min',
    2000,
    'Traditional Nigerian'
  ),
  (
    'SuwaLand Grill',
    'Lagos premier suya spot. Perfectly spiced beef, chicken and gizzard suya prepared fresh daily by our Arewa grill masters.',
    'https://images.pexels.com/photos/1307658/pexels-photo-1307658.jpeg?auto=compress&cs=tinysrgb&w=800',
    4.7,
    '20-35 min',
    1500,
    'Suya & Grill'
  ),
  (
    'Wrap & Roll Lagos',
    'Shawarma done the Lagos way. Generous portions, fresh vegetables, creamy garlic sauce. Best shawarma on the island.',
    'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=800',
    4.6,
    '15-30 min',
    1500,
    'Shawarma & Wraps'
  ),
  (
    'Lagos Seafood Palace',
    'Fresh fish and seafood from Lagos waters. From catfish pepper soup to grilled tilapia, we serve the freshest ocean-to-table seafood daily.',
    'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=800',
    4.9,
    '30-45 min',
    3000,
    'Seafood'
  ),
  (
    'Naija Street Bites',
    'Your favourite street food elevated. Akara, Moi Moi, Puff Puff and more. Nostalgic flavours with premium ingredients.',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    4.5,
    '20-30 min',
    1000,
    'Nigerian Street Food'
  );

-- Insert Menu Items (using subqueries to get IDs)
INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT
  r.id,
  c.id,
  'Party Jollof Rice',
  'The legendary smoky party Jollof rice cooked over firewood. Served with your choice of protein and fried plantain.',
  4500,
  'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
  true,
  true
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'jollof-rice';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Coconut Fried Rice',
  'Fragrant long-grain rice cooked in coconut milk with mixed vegetables, prawns, and peppers. A Lagos classic.',
  3800,
  'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'jollof-rice';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'White Rice & Stew',
  'Fluffy white parboiled rice served with rich Nigerian tomato stew. Comfort food at its finest.',
  3200,
  'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'jollof-rice';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Egusi Soup + Pounded Yam',
  'Rich melon seed soup with assorted meat, stockfish, and leafy vegetables. Served with smooth pounded yam.',
  5500,
  'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'soups-swallow';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Pepper Soup',
  'Spicy aromatic broth with goat meat or catfish. Made with authentic Nigerian spices - uziza, ehuru, and utazi leaves.',
  4200,
  'https://images.pexels.com/photos/1703272/pexels-photo-1703272.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'soups-swallow';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Banga Soup + Starch',
  'Palm fruit soup from the Niger Delta cooked with assorted fish and beef. Served with starchy delicacy.',
  5000,
  'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Mama Cee Kitchen' AND c.slug = 'soups-swallow';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Beef Suya',
  'Thin-sliced tenderloin marinated in our secret yaji spice mix, skewered and grilled over open flame. Served with sliced onions and tomatoes.',
  3500,
  'https://images.pexels.com/photos/2233729/pexels-photo-2233729.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'SuwaLand Grill' AND c.slug = 'suya-grill';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Chicken Suya',
  'Boneless chicken breast coated in spicy suya spice, grilled to perfection. Juicy inside, charred outside.',
  4000,
  'https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'SuwaLand Grill' AND c.slug = 'suya-grill';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Gizzard Suya',
  'Tender chicken gizzards marinated in yaji and grilled to chewy perfection. A street food favourite.',
  2800,
  'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'SuwaLand Grill' AND c.slug = 'suya-grill';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Grilled Whole Chicken',
  'Full chicken marinated in suya spices and slow-grilled. Crispy skin, juicy meat. Serves 2-3 people.',
  8500,
  'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'SuwaLand Grill' AND c.slug = 'suya-grill';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Chicken Shawarma',
  'Layers of marinated grilled chicken with fresh vegetables, pickles, and our signature garlic sauce wrapped in soft pita.',
  3200,
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'Wrap & Roll Lagos' AND c.slug = 'shawarma-wraps';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Beef Shawarma',
  'Thinly sliced spiced beef with coleslaw, tomatoes, cucumber, and creamy mayo wrapped in warm flatbread.',
  3500,
  'https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Wrap & Roll Lagos' AND c.slug = 'shawarma-wraps';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Mix Shawarma',
  'Best of both worlds - chicken and beef together with double sauce. The ultimate Lagos shawarma experience.',
  4200,
  'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'Wrap & Roll Lagos' AND c.slug = 'shawarma-wraps';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Catfish Pepper Soup',
  'Fresh point-and-kill catfish in fiery pepper soup broth with utazi leaves. A true Lagos delicacy.',
  5500,
  'https://images.pexels.com/photos/3655916/pexels-photo-3655916.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true
FROM restaurants r, categories c
WHERE r.name = 'Lagos Seafood Palace' AND c.slug = 'seafood';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Grilled Tilapia',
  'Fresh whole tilapia marinated in peppers and spices, grilled to perfection. Served with fried plantain and salad.',
  6500,
  'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Lagos Seafood Palace' AND c.slug = 'seafood';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_featured)
SELECT r.id, c.id,
  'Prawn Stir Fry',
  'Jumbo prawns stir-fried with bell peppers, garlic, and ginger in a rich tomato base. Served with white rice.',
  7500,
  'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false
FROM restaurants r, categories c
WHERE r.name = 'Lagos Seafood Palace' AND c.slug = 'seafood';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Moi Moi',
  'Steamed bean pudding made from blended black-eyed peas with peppers, onions, and crayfish. Wrapped in leaves.',
  1200,
  'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, false, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'snacks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Akara (Bean Cakes)',
  'Crispy deep-fried black-eyed pea fritters seasoned with peppers and onions. Lagos breakfast classic. 6 pieces.',
  1000,
  'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'snacks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Puff Puff',
  'Light, fluffy deep-fried dough balls with a hint of nutmeg. Warm, pillowy, and irresistible. 6 pieces.',
  800,
  'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'snacks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Fried Plantain (Dodo)',
  'Sweet ripe plantains fried golden. The perfect side dish or snack. Crispy outside, soft inside.',
  1000,
  'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'snacks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Chapman',
  'Lagos iconic cocktail drink - non-alcoholic mix of Fanta, Sprite, Angostura bitters, cucumber, and grenadine.',
  1500,
  'https://images.pexels.com/photos/544961/pexels-photo-544961.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'drinks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Zobo Drink',
  'Natural hibiscus flower drink brewed with ginger, cloves, and pineapple. Refreshing and packed with antioxidants.',
  1000,
  'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'drinks';

INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image_url, is_halal, is_vegan, is_featured)
SELECT r.id, c.id,
  'Tiger Nut Milk (Kunu)',
  'Creamy homemade tiger nut drink blended with coconut and dates. Naturally sweet, nutritious, and dairy-free.',
  1200,
  'https://images.pexels.com/photos/1187766/pexels-photo-1187766.jpeg?auto=compress&cs=tinysrgb&w=800',
  true, true, false
FROM restaurants r, categories c
WHERE r.name = 'Naija Street Bites' AND c.slug = 'drinks';
