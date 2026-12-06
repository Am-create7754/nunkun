// Sample catalogue used by the prototype build (no backend needed)
export interface DemoProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: 'Pastries' | 'Breads' | 'Cakes' | 'Drinks';
  tags: string[];
  image: string;
  rating: number;
  numReviews: number;
  reviews: any[];
}

const p = (
  _id: string, name: string, description: string, price: number,
  category: DemoProduct['category'], tags: string[], image: string, rating: number, numReviews: number,
): DemoProduct => ({ _id, name, description, price, category, tags, image, rating, numReviews, reviews: [] });

export const demoProducts: DemoProduct[] = [
  p('demo-croissant', 'Almond Croissant', 'Buttery layers, almond cream, toasted flakes.', 280, 'Pastries', ['VEGAN'], '/images/croissants.jpg', 4.8, 64),
  p('demo-macarons', 'Pistachio Macarons (6)', 'Crisp shell, silky ganache, real pistachio.', 540, 'Pastries', ['GLUTEN-FREE'], '/images/macarons.jpg', 4.9, 41),
  p('demo-sourdough', 'Country Sourdough', '48-hour ferment, dark crackling crust.', 380, 'Breads', ['VEGAN', 'EGGLESS'], '/images/sourdough.jpg', 4.9, 88),
  p('demo-cinnamon', 'Cinnamon Roll', 'Soft swirls, jaggery glaze, a pinch of sea salt.', 260, 'Pastries', ['EGGLESS'], '/images/cinnamon-rolls.jpg', 4.7, 52),
  p('demo-danish', 'Cherry Danish', 'Flaky pastry, sour cherry compote.', 290, 'Pastries', [], '/images/danish.jpg', 4.6, 23),
  p('demo-brownie', 'Sea Salt Fudge Brownie', 'Dark chocolate, oat flour, flaky salt.', 250, 'Cakes', ['GLUTEN-FREE', 'EGGLESS'], '/images/brownies.jpg', 4.9, 97),
  p('demo-blueberry', 'Blueberry Muffin', 'Black wheat crumb, wild blueberries.', 220, 'Cakes', ['EGGLESS'], '/images/muffins.jpg', 4.5, 30),
  p('demo-chocmuffin', 'Double Choc Muffin', 'Cocoa, dates and a molten centre.', 240, 'Cakes', ['VEGAN'], '/images/choc-muffins.jpg', 4.7, 38),
  p('demo-single', 'Classic Butter Croissant', 'Three days of lamination, one perfect bite.', 190, 'Pastries', [], '/images/croissant-single.jpg', 4.8, 112),
  p('demo-matcha', 'Ceremonial Matcha Latte', 'Stone-ground matcha, oat milk, honey optional.', 320, 'Drinks', ['VEGAN', 'GLUTEN-FREE'], '/images/polaroid-1.jpg', 4.8, 45),
];

export const DEMO_COUPON = { code: 'NUNKUN10', discountPercentage: 10 };
