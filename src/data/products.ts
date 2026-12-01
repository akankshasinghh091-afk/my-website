export type CollectionCategory = 'men' | 'women' | 'kids';

export interface Product {
  id: string;
  title: string;
  category: CollectionCategory;
  productType: string;
  price: number;
  compareAtPrice?: number;
  sizes: string[];
  images: [string, string];
  featured?: boolean;
  fitNote: string;
}

export const PRODUCTS: Product[] = [
  // ================= MEN =================
  {
    id: 'mens-relaxed-fit-black-suede-shaket-1264411',
    title: 'Mens Relaxed Fit Black Suede Shaket',
    category: 'men',
    productType: 'Outerwear',
    price: 1299,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264411-32496237.jpg?v=1790227928',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264411-32496238.jpg?v=1790227929',
    ],
    featured: true,
    fitNote: 'Relaxed Layering',
  },
  {
    id: 'mens-charcoal-camouflage-regular-fit-jacket-1274244',
    title: 'Mens Charcoal Camouflage Regular Fit Jacket',
    category: 'men',
    productType: 'Outerwear',
    price: 1699,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1274244-32759713.jpg?v=1792319522',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1274244-32759714.jpg?v=1792319523',
    ],
    featured: true,
    fitNote: 'Utility Cut',
  },
  {
    id: 'mens-relaxed-fit-brown-stripes-sweatshirt-1264410',
    title: 'Mens Relaxed Fit Brown Stripes Sweatshirt',
    category: 'men',
    productType: 'Topwear',
    price: 899,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264410-32496210.jpg?v=1790227922',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264410-32496211.jpg?v=1790227923',
    ],
    fitNote: 'Relaxed Fleece',
  },
  {
    id: 'mens-relaxed-fit-dark-green-stripes-sweatshirt-1264409',
    title: 'Mens Relaxed Fit Dark Green Stripes Sweatshirt',
    category: 'men',
    productType: 'Topwear',
    price: 899,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264409-32496219.jpg?v=1790227919',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264409-32496220.jpg?v=1790227918',
    ],
    fitNote: 'Drop Shoulder',
  },
  {
    id: 'mens-regular-fit-cream-textured-trouser-with-2-pocket-1264424',
    title: 'Mens Regular Fit Cream Textured Trouser With 2 Pocket',
    category: 'men',
    productType: 'Bottoms',
    price: 999,
    sizes: ['30', '32', '34', '36', '38'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264424-32496354.jpg?v=1790226060',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1264424-32496355.jpg?v=1790226060',
    ],
    fitNote: 'Textured Weave',
  },
  {
    id: 'beige-solid-carpenter-fit-jeans-for-men-1216067',
    title: 'Beige Solid Carpenter Fit Jeans For Men',
    category: 'men',
    productType: 'Bottoms',
    price: 390,
    compareAtPrice: 1299,
    sizes: ['28', '30', '32', '34', '36', '38'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/8909429044577_1.jpg?v=1775105598',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/8909429044577_3.jpg?v=1775105598',
    ],
    fitNote: 'Carpenter Wide Cut',
  },

  // ================= WOMEN =================
  {
    id: 'womens-beige-striped-shirt-layered-sweater-1276227',
    title: 'Womens Beige Striped Shirt Layered Sweater',
    category: 'women',
    productType: 'Topwear',
    price: 899,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1276227-32808260.jpg?v=1792753330',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1276227-32808261.jpg?v=1792753331',
    ],
    featured: true,
    fitNote: '2-in-1 Layered Knit',
  },
  {
    id: 'womens-light-blue-washed-denim-shirt-mini-dress-1265351',
    title: 'Womens Light Blue Washed Denim Shirt Mini Dress',
    category: 'women',
    productType: 'Dresses',
    price: 1299,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1265351-32513485.jpg?v=1790406017',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1265351-32513486.jpg?v=1790406016',
    ],
    featured: true,
    fitNote: 'Washed Rigid Denim',
  },
  {
    id: 'womens-black-gingham-lace-detail-co-ord-set-1273795',
    title: 'Womens Black Gingham Lace Detail Co-Ord Set',
    category: 'women',
    productType: 'Co-ord Sets',
    price: 1299,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1273795-32753707.jpg?v=1792229447',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1273795-32753708.jpg?v=1792229446',
    ],
    fitNote: '2-Piece Set',
  },
  {
    id: 'womens-green-abstract-geometric-print-co-ord-set-1276187',
    title: 'Womens Green Abstract Geometric Print Co-ord Set',
    category: 'women',
    productType: 'Co-ord Sets',
    price: 909,
    compareAtPrice: 1299,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1276187-32808150.jpg?v=1792751454',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1276187-32808151.jpg?v=1792751454',
    ],
    fitNote: 'Printed Matching Set',
  },
  {
    id: 'womens-black-embroidered-tie-front-waist-coat-1262513',
    title: 'Womens Black Embroidered Tie Front Waist Coat',
    category: 'women',
    productType: 'Topwear',
    price: 699,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262513-32425843.jpg?v=1789639232',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262513-32425844.jpg?v=1789639233',
    ],
    fitNote: 'Tailored Tie Front',
  },
  {
    id: 'womens-off-white-scenic-back-embroidered-shirt-1262433',
    title: 'Womens Off White Scenic Back Embroidered Shirt',
    category: 'women',
    productType: 'Topwear',
    price: 489,
    compareAtPrice: 699,
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262433-32421426.jpg?v=1789624841',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262433-32421427.jpg?v=1789624841',
    ],
    fitNote: 'Embroidered Back',
  },

  // ================= KIDS =================
  {
    id: 'boys-regular-fit-green-colourblocked-co-ord-set-1262989',
    title: 'Boys Regular Fit Green Colourblocked Co-ord Set',
    category: 'kids',
    productType: 'Co-ord Sets',
    price: 399,
    sizes: ['1-2Y', '2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262989-32436393.jpg?v=1789720231',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1262989-32436394.jpg?v=1789720231',
    ],
    featured: true,
    fitNote: 'Play-Ready Co-ord',
  },
  {
    id: 'boys-black-washed-regular-fit-denim-jeans-1286779',
    title: 'Boys Black Washed Regular Fit Denim Jeans',
    category: 'kids',
    productType: 'Bottoms',
    price: 499,
    sizes: ['1-2Y', '2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286779-33073214.jpg?v=1795237263',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286779-33073215.jpg?v=1795237263',
    ],
    featured: true,
    fitNote: 'Soft-Wash Denim',
  },
  {
    id: 'girls-maroon-cat-and-dessert-printed-skater-dress-1286782',
    title: 'Girls Maroon Cat and Dessert Printed Skater Dress',
    category: 'kids',
    productType: 'Dresses',
    price: 299,
    sizes: ['1-2Y', '2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286782-33072937.jpg?v=1795239036',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286782-33072938.jpg?v=1795239035',
    ],
    fitNote: 'Cotton Skater Fit',
  },
  {
    id: 'boys-navy-colourblock-drawstring-jogger-1286780',
    title: 'Boys Navy Colourblock Drawstring Jogger',
    category: 'kids',
    productType: 'Bottoms',
    price: 399,
    sizes: ['1-2Y', '2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286780-33072962.jpg?v=1795239032',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286780-33072963.jpg?v=1795239032',
    ],
    fitNote: 'Stretch Waistband',
  },
  {
    id: 'tweens-boys-mint-basketball-graphic-printed-t-shirt-1286785',
    title: 'Tweens Boys Mint Basketball Graphic Printed T-Shirt',
    category: 'kids',
    productType: 'Topwear',
    price: 179,
    sizes: ['8-9Y', '9-10Y', '11-12Y', '13-14Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286785-33073237.jpg?v=1795237278',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286785-33073238.jpg?v=1795237279',
    ],
    fitNote: 'Breathable Jersey',
  },
  {
    id: 'girls-red-polka-dot-printed-skater-dress-1286781',
    title: 'Girls Red Polka Dot Printed Skater Dress',
    category: 'kids',
    productType: 'Dresses',
    price: 299,
    sizes: ['1-2Y', '2-3Y', '3-4Y', '5-6Y', '7-8Y'],
    images: [
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286781-33073219.jpg?v=1795237267',
      'https://cdn.shopify.com/s/files/1/0621/4687/1409/files/1286781-33073220.jpg?v=1795237267',
    ],
    fitNote: 'Everyday Play Dress',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
